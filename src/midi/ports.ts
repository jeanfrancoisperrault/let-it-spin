// Which MIDI port to use without asking: the one the owner chose last, else
// the first real port. Every setup differs, so no interface is preferred by
// name. Choosing a port sends nothing.

import type { PortInfo } from './webmidi';

// Network sessions and virtual buses never reach the Leslie: only the owner
// picks them. macOS lists its network session first ("Réseau DM12", named
// after the Mac).
const VIRTUAL = /r[ée]seau|network|session|\biac\b|\bbus\b|virtual|loopmidi/i;

export function pickPort(ports: readonly PortInfo[], remembered?: string | null): PortInfo | undefined {
  const chosen = remembered ? ports.find((p) => p.name === remembered) : undefined;
  return chosen ?? ports.find((p) => !VIRTUAL.test(p.name));
}
