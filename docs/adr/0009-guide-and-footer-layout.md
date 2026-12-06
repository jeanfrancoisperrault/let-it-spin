# ADR 0009: full-height guide, connection and save in the footer

- Status: accepted, 2026-12-06.

## Context

The bar ran the whole width: presets, half-moon, MIDI connection and Save to memory. The guide sat under
it, and its switch at the right of the work head. The owner redrew every screen in Figma (screens 01 to 09;
components Top bar, Guide panel, footer).

## Decision

1. The guide takes the full height on the right, from the top of the window down to the footer. Its switch
   is its first element, 12px from the top (centered on the bar's height) and 28px from its left edge; its
   content follows 12px below.
2. The bar covers the work area only: product avatar, name, presets centered between them and the half-moon
   and, at its right end (8px from it), the half-moon. The rule between the presets and the half-moon is gone.
3. The MIDI connection and Save to memory move to the right of the footer, 8px apart. The connection
   popover opens above its button, 18px higher, right edges lined up.
4. The footer is always the full width, over everything (owner): 50px, 6px around the buttons.
5. Closed, the guide keeps only its switch, a 93px tab of the bar's color and height, flush with the top
   and the right edge, right after the end of the bar, which runs on into it and the work area takes the whole width under it.
6. The 400 ms slide stays, on the click only (on closing, after the guide's text has faded out in 150 ms): the guide's width, the bar's and the work area's margins and
   the switch's inset move together.

## Consequences

- The two actions that talk to the machine sit together, away from the presets and the rotor keys.
- The half-moon moved right: at 1440 px it starts at 758 px, clear of the status sentence (ends at 514 px).
  Below 1260 px the sentence still takes its own row.
- The connection label is no longer capped at 150px on narrow screens: the footer has the room.
- The guide's texts that placed the connection "at the top" now say "bottom right".
