// Half-moon rotor switch: a rendered image sequence of the real switch, with
// three keys (Slow, Brake, Fast) laid over its printed names. The keys are the
// accessible controls; the lever is their pointer shortcut and shows the last
// mode sent or reported. Hangs below the top bar.

import { STR } from '../content/i18n';
import type { SpeedCommand } from '../midi/speed';
import { el } from './dom';
import { FRAME_COUNT, FRAME_MS, LeverDrag, TRAVEL, frameAt, positionOf } from './halfmoon-model';

// Rendered in Blender (design/half-moon.blend): lever from slow to fast.
const FRAMES = Object.values(
  import.meta.glob<string>('../assets/halfmoon/half-moon_*.png', { eager: true, query: '?url', import: 'default' }),
).sort();
if (FRAMES.length !== FRAME_COUNT) throw new Error(`half-moon: ${FRAMES.length} frames, expected ${FRAME_COUNT}`);

export interface HalfMoon {
  root: HTMLElement;
  /** Last mode sent or reported; null = unknown (switch dimmed, no light). */
  setMode(cmd: SpeedCommand | null): void;
  /** Off when no MIDI output is connected: it still shows the mode, and does nothing. */
  setEnabled(on: boolean): void;
  onSelect: ((cmd: SpeedCommand) => void) | null;
}

export function buildHalfMoon(): HalfMoon {
  let mode: SpeedCommand | null = null;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Load every frame up front so the first move does not flicker.
  for (const src of FRAMES) new Image().src = src;

  const key = (cmd: SpeedCommand): HTMLButtonElement => {
    // The name is printed on the image; the text stays for assistive tech.
    const b = el('button', { type: 'button', class: `hm-key hm-${cmd}`, 'data-cmd': cmd },
      el('span', { class: 'hm-name', text: STR.speed.cmds[cmd] }));
    b.addEventListener('click', () => halfMoon.onSelect?.(cmd));
    return b;
  };
  const keys = [key('slow'), key('brake'), key('fast')];

  const image = el('img', { class: 'hm-image', alt: '', draggable: 'false', decoding: 'async' });
  const lever = el('div', { class: 'hm-lever', 'aria-hidden': 'true' });
  const root = el('div', { class: 'halfmoon', role: 'group', 'aria-label': STR.speed.label }, image, lever, ...keys);

  // --- Frames: the lever walks through the rendered positions at 12 fps. ---
  let shown = -1;
  let target = frameAt(0);
  let timer = 0;
  const show = (frame: number): void => {
    if (frame === shown) return;
    shown = frame;
    image.src = FRAMES[frame]!;
  };
  const step = (): void => {
    timer = 0;
    if (shown === target) return;
    show(shown + Math.sign(target - shown));
    timer = window.setTimeout(step, FRAME_MS);
  };
  /** Go to a frame: at once while dragging or with reduced motion, else frame by frame. */
  const goTo = (frame: number, now: boolean): void => {
    target = frame;
    window.clearTimeout(timer);
    timer = 0;
    if (now || shown < 0 || reduced.matches) show(frame);
    else step();
  };

  function rest(): void {
    goTo(frameAt(mode === null ? 0 : positionOf(mode)), false);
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
      root.toggleAttribute('data-unknown', cmd === null);
      for (const b of keys) b.setAttribute('aria-pressed', String(b.dataset['cmd'] === cmd));
      if (!drag) rest();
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
