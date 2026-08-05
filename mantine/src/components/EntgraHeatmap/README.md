# EntgraHeatmap

Intensity across two dimensions, e.g. usage by hour and weekday.

## Import

```tsx
import { EntgraHeatmap } from '@entgra-ui/mantine';
```

## Description

A generic `x`/`y`/`value` grid — accent opacity carries magnitude, and a
4-step legend anchors the scale from low to high. Cells with no matching
data point render empty. The x-axis label row thins itself to ~5 evenly
spaced labels once there are more than 5 columns, so a 24-hour axis stays
readable.

## Basic example

```tsx
<EntgraHeatmap
  title="Consumption by hour & day"
  xLabels={['00', '01', '02', /* … */ '23']}
  yLabels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
  data={[
    { x: '08', y: 'Mon', value: 42 },
    { x: '09', y: 'Mon', value: 61 },
    // …
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Card heading. |
| `data` | `EntgraHeatmapCell[]` | — | **Required.** Sparse `{ x, y, value }` list. |
| `xLabels` / `yLabels` | `string[]` | — | **Required.** Column/row order. |
| `legendLowLabel` / `legendHighLabel` | `string` | `'Low'` / `'High'` | Legend endpoints. |
| `valueFormatter` | `(value) => string` | `String(value)` | Used in each cell's native tooltip. |

## Customization

- Intensity normalizes against the min/max of the `data` you pass in — filter or pre-aggregate before rendering if you need a fixed scale.
- The grid scrolls horizontally on narrow viewports rather than compressing cells past legibility.

## TypeScript

```tsx
import type { EntgraHeatmapProps, EntgraHeatmapCell } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraLeaderboard`](../EntgraLeaderboard/README.md) — another proportional-encoding dashboard pattern
- [`EntgraGaugeChart`](../EntgraGaugeChart/README.md) — gauge/funnel charts for targets and pipelines
