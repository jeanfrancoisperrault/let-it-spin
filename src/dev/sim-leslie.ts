// Dev only: a virtual Leslie, to try every feature without the machine.
// It is a MIDI output that reaches no hardware: like the real Leslie, whose
// MIDI OUT merges its MIDI IN, it echoes every message back to the input.
// Its dump is the real one recorded in fixtures/, as if sent with DUMP OUT.

import type { MidiSink } from '../midi/types';
import dumpUrl from '../../fixtures/2026-11-23-leslie-dump.syx?url';

/** Echo delay of the virtual machine, in ms. */
const ECHO_MS = 5;

export function simLeslieSink(onIncoming: (bytes: Uint8Array) => void): MidiSink {
  return {
    send(message) {
      const copy = message.slice();
      window.setTimeout(() => onIncoming(copy), ECHO_MS);
    },
  };
}

/** The recorded dump, as a MIDI input delivers it. */
export async function simLeslieDump(): Promise<Uint8Array[]> {
  return splitSysex(new Uint8Array(await (await fetch(dumpUrl)).arrayBuffer()));
}

/** Split a .syx file into its SysEx messages (F0 … F7). */
export function splitSysex(bytes: Uint8Array): Uint8Array[] {
  const messages: Uint8Array[] = [];
  let start = -1;
  bytes.forEach((b, i) => {
    if (b === 0xf0) start = i;
    else if (b === 0xf7 && start >= 0) {
      messages.push(bytes.slice(start, i + 1));
      start = -1;
    }
  });
  return messages;
}
