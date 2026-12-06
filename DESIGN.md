---
name: LetItSpin
description: Blue-black and white editor; green and red code the rotor mode, slow and fast
colors:
  ground: "oklch(0.17 0.0155 285)"
  surface: "oklch(0.265 0.0155 285)"
  surface-soft: "#1a1a22"
  surface-press: "oklch(0.38 0.0155 285)"
  ink: "oklch(0.97 0 0)"
  ink-soft: "oklch(0.755 0 0)"
  ink-dim: "oklch(0.66 0 0)"
  rule-strong: "oklch(0.37 0.0155 285)"
  control: "oklch(0.56 0 0)"
  backdrop: "oklch(0 0 0 / 0.65)"
  slow: "oklch(0.8 0.21 147)"
  fast: "oklch(0.65 0.235 27)"
  fast-text: "oklch(0.735 0.165 25)"
  warn: "oklch(0.8 0.145 72)"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
  brand:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  readout:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "20px"
    fontWeight: 200
  value:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "18px"
    fontWeight: 200
  key:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 200
  scale:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 200
rounded:
  mark: "1px"
  cap: "2px"
  key: "4px"
  control: "6px"
  dialog: "12px"
spacing:
  row: "0 10px"
  bar: "0 24px"
  work: "30px 28px 10px"
  guide: "24px 28px"
components:
  guide-toggle:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.control}"
    height: "38px"
    padding: "0 12px"
  guide-toggle-open:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.control}"
    height: "38px"
    padding: "0 18px"
  button-outline:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "38px"
    padding: "0 18px"
  lamp-key:
    backgroundColor: "transparent"
    textColor: "{colors.ink-dim}"
    height: "38px"
    padding: "0 12px"
  lamp-key-on:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.control}"
    textColor: "{colors.ink}"
  enum-key:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink-soft}"
    height: "36px"
    padding: "0 12px"
  enum-key-on:
    backgroundColor: "{colors.surface-press}"
    textColor: "{colors.ink}"
---

# Design System: LetItSpin

## Overview

**Creative North Star: "The half-moon in the dark"**

A dark blue-black panel where color means only one thing: slow or fast. Blue-black, white and grey
for everything else, fine-line faders for the hand, one graph that shows both rotors on the same
clock. Layout and controls stay standard. History in `docs/adr/0001-score-design.md`.

## Colors

- **Blue-black rule**: the darks (`ground`, `surface`, `surface-soft`, `surface-press`, `rule-strong`) take
  the hue and chroma of the switch's painted metal, #1A1A22 (oklch 0.2215 0.0155 285), which is
  `surface-soft` itself; each keeps its own lightness. Text, `control` and `backdrop` stay neutral
  (user decision, 2026-12-06; it replaces the zero-chroma rule of 2026-11-23).
- **Mode rule**: green is Slow, red is Fast, Brake and everything else are `ink`, through `--voice`
  (`docs/adr/0003-color-by-mode.md`). Slow speed and fall time are green, fast speed and rise time red.
  Horn and low rotor are told apart by place and name, never by color.
- **LED rule**: `slow` and `fast` also light the half-moon LEDs. Unlit, the lens keeps a dark tint.
  Position and names always say it too, so the hue is never alone. Preset lights are `ink`: the front
  panel uses green and red for them, but here those colors mean slow and fast (user decision).
- Thin Geist Mono figures in red use `fast-text`, lighter. `warn` amber is for the square marker of the
  connection only.
- `ground` for the work area, `surface` for the bar, `surface-soft` for the guide and the focused
  row, `surface-press` for the chosen option. Only the primary action is solid `ink`.
- Errors are `ground` text on an `ink` strip. `control` (4:1) outlines controls; `rule-strong` is for
  graph lines only.

## Typography

Two faces, one job each (user decision, 2026-11-23), all bundled through `@fontsource`, no CDN.

- **Plus Jakarta Sans** (400, 500, 600, 700): all words. Titles and tabs in 600 and 700, labels and buttons in
  500, prose in 400.
- **Geist Mono 200**: figures and the contents of keys. Values, past values, score times and scales,
  guide figures, enum keys, selects, MIDI bytes (received bytes in 400). At this weight text under
  18px uses full `ink` or the mode color; only unchosen enum keys go down to `ink-soft`.

Single-line interface text is centered on its capitals (`text-box: trim-both cap alphabetic`), so
both faces share one axis; boxes keep whole-pixel heights (bar controls 38px, keys and selects 36px).

Scale: 13, 15, 18, 20, 24. Tabs and section titles are 18, the tabs of the guide panel 15; Slow, Brake and Fast above the graphs are 15 bold, captions
that must not read as navigation. Sentence case everywhere; capitals appear only on the preset and half-moon keys and where the machine's own
menu prints them.

## Layout

One bar (name "LetItSpin" in brand 20px with the 13px `ink-soft` line "MIDI rotary control for Leslie
2101/2103 mk2" under it, dropped below 1260 px where it would truncate the MIDI port; preset, rotor, connection,
save), then work area and guide
(`clamp(320px, 26vw, 400px)`, can be closed), then the closed MIDI console. Two views: Sound and System.
Rotor settings are two columns, one per rotor, split by a 1px `surface-soft` rule with 32px on each side
(16px below 1260 px). Each column has its title and repeats the name of every row, so no figure reads as the label of
the other rotor (drawn by the owner in Figma, 2026-11-24). Rows are grouped by mode in half-moon order (slow speed, fall time; brake time;
fast speed, rise time; level), not in the order of the machine menu. The tone settings follow the same two columns,
titled Character (Horn, Cabinet) and Bass settings (Level, Crossover); keys and fader line up with the rotor faders
(6px key padding at 1300 px and below).
Rows are 36px, column titles 42px, so that all of it fits at 1440x900 (chosen by the owner over three columns, with
shorter faders, and over a third tab).
Section rules are soft (`surface-soft`, `surface` on the guide); in Sound they keep 10px on both sides; only the console keeps an
`ink` line. The graphs grow with the window height (56 to 124 px); at 1440x900 Sound fits without scrolling. Below 1260 px the system
groups take one column. Minimum width 1100 px. Maximum width 1920 px (`--frame`): on wider screens the frame stays
centered on `ground`; the bar and the console keep their full-width ground, their contents follow the frame.

