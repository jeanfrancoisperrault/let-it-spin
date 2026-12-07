# ADR 0011: a white popover when a dump is received

- Status: accepted, 2026-12-07.

## Context

Before the redesign (ADR 0008), the console bar at the bottom always showed the last MIDI message, so the
dump could be seen arriving. The console became a view of its own; since then the only trace of a received
dump is a small grey sentence next to the tabs ("Read from the Leslie at …") and a line in the connection
popover. The owner presses DUMP OUT on the machine, then looks back at the screen: the confirmation must
be impossible to miss.

## Decision

When a dump is decoded and loaded, a white popover (`ink` background, `ground` text) opens in the center of
the work area (the controls, without the guide; owner, 2026-12-07): a check, "Settings received from the Leslie", then the selected preset and whether it matches
its memory (or how many settings are not in it). It is the only white surface and, with the LED glow, the
only shadow of the interface: the owner chose it to stand out.

It needs no answer: it leaves after 5 s, on a click or on Escape, stays while hovered, takes no focus, and
has no motion (DESIGN.md keeps motion for state). It uses the native popover (top layer, `manual`).

## Consequences

- A failed dump (checksum error) still shows only in the status sentence and the connection popover.
- The text is built in `src/ui/dump-notice-model.ts` and tested; strings live in `src/content/strings.en.ts`.
