# EntgraBulletChart

Actual-vs-target in one compact horizontal bar.

## Import

```tsx
import { EntgraBulletChart } from '@entgra-ui/mantine';
```

## Description

A measure bar, a target marker (vertical tick), and qualitative
poor/satisfactory/good bands behind it — the honest alternative to
`EntgraGaugeChart` when space is tight. Renders one row per measure.

## Basic example

```tsx
<EntgraBulletChart
  measures={[
    { label: 'Monthly collection', value: 8.24, target: 10, valueLabel: '8.24M', targetLabel: '10M target' },
    { label: 'Reads captured', value: 44.7, target: 44, tone: 'success', valueLabel: '44.7K', targetLabel: '44K target' },
    { label: 'Complaint SLA', value: 68, target: 90, tone: 'warning', valueLabel: '68%', targetLabel: '90% target' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `measures` | `EntgraBulletMeasure[]` | — | **Required.** One row per measure. |

### `EntgraBulletMeasure`

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Row label. |
| `value` / `target` | `number` | — | **Required.** Actual and target, same unit. |
| `max` | `number` | `Math.max(value, target)` | Scale ceiling. |
| `valueLabel` / `targetLabel` | `ReactNode` | formatted `value`/`target` | Display text for the figures line. |
| `tone` | `'accent' \| 'success' \| 'warning' \| 'danger'` | `'accent'` | Measure bar color. |
| `bands` | `[number, number, number]` | `[60, 85, 100]` | Poor/satisfactory/good band breakpoints, percent of `max`. |

## Customization

- Set `tone="danger"` on a measure that's badly off-target to make it pop out of a list of otherwise-accent bars.
- Adjust `bands` per row if "good" means something different across measures.

## TypeScript

```tsx
import type { EntgraBulletChartProps, EntgraBulletMeasure, EntgraBulletTone } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraGaugeChart`](../EntgraGaugeChart/README.md) — the roomier alternative when a card can afford a full arc
- [`EntgraProgress`](../EntgraProgress/README.md) — a plain progress bar with no target marker
