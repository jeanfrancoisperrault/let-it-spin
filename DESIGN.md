---
name: LetItSpin
description: Blue-black and white editor; green and red code the rotor mode, slow and fast
colors:
  ground: "#080809"
  surface: "#1f2025"
  surface-soft: "#1a1a1c"
  surface-press: "#424246"
  ink: "#f5f5f5"
  ink-soft: "#afafaf"
  ink-dim: "#929292"
  rule-strong: "#323236"
  control: "#747474"
  backdrop: "rgb(0 0 0 / 0.65)"
  slow: "#43e066"
  fast: "#ff3534"
  fast-text: "#ff7a73"
  warn: "#f7ad44"
typography:
  display:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
  brand:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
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
    fontSize: "16px"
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

## Tokens

Three tiers, in `src/ui/tokens.css` and in the Figma file LetItSpin (variables, same names, WEB code
syntax `var(--…)`; `docs/adr/0007-design-tokens.md`):

1. **Primitives** `--p-*`: raw values (`--p-blue-black-222`, `--p-space-10`, `--p-font-size-16`). Only the
   semantic tier reads them; styles use them only for a spacing that has no semantic step.
2. **Semantic**: meaning. Colors (`ground`, `ink`, `slow`…), spacing `--space-xs…2xl` (4, 8, 12, 16, 24, 32),
   radii `--radius-marker` 2, `-small` 4, `-control` 6, `-dialog` 12, faces `--font` and `--font-mono`, sizes
   `--font-size-caption` 13, `-body-small` 13, `-body` 16, `-title` 18, `-figure` 20, `-display` 24, weights `--weight-*`
   (`--weight-mono` 200), line heights `--leading-*`.
3. **Component**: one role in one component (`--button-primary-bg`, `--enum-border`, `--tab-underline`,
   `--console-text`, `--score-staff`, `--bar-height`, `--control-height`…). A component reads its own tokens
   first, then semantic ones.

Text styles (Figma `LetItSpin/…`, font size and family bound to the semantic variables, so that changing a
face or a size in the tokens changes every style; families bound on 2026-12-06): Brand, Display, Title, Tab,
Tab small, Body, Body small (13px, 1.4: the status sentence), Body strong, Body bold, Guide text, Caps, Caption,
and Mono/Figure, Figure large, Body, Caption, Console. In CSS a style is its size, weight and leading tokens together.

Raw pixels remain only for geometry that is not a step of the scale (fader cap, LED, half-moon fractions,
grid columns 118 / 92 / 176).

The Figma file also holds the components (Button, Preset key, Tab, Enum, Fader, Param, Status, Half-moon,
Top bar, Work head, Score, Guide panel, MIDI console, footer, popover, wiring dialog) and ten screen mockups
(page `LetItSpin · Screens`).

## Colors

