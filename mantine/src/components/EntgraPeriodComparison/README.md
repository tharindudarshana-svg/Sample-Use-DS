# EntgraPeriodComparison

Period-over-period framing — a range selector, this-vs-last values, and the variance called out.

## Import

```tsx
import { EntgraPeriodComparison } from '@entgra-ui/mantine';
```

## Description

Every dashboard number means more next to its prior period. Pairs a range
segment control (Month/Quarter/Year) with the current and previous values
(each backed by a proportional bar) and a signed variance callout. The
variance badge is green when the movement is favorable and red when it's
adverse — set by `favorable`, not by the raw sign — the same
direction-agnostic convention as the KPI tile's delta.

## Basic example

```tsx
<EntgraPeriodComparison
  title="Revenue — this month vs last"
  currentLabel="This month"
  currentValue="LKR 8.24M"
  previousLabel="Last month"
  previousValue="LKR 7.76M"
  previousPercent={94}
  variancePercent={6.2}
  varianceCaption="+LKR 480K vs prior period"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Card heading. |
| `ranges` / `activeRange` / `onRangeChange` | `EntgraOption[]`, `string`, `(v) => void` | Month/Quarter/Year | Range segment control. |
| `currentLabel` / `currentValue` / `currentPercent` | `string`, `ReactNode`, `number` | `'This period'` / — / `100` | This-period column. |
| `previousLabel` / `previousValue` / `previousPercent` | `string`, `ReactNode`, `number` | `'Last period'` / — / `100` | Last-period column. |
| `varianceLabel` / `variancePercent` / `varianceCaption` | `string`, `number`, `ReactNode` | `'Variance'` / — / — | Signed variance (e.g. `6.2` or `-6.2`) and its supporting caption. |
| `favorable` | `'increase' \| 'decrease'` | `'increase'` | Which direction of `variancePercent` is green vs red. |

## Customization

- For a metric where a decrease is good (e.g. average handling time), set `favorable="decrease"` — a negative `variancePercent` then renders green.
- `currentPercent`/`previousPercent` are independent bar widths, not derived from the values — pass the actual proportion (e.g. previous-vs-current ratio) you want shown.

## TypeScript

```tsx
import type { EntgraPeriodComparisonProps } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraDatamodeSelector`](../EntgraDatamodeSelector/README.md) — pairs well above this card
- [`EntgraKpiTile`](../EntgraKpiTile/README.md) — single-value delta tile using the same favorable/adverse convention
