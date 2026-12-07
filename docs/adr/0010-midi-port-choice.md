# ADR 0010: automatic MIDI port choice, remembered

- Status: accepted, 2026-12-07.

## Context

On the published site the dump was never detected. The editor listened to "Réseau DM12", the macOS
network MIDI session, instead of the MidiSport. Its preferred-port rule looked for "MidiSport … Port A",
but the owner's interface is named "MIDISPORT 2x2 Anniv A". Nothing matched, so the editor took the first
port in Chrome's list, which was the network session. The choice was also forgotten on every reload.

## Decision

`pickPort` (`src/midi/ports.ts`) chooses, in this order:

1. the port the owner chose last, by name (port ids can change between sessions), kept in `localStorage`
   separately for the output and the input;
2. the MidiSport port A, whatever the model calls it ("Port A", "Anniv A", "A", "(Port A)" on Windows);
3. a port named after the Leslie (Leslie, 2101, 2103);
4. the first port that is not a network session or a virtual bus (Réseau, Network, Session, IAC, Bus,
   Virtual, loopMIDI).

When only network sessions or virtual buses are present, the output stays on "No output" and the owner
picks one. A port plugged in later is taken automatically, unless the owner chose "No output" in this
session. Choosing a port never sends anything.

## Consequences

- A network session or virtual bus is used only when the owner picks it; once picked, it is kept.
- Tests use the owner's real port names (`src/tests/ports.test.ts`).