- **Blue-black rule**: the darks (`ground` #080809, `surface-soft` #1A1A1C, `surface` #1F2025,
  `rule-strong` #323236, `surface-press` #424246) are near-neutral with a faint cool tint; `ground` is
  almost black. Text, `control` and `backdrop` stay neutral. The values are the Figma primitives,
  which the owner set on 2026-12-06 (they replace the #1A1A22 hue-285 ramp of the same day).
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

Three faces, one job each (user decisions, 2026-11-23 and 2026-12-06), all bundled through `@fontsource`, no CDN.

- **Instrument Sans** (400, 500, 600, 700; replaced Plus Jakarta Sans in the Figma `font/sans` token,
  owner, 2026-12-06): all words. Titles and tabs in 600 and 700, labels and buttons in
  500, prose in 400.
- **Geist Mono 200**: figures and the contents of keys. Values, past values, score times and scales,
  guide figures, selects, MIDI bytes (received bytes in 400). At this weight text under
  18px uses full `ink` or the mode color.
- **Bebas Neue 400, 16px** (`--font-param`, Figma variable font/param): the labels of the enum keys and of the
  preset keys (`--key-font`, Figma LetItSpin/Caps), capitals only; unchosen ones in `ink-soft`, `ink-dim` for presets.

Single-line interface text is centered on its capitals (`text-box: trim-both cap alphabetic`), so
both faces share one axis; boxes keep whole-pixel heights (bar controls 38px, keys and selects 36px).

Scale: 13, 16, 18, 20, 24 (body 16 since 2026-12-06, as in Figma). Tabs and section titles are 18, the tabs of the guide panel 16; Slow, Brake and Fast above the graphs are 16 bold, captions
that must not read as navigation. Sentence case everywhere; capitals appear only on the preset and half-moon keys and where the machine's own
menu prints them.

## Layout

Two columns over the footer (owner's mockups, 2026-12-06). On the left, the bar over the work area only (the
32px product avatar "Dizzy Rotor", `src/assets/product-avatar.svg`, also the favicon, then 16px on, the name "LetItSpin" in brand 20px with the 13px `ink-soft` line "MIDI rotary control for Leslie 2101/2103 mk2" under it,
dropped below 1260 px where it would run into the half-moon; the presets, centered between the brand and the
half-moon; the half-moon at its right end, 8px from
it), then the work area. On the right, the guide (`clamp(320px, 26vw, 400px)`) from the top of the window down to
the footer. Closed, the guide keeps only its switch, a 93px tab right after the end of the bar: the bar
runs on into it and the work area takes the whole width under it. The footer is always the full width, over
everything (owner, 2026-12-06): credits on the left, the MIDI connection and Save to memory on the right. Three views, one tab each: Sound, System and MIDI console
(the log of every message in and out, in a bordered panel that fills the work area, Clear at its top right; owner's
mockup, 2026-12-06). The work head holds the tabs, the status sentence right after them (at most 256px, so it stays clear
of the half-moon; on its own row below 1260 px; Body small in `ink-soft`, on the tabs' baseline, owner's Status
component 2026-12-06); an error takes a row of its own. The Guide switch is in the guide itself.
While the editor waits for the first dump, the tabs and the sentence are hidden.
Rotor settings are two columns, one per rotor, split by a 1px `surface-soft` rule with 32px on each side
(16px below 1260 px). Each column has its title and repeats the name of every row, so no figure reads as the label of
the other rotor (drawn by the owner in Figma, 2026-11-24). Rows are grouped by mode in half-moon order (slow speed, fall time; brake time;
fast speed, rise time; level), not in the order of the machine menu. The tone settings follow the same two columns,
titled Character (Horn, Cabinet) and Bass settings (Level, Crossover); keys and fader line up with the rotor faders
(6px key padding at 1300 px and below).
Rows are 36px, column titles 42px, so that all of it fits at 1440x900 (chosen by the owner over three columns, with
shorter faders, and over a third tab).
Section rules are soft (`surface-soft`, `surface` on the guide); in Sound they keep 10px on both sides; only the footer keeps an
`ink` line. The graphs grow with the window height (56 to 124 px); at 1440x900 Sound fits without scrolling. Below 1260 px the system
groups take one column. Minimum width 1100 px. Maximum width 1920 px (`--frame`): on wider screens the frame stays
centered on `ground`; the footer keeps its full-width ground, its contents follow the frame.

## Elevation

Flat surfaces, told apart by grey steps and 1px lines. The LED glow and the shadow of the dump-received
popover are the only exceptions.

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
- Native range input: 2px line filled in the mode color up to a small fader cap (owner, 2026-12-06): a 14x16px
  body centered on the line with a 4px point below (an SVG in `--fader-cap-image`), dark gradient (#202020 to
  #4B4B4B), light top edge, two grooves, a soft drop shadow, and a 2px pointer in the mode color, round at the
  bottom and running into the point (3px on hover and while dragging). The line has round ends. The rest of the line is `surface` (`--fader-track`). Ticks at real detents. Once edited, a faint marker shows
  the value last read from the machine or saved to it (owner, 2026-12-06): 6x16px, as tall as the cap, 1.5px
  outline in the mode color, radius 2, 30% opacity, no fill, no shadow. Arrows, Shift+arrows, Delete or double-click
  (not on the name).

### Keys, selects, buttons
- Lamp keys (presets): no outline, no fill. A point that lights `ink` plus a name in Bebas Neue; inactive name
  in `ink-dim`, `ink` on hover. The active key sits on `ground`, with the control radius, darker than
  the bar.
- Enum keys (Enum v2): an outlined pill (owner, 2026-12-06): no fill, a 2px `control` line centered on the
  edge; options 23px high, 4px inside, no dividers. Others in `ink-soft`, `ink` on hover; the chosen one
  is a white pill (`ink`, its center slightly darker, #D4D4D4, raw in Figma) with `ground` text, like the
  primary button (owner, 2026-12-06). No other solid white fill outside the primary button. Once edited, the key of the machine's own value is
  outlined at 60% opacity (1px `ink` pill, 2px inside the key; owner, 2026-12-06), like the marker on a fader; no "was" text next to keys (assistive tech still gets it).
- Primary button: ink. Disabled: outline and `ink-soft`, no opacity tricks.
- Connection: one button with the state in words, at the right of the footer before Save to memory (8px apart),
  opening a popover above it, 18px higher, right edges lined up, with ports, channel and dump.

### Half-moon (rotor switch)
- A 3D render of the real switch (`design/half-moon.blend`), 300px wide, its top on the top of the bar and
  hanging 84px below it: Slow left, Brake center, Fast right (`docs/adr/0002-half-moon-switch.md`,
  `docs/adr/0006-half-moon-render.md`). The render carries the printed names and the LEDs (green, white, red).
- A 13-frame image sequence: a mode change walks it at 12 fps; a drag shows the frame under the pointer.
  The command leaves on release, never while crossing Brake.
- Slow, Brake and Fast are real keys, transparent over the printed names. Unknown mode (also while waiting for a
  connection): the bare switch, rendered without lever, lamps or names, slot and lamp holes filled (owner, 2026-12-07),
  never see-through. Once the dump is read, a quiet two-line hint sits on its plate, 13px centered: "Rotor mode unknown."
  in `ink`, "Press Slow, Fast or Brake to show it." in `ink-soft` (a dump does not hold the mode); it goes as soon as a
  mode is sent or reported. Off without a MIDI output ("No output" included): keys disabled, nothing plays.

### Credits
- The footer is 50px (6px around the 38px buttons) on the console's ground with an `ink` line on top. One 13px
  `ink-dim` line at its left: the version (from `package.json`), the licenses (editor and fonts), "Source code" (the GitHub repository), then "An open-source project by touchetouche" (the name linked to LetItSpin's page on the site); a link turns `ink` on hover.

### Startup dialog
- Only when no MIDI port can be reached (unsupported browser, access refused, no port): a port's name does not tell what
  is wired to it. It closes when a port appears or a dump arrives. The waiting screen opens it again for the wiring.

### Dump received
- When a dump from the Leslie is loaded: a white popover (`ink`, `ground` text, radius `dialog`, soft drop
  shadow) centered on the work area (the controls, without the guide), the only white surface of the interface (owner's decision, ADR 0011). A
  check in a circle, "Settings received from the Leslie" in Display, then the preset and whether it matches
  its memory. No motion; it leaves after 5 s (kept while hovered), on a click or on Escape, takes no focus.

### Mobile notice
- On a touch-only device or below 1100 px: a full-screen notice on opaque `ground`, same dialog look, that hides the
  whole page (which drops its 1100 px minimum meanwhile, so a phone shows it at a readable scale). One primary button,
  "Continue anyway"; once closed it stays closed for the session, and the focus goes to the startup dialog if open.

### Guide
- Fixed right column, never a tooltip. "Guide", with the usual side panel icon and an arrow (right closes, left opens), shows and hides it from the top
  of the panel itself (12px from the top, so centered on the bar's height; 28px from its left edge; the guide's own
  text 12px below), on `surface` when open. Closed, the panel narrows to 93px and holds only the switch, now a tab of
  the bar's color and height (62px, square corners, 12px inside), flush with the top and the right edge, right
  after the end of the bar, which seems to run on into it (owner's screen 05, 2026-12-06; it was at the right of the
  work head before, then a rounded button 8px inside the column, then a tab 18px after the bar). An arrow in the
  panel, then a button at its foot, were not understood; in the top bar it truncated the MIDI port. Open at every start, so that the notices are seen (user decision, 2026-11-24). At rest, two 15px tabs (user decision, 2026-11-24): Welcome, with the
  trademark notice and the disclaimer, and How to read the graph. On a setting: title in the mode color, machine menu name, what it sets,
  what you hear, value (with raw data or display code) / range / default, figure for tone settings.

## Motion

The playhead, the rotors, the half-moon lever and the slide of the guide panel (400 ms, ease-in-out, on its button only)
are the only motion, and they carry state. When the guide opens, its text fades in (200 ms) only after 300 ms,
once the panel is nearly open; when it closes, the text fades out first (150ms), then the panel slides shut (owner, 2026-12-06).
Other transitions 150 to 200 ms.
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
- **Don't** use raw colors, sizes or radii in components; tokens only (component tier first).
- **Don't** load fonts or assets from a CDN.
