// Half-moon rotor switch: a rendered image sequence of the real switch, with
// three keys (Slow, Brake, Fast) laid over its printed names. The keys are the
// accessible controls; the lever is their pointer shortcut and shows the last
// mode sent or reported. Hangs below the top bar.

import { STR } from '../content/i18n';
import type { SpeedCommand } from '../midi/speed';
import { el } from './dom';
import { FRAME_COUNT, FRAME_MS, LeverDrag, TRAVEL, frameAt, positionOf } from './halfmoon-model';
// Mode unknown (and while waiting for a connection): the bare switch, no lever,
// lamps or names (rendered from the same scene, slot and lamp holes filled).
import BLANK from '../assets/halfmoon-blank.png?url';

// Rendered in Blender (design/half-moon.blend): lever from slow to fast.
const FRAMES = Object.values(
  import.meta.glob<string>('../assets/halfmoon/half-moon_*.png', { eager: true, query: '?url', import: 'default' }),
).sort();
if (FRAMES.length !== FRAME_COUNT) throw new Error(`half-moon: ${FRAMES.length} frames, expected ${FRAME_COUNT}`);

export interface HalfMoon {
  root: HTMLElement;
  /** Last mode sent or reported; null = unknown (the bare switch). */
  setMode(cmd: SpeedCommand | null): void;
  /** Show the hint "mode unknown, press a mode" over the bare switch. */
  setHint(on: boolean): void;
  /** Off when no MIDI output is connected: it still shows the mode, and does nothing. */
  setEnabled(on: boolean): void;
  onSelect: ((cmd: SpeedCommand) => void) | null;
}

/** Time per frame when the lever moves on its own: four times as fast as rendered. */
const STEP_MS = FRAME_MS / 4;

export function buildHalfMoon(): HalfMoon {
  let mode: SpeedCommand | null = null;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const key = (cmd: SpeedCommand): HTMLButtonElement => {
    // The name is printed on the image; the text stays for assistive tech.
    const b = el('button', { type: 'button', class: `hm-key hm-${cmd}`, 'data-cmd': cmd },
      el('span', { class: 'hm-name', text: STR.speed.cmds[cmd] }));
    b.addEventListener('click', () => halfMoon.onSelect?.(cmd));
    return b;
  };
  const keys = [key('slow'), key('brake'), key('fast')];

  // Every frame is its own stacked <img>, decoded once up front; a step only
  // changes which one is visible. Swapping the src of one <img> decoded each
  // PNG again at every step: blank frames, and steps longer than 1/12 s.
  const frameImage = (src: string): HTMLImageElement => {
    const img = el('img', { class: 'hm-image', alt: '', draggable: 'false', src });
    img.decode().catch(() => {}); // decode now; it is shown when ready anyway
    return img;
  };
  const images = FRAMES.map(frameImage);
  const blank = frameImage(BLANK);
  const hint = el('p', { class: 'hm-hint' },
    el('span', { class: 'hm-hint-title', text: STR.speed.unknown.title }), ' ',
    el('span', { text: STR.speed.unknown.body }));
  hint.hidden = true;
  const lever = el('div', { class: 'hm-lever', 'aria-hidden': 'true' });
  const root = el('div', { class: 'halfmoon', role: 'group', 'aria-label': STR.speed.label },
    blank, ...images, hint, lever, ...keys);

  // --- Frames: the lever walks through the rendered positions at 12 fps. ---
  let visible: HTMLImageElement = blank;
  let shown = -1; // -1: the bare switch (mode unknown)
  let raf = 0;
  const reveal = (img: HTMLImageElement): void => {
    if (img === visible) return;
    img.classList.add('is-shown'); // show the new one before hiding the old: never a gap
    visible.classList.remove('is-shown');
    visible = img;
  };
  blank.classList.add('is-shown');
  const show = (frame: number): void => {
    shown = frame;
    reveal(images[frame]!);
  };
  const stop = (): void => {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  };
  /** Go to a frame: at once while dragging, from the bare switch or with
      reduced motion; else one frame per 1/48 s (four times the render's 12 fps,
      owner's choice), timed on the clock. */
  const goTo = (frame: number, now: boolean): void => {
    stop();
    if (now || shown < 0 || reduced.matches) { show(frame); return; }
    const from = shown;
    const dir = Math.sign(frame - from);
    const t0 = performance.now();
    const tick = (t: number): void => {
      // The first rAF timestamp can be earlier than t0 (start of that frame): never step back.
      const steps = Math.min(Math.abs(frame - from), Math.max(1, Math.floor((t - t0) / STEP_MS) + 1));
      show(from + dir * steps);
      raf = shown === frame ? 0 : window.requestAnimationFrame(tick);
    };
    if (dir !== 0) tick(t0);
  };

  function rest(): void {
    if (mode !== null) { goTo(frameAt(positionOf(mode)), false); return; }
    stop();
    shown = -1; // the next mode shows at once
    reveal(blank);
  }

  // --- Drag: the command goes out on release only (halfmoon-model). ---
  let drag: LeverDrag | null = null;
  const pointerT = (e: PointerEvent): number => {
    const r = root.getBoundingClientRect();
    return (e.clientX - r.left - r.width / 2) / (r.width * TRAVEL);
  };
  lever.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || root.hasAttribute('data-off')) return;
    e.preventDefault();
    lever.setPointerCapture(e.pointerId);
    drag = new LeverDrag(mode, pointerT(e));
    goTo(frameAt(drag.position), true);
  });
  lever.addEventListener('pointermove', (e) => {
    if (!drag) return;
    lever.classList.add('is-dragging');
    drag.move(pointerT(e));
    goTo(frameAt(drag.position), true);
  });
  lever.addEventListener('pointerup', () => {
    const cmd = drag?.release() ?? null;
    endDrag();
    if (cmd) halfMoon.onSelect?.(cmd);
  });
  // Interrupted gesture (lost capture, system dialog): back to rest, send nothing.
  lever.addEventListener('pointercancel', endDrag);
  lever.addEventListener('lostpointercapture', endDrag);

  function endDrag(): void {
    if (!drag) return;
    drag = null;
    lever.classList.remove('is-dragging');
    rest();
  }

  const halfMoon: HalfMoon = {
    root,
    onSelect: null,
    setMode(cmd) {
      mode = cmd;
      for (const b of keys) b.setAttribute('aria-pressed', String(b.dataset['cmd'] === cmd));
      if (!drag) rest();
    },
    setHint(on) {
      hint.hidden = !on;
    },
    setEnabled(on) {
      if (!on) endDrag();
      root.toggleAttribute('data-off', !on);
      for (const b of keys) {
        b.disabled = !on;
        b.title = on ? STR.speed.note : STR.saveMemory.needPort;
      }
    },
  };
  halfMoon.setMode(null);
  return halfMoon;
}
