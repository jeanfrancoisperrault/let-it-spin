// Dev-only virtual Leslie: splits the recorded dump and echoes what it is sent.
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { simLeslieSink, splitSysex } from '../dev/sim-leslie';
import { parseDumpPacket } from '../sysex/dump';

const raw = new Uint8Array(readFileSync(new URL('../../fixtures/2026-11-23-leslie-dump.syx', import.meta.url)));

describe('virtual Leslie', () => {
  it('delivers the recorded dump as one valid SysEx packet', () => {
    const messages = splitSysex(raw);
    expect(messages).toHaveLength(1);
    expect(parseDumpPacket(messages[0]!)?.checksum).not.toBeNull();
  });

  it('ignores bytes outside F0 … F7 and splits several messages', () => {
    const bytes = Uint8Array.from([0x00, 0xf0, 0x01, 0xf7, 0x05, 0xf0, 0x02, 0xf7]);
    expect(splitSysex(bytes).map((m) => [...m])).toEqual([[0xf0, 0x01, 0xf7], [0xf0, 0x02, 0xf7]]);
  });

  it('echoes every message back to the input, like the real MIDI OUT merge', () => {
    vi.useFakeTimers();
    vi.stubGlobal('window', globalThis);
    const got: number[][] = [];
    const sink = simLeslieSink((b) => got.push([...b]));
    sink.send(Uint8Array.from([0xb0, 0x63, 0x00]));
    expect(got).toEqual([]);
    vi.runAllTimers();
    expect(got).toEqual([[0xb0, 0x63, 0x00]]);
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });
});
