// The white popover shown when a dump from the Leslie is loaded.
import { describe, expect, it } from 'vitest';
import { dumpNotice, NOTICE_MS } from '../ui/dump-notice-model';

describe('dumpNotice', () => {
  it('names the preset and says when everything is saved', () => {
    expect(dumpNotice({ selectedPreset: 1, unsaved: [] })).toEqual({
      title: 'Settings received from the Leslie',
      detail: 'Preset 2 · matches its memory.',
    });
  });

  it('counts the settings not saved with MEMORY', () => {
    expect(dumpNotice({ selectedPreset: 0, unsaved: ['hornSlow', 'hornFast'] }).detail)
      .toBe('Preset 1 · 2 settings not in its memory.');
    expect(dumpNotice({ selectedPreset: 0, unsaved: ['hornSlow'] }).detail)
      .toBe('Preset 1 · 1 setting not in its memory.');
  });

  it('stays long enough to be read', () => {
    expect(NOTICE_MS).toBeGreaterThanOrEqual(4000);
  });
});
