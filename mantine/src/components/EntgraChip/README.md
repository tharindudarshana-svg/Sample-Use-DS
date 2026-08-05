# EntgraChip

Removable filter chips (`EntgraChip`) plus static record tags (`EntgraTag`).

## Import

```tsx
import { EntgraChip, EntgraTag } from '@entgra-ui/mantine';
```

## Description

Removable chips reflect active query state — render one per active filter and
clear it via the × button. Tags are static, non-removable labels on a
record.

## Basic example

```tsx
{activeFilters.map((f) => (
  <EntgraChip key={f.id} onRemove={() => removeFilter(f.id)}>{f.label}</EntgraChip>
))}
{activeFilters.length === 0 && <span>All filters cleared.</span>}

<EntgraTag>Solar</EntgraTag>
<EntgraTag>Residential</EntgraTag>
```

## EntgraChip props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | **Required.** Chip label. |
| `onRemove` | `() => void` | — | Renders a × button when present. |
| `tone` | `'accent' \| 'neutral'` | `'accent'` | `accent` for query-state chips, `neutral` for saved/quick-access chips. |
| `icon` | `EntgraIconType` | — | Optional leading icon (e.g. a bookmark icon for saved filters). |

## EntgraTag props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | **Required.** Tag label. |

## TypeScript

```tsx
import type { EntgraChipProps, EntgraTagProps } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraFilterSummaryBar`](../EntgraFilterSummaryBar/README.md) — renders a row of `EntgraChip`s with a matched-count
- [`EntgraTableFilterBar`](../EntgraTableFilterBar/README.md) — uses `EntgraChip` for applied conditions and saved filters
