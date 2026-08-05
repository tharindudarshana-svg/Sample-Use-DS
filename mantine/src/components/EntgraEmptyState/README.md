# EntgraEmptyState

The considered empty state every list should have — icon tile, heading,
description, and an optional action — instead of a bare spinner on a blank
page.

## Import

```tsx
import { EntgraEmptyState } from '@entgra-ui/mantine';
```

## Description

A centered card with a rounded icon tile (or a fully custom
`illustration`), a heading, an optional description, and up to two actions.
`tone` tints the default tile for no-results/neutral, error (`danger`), or
informational contexts, so the same component covers "no complaints yet",
"no results for your search", and "couldn't load this list" without extra
one-off components.

## Basic example

```tsx
<EntgraEmptyState
  icon={IconAlertOctagon}
  title="No complaints yet"
  description="When you raise a complaint it will appear here with live status tracking."
  actionLabel="Make a complaint"
  onAction={openComplaintForm}
/>

<EntgraEmptyState
  tone="danger"
  icon={IconAlertTriangle}
  title="Couldn't load this list"
  description="Something went wrong fetching your data."
  actionLabel="Retry"
  onAction={refetch}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `EntgraIconType` | `IconInbox` | Icon inside the default tile. |
| `illustration` | `ReactNode` | — | Full custom replacement for the icon tile. |
| `tone` | `'neutral' \| 'danger' \| 'info'` | `'neutral'` | Tints the default tile. |
| `title` | `ReactNode` | — | **Required.** |
| `description` | `ReactNode` | — | Sub-line under the title. |
| `actionLabel` / `actionIcon` / `onAction` | `string` / `EntgraIconType` / `fn` | — | Primary action button. |
| `secondaryActionLabel` / `onSecondaryAction` | `string` / `fn` | — | Secondary (outlined) action button. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Card padding. |
| `className` / `style` | — | — | Applied to the root card. |

## Customization

- Pass `illustration` for a bespoke SVG/image instead of the icon-in-a-tile pattern.
- Use `tone="danger"` for failed-to-load states, `tone="info"` for informational ones, and the `neutral` default for genuine no-data-yet/no-results states.

## TypeScript

```tsx
import type { EntgraEmptyStateProps, EntgraEmptyStateTone } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraSkeleton`](../EntgraSkeleton/README.md) — shows while the list is loading, before it resolves to data or this empty state.