## Elevation

Flat surfaces, told apart by grey steps and 1px lines. The LED glow is the only exception.

## Components

### Score (signature)
- Two graphs, one per rotor, 64px apart. The five lines of each are the speed, 0 to 400 rpm by 100.
- Three measures, 56px apart, in half-moon order: Slow and Brake (both from fast), Fast (from slow). Each starts at its command, lasts 17 s and
  carries its own speed and time scale, so no scale is read against a neighbour's curve.
- Ramps are straight and the guide says so: the machine's exact curve is not documented.
- A measure takes its command's color, its first point the color of the speed it starts from; the
  rotors take the color of the mode they follow.
- Filled point: value now. Open point and dashed line: value last read from the
  Leslie or saved to its memory.
- Hovering a stretch opens its guide, clicking it focuses its fader. Never the only way in.
- Brake always lasts its set time, also from Slow, so the rotors stop with the playhead at the foot of the ramp. The
  manual only gives the time from fast to stop.
- Slow / Fast / Brake runs a playhead and turns the rotors at the calculated speed. Before a
  command is sent or reported the speed reads "— rpm": a dump does not hold the rotor mode.

### Fader
- Native range input: 2px line filled in the mode color up to a 2x22px upright stroke of the same color
  (4px on hover and while dragging, 14px target), ticks at real detents, 6px outline (`--voice-text`, 60% opacity) at the
  value last read from the machine or saved to it, once edited. Arrows, Shift+arrows, Delete or double-click
  (not on the name).

### Keys, selects, buttons
- Lamp keys (presets): no outline, no fill. A point that lights `ink` plus a name; inactive name
  in `ink-dim`, `ink` on hover. The active key sits on `ground`, with the control radius, darker than
  the bar. A faint 1px rule separates them from the half-moon.
- Enum keys: one `control` outline around the options. Others in `ink-soft`; the chosen one is `ink` on
  `surface-press`. No solid white fill outside the primary button. Once edited, the key of the machine's own value is
  outlined at 60% opacity, like the outline on a fader; no "was" text next to keys (assistive tech still gets it).
- Primary button: ink. Disabled: outline and `ink-soft`, no opacity tricks.
- Connection: one button with the state in words, opening a popover with ports, channel and dump.

### Half-moon (rotor switch)
- A 3D render of the real switch (`design/half-moon.blend`), 300px wide, its top on the top of the bar and
  hanging 84px below it: Slow left, Brake center, Fast right (`docs/adr/0002-half-moon-switch.md`,
  `docs/adr/0006-half-moon-render.md`). The render carries the printed names and the LEDs (green, white, red).
- A 13-frame image sequence: a mode change walks it at 12 fps; a drag shows the frame under the pointer.
  The command leaves on release, never while crossing Brake.
- Slow, Brake and Fast are real keys, transparent over the printed names. Unknown mode: the switch is grey,
  never see-through. Off without a MIDI output (simulator included): keys disabled, nothing plays.

### Credits
- One 13px `ink-dim` line at the right end of the console bar: the version (from `package.json`), the licenses (editor and fonts), then the credits; a link turns `ink` on hover.

### Startup dialog
- Only when no MIDI port can be reached (unsupported browser, access refused, no port): a port's name does not tell what
  is wired to it. It closes when a port appears or a dump arrives. The waiting screen opens it again for the wiring.

### Mobile notice
- On a touch-only device or below 1100 px: a full-screen notice on opaque `ground`, same dialog look, that hides the
  whole page (which drops its 1100 px minimum meanwhile, so a phone shows it at a readable scale). One primary button,
  "Continue anyway"; once closed it stays closed for the session, and the focus goes to the startup dialog if open.

### Guide
- Fixed right column, never a tooltip. "Guide", with the usual side panel icon and an arrow (right closes, left opens), shows and hides it from the top right
  of the work area, on the line of the tabs and against the panel, on `surface-soft` when closed and `surface` when
  open. An arrow in the
  panel, then a button at its foot, were not understood; in the top bar it truncated the MIDI port. Open at every start, so that the notices are seen (user decision, 2026-11-24). At rest, two 15px tabs (user decision, 2026-11-24): Welcome, with the
  trademark notice and the disclaimer, and How to read the graph. On a setting: title in the mode color, machine menu name, what it sets,
  what you hear, value (with raw data or display code) / range / default, figure for tone settings.

## Motion

The playhead, the rotors, the half-moon lever and the slide of the guide panel (400 ms, ease-in-out, on its button only)
are the only motion, and they carry state. Other transitions 150 to 200 ms.
With reduced motion the rotors do not turn; the figures still update.

## Do's and Don'ts

### Do:
- **Do** keep green for Slow and red for Fast everywhere, and nothing else in color.
- **Do** show real units first; raw data lives in the guide.
- **Do** say what is calculated and what was read from the machine.
- **Do** keep every setting reachable through a standard control.

### Don't:
- **Don't** tint the darks any other way than the blue-black, or add wood, tolex or metal texture to the
  interface (the half-moon render is the one exception); every mark on the score is data.
- **Don't** add a toolbar strip; a state is one sentence above the score or a line in the popover.
- **Don't** use raw colors in components; tokens only.
- **Don't** load fonts or assets from a CDN.
