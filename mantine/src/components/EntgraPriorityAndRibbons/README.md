# EntgraPriorityFlag / EntgraRibbon

Shape-coded status: priority flags rank work, corner ribbons mark a whole card.

## Import

```tsx
import { EntgraPriorityFlag, EntgraRibbon } from '@entgra-ui/mantine';
```

## Description

`EntgraPriorityFlag` is a small flag glyph + label used to rank work items
(low/medium/high/urgent) — the glyph means the tier still reads with color
vision deficiencies or in print. `EntgraRibbon` pins a diagonal "New" /
"Overdue" banner to the corner of a card without occupying a status badge
slot; it wraps its children in a clipped container so the ribbon corner
never bleeds outside the card.

## Basic example

```tsx
<EntgraPriorityFlag level="high" />
<EntgraPriorityFlag level="medium" />
<EntgraPriorityFlag level="low" />
<EntgraPriorityFlag level="urgent" />

<EntgraRibbon label="NEW" tone="new">
  <div style={{ padding: 18 }}>
    <div>Tariff plan</div>
    <div>Domestic TOU</div>
  </div>
</EntgraRibbon>
```

## EntgraPriorityFlag props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` | `'low' \| 'medium' \| 'high' \| 'urgent'` | `'medium'` | Priority tier — sets color and default label. |
| `label` | `ReactNode` | derived from `level` | Overrides the default English label. |
| `size` | `'sm' \| 'md'` | `'md'` | Compact size for dense table cells. |

## EntgraRibbon props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | **Required.** The card content the ribbon pins onto. |
| `label` | `ReactNode` | — | **Required.** Ribbon copy, e.g. `"NEW"`. |
| `tone` | `'new' \| 'overdue' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'accent'` | `'new'` | Ribbon color. `new`/`success` and `overdue`/`danger` are aliases. |

## Customization

- `EntgraRibbon` owns `position: relative; overflow: hidden` on its wrapper
  — don't add another `overflow: hidden` ancestor between it and the ribbon
  or the corner clips oddly.
- Reach for `urgent` sparingly — it's the only solid-filled tier, reserved
  for the one thing that needs to outrank "high".

## TypeScript

```tsx
import type { EntgraPriorityFlagProps, EntgraPriorityLevel, EntgraRibbonProps, EntgraRibbonTone } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraBadge`](../EntgraBadge/README.md) — color-only status pill; pair with these for a shape cue
- [`EntgraKanbanBoard`](../EntgraKanbanBoard/README.md) — cards there reuse `EntgraPriorityFlag`
