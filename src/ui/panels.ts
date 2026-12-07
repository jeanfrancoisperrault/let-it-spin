// Work area: the score, then the settings. Three views (Sound / System / MIDI
// console) so that the rarely used system settings and the log stay out of the way.

import { EXPLANATIONS, STR } from '../content/i18n';
import type { SpeedCommand } from '../midi/speed';
import { getParam } from '../params/schema';
import { canSend } from '../state/store';
import type { AppState, Store } from '../state/store';
import { buildParamRow } from './controls';
import type { ParamRow } from './controls';
import { el } from './dom';
import { ROTOR_ROWS, SYSTEM_GROUPS, TONE_GROUPS } from './layout';
import { buildScore } from './score';
import { buildTabs } from './tabs';

export interface Panels {
  root: HTMLElement;
  update(state: AppState): void;
  play(cmd: SpeedCommand | null): void;
  /** The waiting screen asks for the wiring diagram. */
  onWiring: (() => void) | null;
  /** The MIDI input listened to (null: none), shown on the waiting screen. */
  setInput(name: string | null): void;
}

type View = 'sound' | 'system' | 'console';
const VIEWS: View[] = ['sound', 'system', 'console'];

export function buildPanels(
  store: Store, status: HTMLElement, consolePanel: HTMLElement,
): Panels {
  const rows: ParamRow[] = [];
  const add = (id: string, label: string): HTMLElement => {
    const row = buildParamRow(getParam(id), store, label);
    rows.push(row);
    return row.root;
  };

  const score = buildScore(store);

  // Waiting instructions, shown until the first dump from the Leslie.
  const steps = el('ol', { class: 'waiting-steps' });
  for (const s of STR.waiting.steps) steps.append(el('li', { text: s }));
  // Under step 1, the ports in use: a dump sent to another input never arrives.
  const outputName = el('span', { class: 'waiting-port' });
  const inputName = el('span', { class: 'waiting-port' });
  steps.firstElementChild?.append(el('span', { class: 'waiting-ports' },
    el('span', {}, `${STR.waiting.output} `, outputName), ' ', // the space keeps the two apart for screen readers
    el('span', {}, `${STR.waiting.input} `, inputName)));
  const showPort = (span: HTMLElement, name: string | null, none: string): void => {
    span.textContent = name ?? none;
    span.classList.toggle('is-none', name === null);
  };
  showPort(inputName, null, STR.noInput);
  const wiring = el('button', { type: 'button', class: 'btn btn-outline', text: STR.waiting.wiring });
  const rotorNote = el('p', { class: 'waiting-note', text: STR.waiting.note });
  const waiting = el('section', { class: 'waiting', role: 'status' },
    el('h2', { text: STR.waiting.title }),
    el('p', { text: STR.waiting.body }),
    steps,
    wiring,
    rotorNote);
  wiring.addEventListener('click', () => panels.onWiring?.());

  // Rotor settings: one column per rotor, the same rows in both, each with its name.
  const rotors = el('div', { class: 'pair' });
  for (const rotor of ['horn', 'low'] as const) {
    const title = STR.groups[rotor]!;
    const block = el('section', { class: 'column', 'aria-label': title }, el('h2', {}, el('span', { text: title })));
    for (const r of ROTOR_ROWS) block.append(add(r[rotor], STR.rows[r.key]));
    rotors.append(block);
  }
  const tone = el('div', { class: 'pair tone' });
  for (const g of TONE_GROUPS) {
    const title = STR.toneGroups[g.key];
    const block = el('section', { class: 'column', 'aria-label': title }, el('h2', {}, el('span', { text: title })));
    for (const r of g.rows) block.append(add(r.param, STR.toneRows[r.key]));
    tone.append(block);
  }
  const sound = el('div', { class: 'view sound', id: 'view-sound', role: 'tabpanel', 'aria-labelledby': 'tab-sound' },
    rotors, tone);

  const system = el('div', { class: 'view system', id: 'view-system', role: 'tabpanel', 'aria-labelledby': 'tab-system' });
  for (const g of SYSTEM_GROUPS) {
    const title = STR.systemGroups[g.key];
    const block = el('section', { class: 'system-group', 'aria-label': title }, el('h2', { text: title }));
    for (const id of g.params) block.append(add(id, EXPLANATIONS[id]?.title ?? id));
    system.append(block);
  }
  const midiConsole = el('div', { class: 'view console-view', id: 'view-console', role: 'tabpanel', 'aria-labelledby': 'tab-console' },
    consolePanel);
  const views: Record<View, HTMLElement> = { sound, system, console: midiConsole };

  let view: View = 'sound';
  const tabs = buildTabs(VIEWS, STR.views, STR.views.aria, (next) => {
    view = next;
    paint();
    score.update(store.state); // the graph pauses while hidden
  });

  function paint(): void {
    const locked = store.locked;
    waiting.hidden = !locked;
    tabs.root.hidden = locked;
    score.root.hidden = !locked && view !== 'sound';
    for (const v of VIEWS) views[v].hidden = locked || v !== view;
  }

  const root = el('div', { class: 'work' },
    el('div', { class: 'work-head' }, tabs.root, status), score.root, waiting, sound, system, midiConsole);
  tabs.select('sound');

  const panels: Panels = {
    root,
    onWiring: null,
    setInput: (name) => showPort(inputName, name, STR.noInput),
    update(state) {
      paint();
      const c = state.connection;
      showPort(outputName, c.kind === 'port' ? c.name : null, STR.simulator);
      rotorNote.hidden = !canSend(state.connection);
      score.update(state);
      for (const row of rows) row.update(state);
    },
    play: (cmd) => score.play(cmd),
  };
  return panels;
}
