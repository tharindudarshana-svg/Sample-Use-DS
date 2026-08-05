# Authoring a component for @entgra-ui/mantine

This is the spec every `EntgraX` component in this package follows. Read it
in full before adding or editing a component — consistency across ~90
components only works if everyone follows the same rules.

## Source of truth

The visual design is `../project/Ash Component Library.dc.html` (a Claude
Design export — an HTML/CSS/JS prototype, **not** production code). Find your
section with its `id="..."` anchor (e.g. `<section id="kpi">`), read the
markup between that `<section>` and the next one, and re-implement it exactly
— same layout, spacing, colors, type scale, radii, shadows, states, copy —
using React + Mantine + CSS Modules. Do not copy the prototype's internal
structure (it uses a template DSL with `{{expr}}` interpolation and
`sc-if`/`sc-for` directives compiled by `support.js` — that's the design
tool's runtime, not something to port). Match the pixels, not the markup.

The companion `Ash Component Library.md` has a prose description and "when
to use" note per section if you want the intent in plain English before
diving into the HTML.

## File layout (required, no exceptions)

```
src/components/EntgraFoo/
  index.tsx            — the component(s)
  types.ts             — exported prop interfaces
  styles.module.css     — CSS module
  README.md             — usage docs (see template below)
```

Never drop a lone `.tsx` file directly under `src/components/`. A composite
section (e.g. "KPI Cards") that naturally produces a tile + a grid wrapper
(`EntgraKpiTile` + `EntgraKpiGrid`) may live in ONE directory sharing one
`index.tsx`/`types.ts`/`styles.module.css`/`README.md`, exporting both names —
follow `EntgraKpiTile`'s existing pattern for that.

## Design tokens — never hardcode a hex value

Import from `../../theme/tokens` for JS-side values (rare — mostly you won't
need this) and use the CSS custom properties from `../../theme/tokens.css`
(already loaded once by `EntgraThemeProvider`) inside `styles.module.css`:

| Token | CSS var | Notes |
|---|---|---|
| Accent | `var(--entgra-accent)` | brand color, sets from `EntgraThemeProvider accent` prop |
| Accent soft/300/700 | `var(--entgra-accent-soft)` / `-300` / `-700` | pre-mixed tints, use instead of `color-mix()` in your own CSS so components stay consistent |
| Radius | `var(--entgra-radius)` | base control radius. Card radius is typically `calc(var(--entgra-radius) + 6px)` per the source |
| Ash neutrals | `var(--entgra-ash-25)` … `var(--entgra-ash-900)` | see tokens.css for the full ramp (25/50/100/200/300/400/500/600/700/900) |
| Semantic | `var(--entgra-success)` / `-warning` / `-danger` / `-info` (+ `-soft` variants) | status only, never decoration |
| Shadows | `var(--entgra-shadow-1)` … `-4` | 1=card, 2=raised, 3=popover, 4=modal |
| Fonts | `var(--entgra-font-base)` / `-mono` | mono is for numeric/code values (amounts, IDs, hex codes) |

If you need a value not covered by a token (e.g. a one-off animation
keyframe), define it locally in the component's own CSS module — don't
invent new global tokens without a real reason.

## Mantine vs. hand-rolled markup

Use the matching **Mantine** primitive (from `@mantine/core`) for standard
interactive controls, styled via `classNames`/`styles` (or a wrapping class
from your CSS module) to hit the exact Ash visuals:

- Buttons → `Button`, `ActionIcon`
- Text/number/textarea inputs → `TextInput`, `NumberInput`, `Textarea`
- Select / multi-select → `Select`, `MultiSelect`, `Autocomplete`
- Checkbox / Radio / Switch → `Checkbox`, `Radio`, `Switch`
- Tooltip → `Tooltip`
- Modal / Drawer / Popover → `Modal`, `Drawer`, `Popover`
- Menu (dropdown, context menu) → `Menu`
- Tabs → `Tabs`
- Pagination → `Pagination`
- Progress → `Progress`, `RingProgress`, `Loader`
- Date range → `@mantine/dates` `DatePickerInput` (it's a peer-adjacent
  optional dep — only pull it in if you're building a date component; note
  it in that component's README as an additional peer dependency)

You get keyboard nav, focus trapping, and a11y for free this way — don't
rebuild what Mantine already does correctly. Override Mantine's own colors
via its `styles`/`classNames` props so the CSS-var tokens above win; do not
fight Mantine by wrapping everything in `!important`.

For **composite, dashboard-specific patterns with no Mantine equivalent**
(KPI cards, sidebar, kanban board, heatmap, timeline, master-detail, gauge,
etc.) hand-roll the markup with plain elements + your CSS module, same as the
source HTML does.

## Props — required shape

Every component:

- Exports a named function component (no default export from `index.tsx`
  except where the file legitimately has one primary export — named exports
  are what `src/index.js` re-exports).
- Has an exported `Entgra<Name>Props` interface in `types.ts`.
- Extends `EntgraPassthroughProps` from `../../utils/sharedTypes` (adds
  `className?` and `style?`) unless there's a specific reason not to.
- Uses controlled-with-sensible-uncontrolled-default where the source shows
  interactive state (e.g. `value`/`onChange` optional, with internal
  `useState` fallback when the consumer doesn't pass `value` — see
  `EntgraButton`/selection controls for the pattern once batch 2 lands).
- Prefers configurable copy/labels as optional string props with the source
  HTML's copy as the default (see `EntgraAccountCreation`'s
  `accountNumberLabel`, `submitLabel`, etc. in the existing repo README for
  the exact style to match) rather than hardcoding English strings.
- Accepts `icon?: EntgraIconType` (from `../../utils/sharedTypes`) for any
  slot that took an inline SVG icon in the source, not a hardcoded icon.
- Uses `cx()` from `../../utils/cx` to merge internal class names with the
  consumer's `className`.

Keep props flat and boring. Don't invent a render-prop/slot API unless the
source's own variety (e.g. KPI badge variants) genuinely needs a discriminated
union — then use a `variant`/`type` string union prop, not booleans-that-
should-have-been-an-enum.

## README.md template

Copy this structure (matches the existing `EntgraKpiTile` /
`EntgraAccountCreation` READMEs already shipping in this org):

```markdown
# EntgraFoo

One-sentence description.

## Import

\`\`\`tsx
import { EntgraFoo } from '@entgra-ui/mantine';
\`\`\`

## Description

A short paragraph — what it renders, what it's for.

## Basic example

\`\`\`tsx
<EntgraFoo ... />
\`\`\`

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| \`propName\` | \`type\` | \`default\` | description |

## Customization

- Bullet points on the props/patterns a consumer will actually reach for.

## TypeScript

\`\`\`tsx
import type { EntgraFooProps } from '@entgra-ui/mantine';
\`\`\`

## Related components

- [\`EntgraBar\`](../EntgraBar/README.md) — why they pair
```

## Registering the component (do this last, or list it clearly in your report)

1. `src/index.js` — add `export { EntgraFoo } from './components/EntgraFoo';`
2. `src/types.d.ts` — add:
   ```ts
   export type EntgraFooProps = import('./components/EntgraFoo/types').EntgraFooProps;
   declare const EntgraFoo: React.FC<EntgraFooProps>;
   // + add EntgraFoo to the final `export { ... }` list
   ```

If you're working as part of a parallel batch, **do not edit `src/index.js`
or `src/types.d.ts` directly** — another batch is very likely touching those
same lines at the same time and one of you will silently clobber the other.
Instead, end your work with an explicit list (component name → export line →
types.d.ts block) in your final report so the integration pass can apply all
batches' exports in one pass.

## Quality bar before you call a component done

- Every interactive affordance in the source (buttons, toggles, expand/
  collapse, tabs, dropdown open/close, drag handles that at least show a
  grab cursor) has real React state behind it — not just static markup.
- Responsive behavior the source has (grid `auto-fit`/`minmax`, sidebar
  collapsing to a drawer, tables scrolling horizontally) is preserved.
- No hardcoded hex colors outside `tokens.css`/`tokens.ts` — grep your own
  `styles.module.css` for `#` before finishing.
- `EntgraSoundToggle`/toast integrations aside, don't import
  `../../utils/sound` unless your component is one of the few the source
  actually wires a sound cue to (search sounds, toasts, the command
  palette) — most components should stay silent.
