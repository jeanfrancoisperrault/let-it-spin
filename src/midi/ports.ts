// Which MIDI port to use without asking: the one the owner chose last, else
// the MidiSport port A (brief), else a port named after the Leslie, else the
// first real port. Choosing a port sends nothing.

import type { PortInfo } from './webmidi';

const PREFERRED = [
  // Port A of a MidiSport, whatever the model calls it: "Port A", "Anniv A",
  // "A", or "(Port A)" on Windows.
  /midisport.*[\s(](?:port\s*)?a\)?\s*$/i,
  /leslie|2101|2103/i,
];

// Network sessions and virtual buses never reach the Leslie: only the owner
// picks them. macOS names the network session after the Mac ("Réseau DM12").
const VIRTUAL = /r[ée]seau|network|session|\biac\b|\bbus\b|virtual|loopmidi/i;

export function pickPort(ports: readonly PortInfo[], remembered?: string | null): PortInfo | undefined {
  if (remembered) {
    const hit = ports.find((p) => p.name === remembered);
    if (hit) return hit;
  }
  for (const re of PREFERRED) {
    const hit = ports.find((p) => re.test(p.name));
    if (hit) return hit;
  }
  return ports.find((p) => !VIRTUAL.test(p.name));
}
