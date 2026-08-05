# EntgraBadge

Status pill for record state in tables and cards.

## Import

```tsx
import { EntgraBadge } from '@entgra-ui/mantine';
```

## Description

Soft-filled pills (the default) carry state that lives in dense lists — the
leading dot reinforces meaning without relying on color alone. Solid badges
are for one standout attribute, used sparingly. Outline badges are neutral
labels. Counters ride on nav icons and tabs.

## Basic example

```tsx
<EntgraBadge tone="success">Paid</EntgraBadge>
<EntgraBadge tone="warning">Pending</EntgraBadge>
<EntgraBadge tone="danger">Overdue</EntgraBadge>
<EntgraBadge variant="solid" tone="accent">Net Metering</EntgraBadge>
<EntgraBadge variant="outline">Domestic TOU</EntgraBadge>
<EntgraBadge variant="counter" tone="danger">2</EntgraBadge>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | **Required.** Badge content. |
| `variant` | `'soft' \| 'solid' \| 'outline' \| 'counter'` | `'soft'` | Visual style. |
| `tone` | `'success' \| 'warning' \| 'danger' \| 'info' \| 'neutral' \| 'accent'` | `'neutral'` | Semantic color. `accent` uses the brand token. |
| `dot` | `boolean` | `true` | Leading status dot (`soft` variant only). |

## Customization

- Never use `tone="accent"` for status — accent is reserved for one
  highlighted/featured badge, semantic tones (`success`/`warning`/`danger`/
  `info`) are for record state.
- `variant="counter"` badges are typically 1-2 digits — for longer counts
  consider `99+` truncation in the caller.

## TypeScript

```tsx
import type { EntgraBadgeProps, EntgraBadgeVariant, EntgraBadgeTone } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraChip`](../EntgraChip/README.md) — removable filter chips (badges are not removable)
- [`EntgraPriorityFlag`](../EntgraPriorityAndRibbons/README.md) — shape-coded status for cards
