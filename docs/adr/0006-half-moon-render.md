# ADR 0006: Half-moon drawn from a 3D render

- Status: accepted, 2026-12-06. Replaces the drawing of ADR 0002 (points 5 and 6 and its layout consequences);
  the behavior of ADR 0002 (keys, release-only drag, unknown mode) is unchanged.

## Context

The owner modeled the real Leslie half-moon switch in Blender (`design/half-moon.blend`: painted sheet-metal
body, SLOW / BRAKE / FAST printed on it, LEDs, steel lever under a black plastic cap) and rendered the lever
moving from Slow to Fast. The owner wanted that render in place of the flat Figma drawing, 300px wide.

## Decision

1. The switch is an image sequence: 13 PNG frames (12 fps, 0.5 s per step, transparent background,
   optimized by the owner) in `src/assets/halfmoon/`. Frame 1 is Slow, 7 Brake, 13 Fast; each lights its LED.
2. A mode change walks the frames at 12 fps, as rendered. Dragging shows the frame under the pointer.
   With reduced motion the frame changes at once.
3. Slow, Brake and Fast stay real buttons, laid transparent over the printed names and LEDs; their text is
   visually hidden and still read by assistive tech. The focus ring is the app's usual one.
4. Mode unknown: the center frame lights the Brake LED, so the whole switch is shown grey instead.
   No MIDI output: the keys are disabled. The image is never see-through (owner's request).
5. 300px wide at every window size. The switch's top meets the top of the bar and hangs 84px below it.

## Consequences

- About 3 MB of images ship with the site; the frames are loaded at startup so the first move is smooth.
- Around 1280px wide the bottom right of the switch can sit near the Guide button.
- To change the look, render again from the `.blend` and replace the 13 files (same names and count).
