# EntgraLeaderboard

A ranked list where a proportional bar encodes the value.

## Import

```tsx
import { EntgraLeaderboard } from '@entgra-ui/mantine';
```

## Description

Regions by collection, officers by resolved complaints — rank, label,
proportional bar, and figure in one scannable row. Pass entries already
ranked (first = #1); the bar width is relative to the largest value in the
list.

## Basic example

```tsx
<EntgraLeaderboard
  title="Collection by region"
  caption="This month"
  entries={[
    { label: 'Kotikawatta', value: 2410000, formattedValue: '2.41M' },
    { label: 'Pita-Kotte', value: 1950000, formattedValue: '1.95M' },
    { label: 'Nugegoda', value: 1600000, formattedValue: '1.60M' },
    { label: 'Maharagama', value: 1180000, formattedValue: '1.18M' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Card heading. |
| `caption` | `ReactNode` | — | Small label on the right of the header. |
| `entries` | `EntgraLeaderboardEntry[]` | — | **Required.** Already ranked; `#1` is `entries[0]`. |
| `valueFormatter` | `(value) => string` | `toLocaleString()` | Formats each row's figure when `formattedValue` isn't set. |

## Customization

- The #1 row gets the solid accent rank badge and full-opacity bar; the rest step down in bar opacity so the list still reads as one accent family.
- Pass `formattedValue` per entry for compact figures (`'2.41M'`) while keeping `value` as the raw number the bar math uses.

## TypeScript

```tsx
import type { EntgraLeaderboardProps, EntgraLeaderboardEntry } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraHeatmap`](../EntgraHeatmap/README.md) — another intensity-encoded dashboard pattern
- [`EntgraDashboardGrid`](../EntgraDashboardGrid/README.md) — a common home for a leaderboard widget
