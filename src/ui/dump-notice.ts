// White popover, impossible to miss, shown when a dump from the Leslie is
// loaded, centered on the work area (the controls, without the guide). It needs no answer: it leaves after a few seconds, on a click or on
// Escape, and stays while hovered. It takes no focus.

import { STR } from '../content/i18n';
import { el, svgEl } from './dom';
import { NOTICE_MS } from './dump-notice-model';

export interface DumpNotice {
  root: HTMLElement;
  show(title: string, detail: string): void;
}

/** `area`: the element to center on (the work area). */
export function buildDumpNotice(area: HTMLElement): DumpNotice {
  const title = el('p', { class: 'dump-notice-title' });
  const detail = el('p', { class: 'dump-notice-detail' });
  const check = svgEl('svg', { width: '28', height: '28', viewBox: '0 0 22 22', 'aria-hidden': 'true', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5' },
    svgEl('circle', { cx: '11', cy: '11', r: '10.25' }),
    svgEl('path', { d: 'M6.5 11.25l3 3 6-6.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const root = el('div', { class: 'dump-notice', popover: 'manual', role: 'status', title: STR.dumpNotice.close },
    check, el('div', { class: 'dump-notice-text' }, title, detail));

  let timer: ReturnType<typeof setTimeout> | null = null;
  const stop = (): void => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
  };
  const hide = (): void => {
    stop();
    if (root.matches(':popover-open')) root.hidePopover();
  };
  const start = (): void => {
    stop();
    timer = setTimeout(hide, NOTICE_MS);
  };

  root.addEventListener('click', hide);
  root.addEventListener('pointerenter', stop);
  root.addEventListener('pointerleave', start);
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') hide();
  });

  // The popover lives in the top layer: give it the work area's box, and
  // margin: auto centers it there.
  const place = (): void => {
    const r = area.getBoundingClientRect();
    const doc = document.documentElement;
    root.style.inset = `${r.top}px ${doc.clientWidth - r.right}px ${doc.clientHeight - r.bottom}px ${r.left}px`;
  };
  window.addEventListener('resize', () => {
    if (root.matches(':popover-open')) place();
  });

  return {
    root,
    show(t, d) {
      title.textContent = t;
      detail.textContent = d;
      place();
      if (!root.matches(':popover-open')) root.showPopover();
      start();
    },
  };
}
