import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DumpCollector } from '../sysex/dump';

const packet = new Uint8Array(readFileSync(new URL('../../fixtures/2026-11-23-leslie-dump.syx', import.meta.url)));

describe('DumpCollector', () => {
  afterEach(() => { vi.useRealTimers(); });

  it('reports the dump once the input is quiet', () => {
    vi.useFakeTimers();
    const dump = new DumpCollector(100);
    let done = 0;
    dump.onComplete = () => { done++; };
    expect(dump.feed(packet)).toBe(true);
    vi.advanceTimersByTime(100);
    expect(done).toBe(1);
  });

  it('never reports a dump cancelled while it was arriving', () => {
    vi.useFakeTimers();
    const dump = new DumpCollector(100);
    let done = 0;
    dump.onComplete = () => { done++; };
    dump.feed(packet);
    dump.cancel();
    vi.advanceTimersByTime(200);
    expect(done).toBe(0);
    expect(dump.packets).toEqual([]);
  });
});
