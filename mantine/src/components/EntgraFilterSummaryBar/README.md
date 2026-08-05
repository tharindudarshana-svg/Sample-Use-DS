# EntgraFilterSummaryBar

A compact "Filters: [chips] … Matched N of total" bar summarizing the
current query state.

## Import

```tsx
import { EntgraFilterSummaryBar } from '@entgra-ui/mantine';
```

## Basic example

```tsx
<EntgraFilterSummaryBar
  chips={activeFilters.map((f) => ({ id: f.id, label: f.label }))}
  onRemove={removeFilter}
  matched={48}
  total={120}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `chips` | `{ id, label }[]` | — | **Required.** Active filter chips. |
| `onRemove` | `(id: string) => void` | — | **Required.** Fires when a chip's × is clicked. |
| `emptyLabel` | `ReactNode` | `'None applied.'` | Shown when `chips` is empty. |
| `matched` / `total` | `number` | — | Renders "Matched N of total" on the right. |

## TypeScript

```tsx
import type { EntgraFilterSummaryBarProps, EntgraFilterSummaryChip } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraChip`](../EntgraChip/README.md)
- [`EntgraFilterField`](../EntgraFilterField/README.md)
