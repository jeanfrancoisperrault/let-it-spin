# ADR 0007: Three-tier design tokens shared by Figma and CSS

- Status: accepted, 2026-12-06.

## Context

The owner asked for a mockup of every screen, built from reusable components, with three-tier tokens
and text styles used the same way everywhere in the app. Until now the CSS had one flat list of
colors in `:root` and raw sizes (15px, 18px, 6px…) repeated across rules.

## Decision

1. Tokens live in three tiers, with the same names in Figma (variable collections Primitives, Semantic,
   Component of the LetItSpin file) and in `src/ui/tokens.css`:
   primitives `--p-*` → semantic (`--ground`, `--space-md`, `--font-size-body`…) → component
   (`--button-primary-bg`, `--enum-bg-selected`…). Semantic color names are unchanged, so no TS change.
2. Text styles are Figma styles (`LetItSpin/Body`, `Mono/Figure`…) whose size is bound to the semantic
   size tokens. In CSS a style is applied through its size, weight and leading tokens; we do not use the
   `font` shorthand, which would reset `font-variant-numeric` (tabular figures).
3. `style.css`, `score.css` and `halfmoon.css` use tokens for every color, radius, font size, weight and
   step of spacing. Raw pixels remain for geometry only.
4. The mockups (10 screens: startup, waiting, Sound loaded / focused / guide closed, System, connection
   popover, console open, send error, mobile notice) are built only from component instances.

## Consequences

- The refactor changes no computed style: checked by comparing the computed styles of every element in
  four states (startup, waiting, loaded, console open) before and after.
- A new value goes into the right tier in both places; `--radius` is gone (use `--radius-control`).
- The mockup puts the status sentence next to the tabs and errors on their own row, where the half-moon
  cannot cover them; the app still places the status at the right of the work head (follow-up).
