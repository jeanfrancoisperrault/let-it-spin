# ADR 0008: MIDI console as a view, footer, status after the tabs

- Status: accepted, 2026-12-06.

## Context

The MIDI console was a drawer under the work area: a bar with the last message, a chevron to open a 180px
log, Clear and the credits. The status sentence sat at the right of the work head, where the half-moon,
which hangs over the work area, could cover it. The owner redrew both in the Figma mockups (Work head
component, screen 08, footer component).

## Decision

1. The MIDI console is a third view, next to Sound and System, with its own tab. Its log fills the work
   area in a bordered panel (`--enum-border`, `--radius-small`), Clear at its top right; the last-message
   line is gone.
2. A footer replaces the console bar at the bottom: version, licenses and credits only, on the left.
3. The status sentence follows the tabs, at most 256px wide so it stops before the half-moon; longer
   sentences wrap. An error takes its own row under the head. Below 1260 px, where the compact bar moves
   the half-moon over the tabs, the sentence always takes its own row.
4. While the editor waits for the first dump, the tabs (and so the console) stay hidden, as before for
   Sound and System (owner's Work head, State=Waiting).

## Consequences

- Reading the log takes one click on a tab instead of opening a drawer, and it no longer shares the
  screen with the settings.
- Until a dump arrives, the console cannot be opened: the messages are still logged and appear once the
  editor unlocks.
