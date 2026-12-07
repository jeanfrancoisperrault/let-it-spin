# ADR 0010: automatic MIDI port choice, remembered and shown while waiting

- Status: accepted, 2026-12-07.

## Context

On the published site the dump was never detected. The editor listened to "Réseau DM12", the macOS
network MIDI session, instead of the owner's interface. The preferred-port rule looked for the owner's
own interface by name ("MidiSport … Port A"); the real name ("MIDISPORT 2x2 Anniv A") did not match, so
the editor took the first port in Chrome's list, which was the network session. The choice was forgotten
on every reload, and the waiting screen did not say which ports were in use.

Every user has different hardware: preferring an interface by name only ever fits one setup. The Leslie
has DIN MIDI only, so no port is named after it either.

## Decision

1. `pickPort` (`src/midi/ports.ts`) takes the port the user chose last (by name: port ids can change
   between sessions; kept in `localStorage` separately for output and input), else the first port that
   is not a network session or a virtual bus (Réseau, Network, Session, IAC, Bus, Virtual, loopMIDI).
   No interface is preferred by name.
2. When only network sessions or virtual buses are present, the output stays on "No output" and the user
   picks one; once picked, it is kept. A port plugged in later is taken automatically, unless the user
   chose "No output" in this session. Choosing a port never sends anything.
3. Step 1 of the waiting screen shows the output and the input in use ("Output: … Input: …"), so a dump
   sent to another port is spotted without opening the connection panel. A missing port reads "No output"
   or "No input" in `ink-soft`; `warn` stays reserved for the connection marker (DESIGN.md).

## Consequences

- A network session or virtual bus is used only when the user picks it.
- With two real interfaces, the first one listed is taken until the user chooses; the waiting screen
  shows it.
