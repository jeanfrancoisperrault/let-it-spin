// What the white popover says when a dump from the Leslie is loaded: the one
// moment the owner presses DUMP OUT and looks back at the screen.

import { STR } from '../content/i18n';
import type { DumpState } from '../sysex/dump-state';

/** How long the popover stays, in ms (hovering or focusing it keeps it open). */
export const NOTICE_MS = 5000;

export function dumpNotice(dump: Pick<DumpState, 'selectedPreset' | 'unsaved'>): { title: string; detail: string } {
  const n = dump.unsaved.length;
  return {
    title: STR.dumpNotice.title,
    detail: `${STR.dumpNotice.preset(dump.selectedPreset + 1)} · ${n ? STR.dumpNotice.unsaved(n) : STR.dumpNotice.saved}`,
  };
}
