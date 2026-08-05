# EntgraChartCard

Chart panel shell with a simple inline SVG line/bar chart — no charting
library dependency.

## Import

```tsx
import { EntgraChartCard } from '@entgra-ui/mantine';
```

## Description

Charting inherits the palette: the highlighted series renders in accent
color, supporting series step down the ash ramp, and gridlines stay
barely-there. This is a shell + basic chart primitive — a `type="bar"` single
series with one highlighted bar, or a `type="line"` multi-series line with
an optional legend — not a full charting engine. For anything richer, render
your own chart (or a real charting library) inside a plain `EntgraCard`.

## Basic example

```tsx
<EntgraChartCard
  title="Bill amount analysis"
  subtitle="Monthly total over time (LKR)"
  type="bar"
  labels={['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']}
  data={[3200, 2500, 4300, 3600, 4900, 4000]}
/>

<EntgraChartCard
  title="Monthly usage trend"
  subtitle="Import vs. baseline"
  type="line"
  height={200}
  series={[
    { name: 'This year', data: [130, 95, 110, 70, 80, 45, 60], highlight: true },
    { name: 'Last year', data: [150, 120, 130, 95, 105, 70, 85] },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | `ReactNode` | — | Header text. |
| `type` | `'bar' \| 'line'` | `'bar'` | Chart primitive to render. |
| `labels` | `string[]` | — | `type="bar"` x-axis category labels. |
| `data` | `number[]` | — | `type="bar"` single series of values, one per label. |
| `highlightIndex` | `number` | `data.length - 1` | `type="bar"` index rendered in accent color; the rest render ash. |
| `series` | `EntgraChartLineSeries[]` | — | `type="line"` — `{ name?, data, highlight? }[]`. |
| `height` | `number` | `170` (bar) / `200` (line) | Plot height in px. |
| `legend` | `boolean` | `true` | Shows a color-keyed legend for named `line` series. |
| `className` / `style` | — | — | passthrough |

## Customization

- Keep to one accent (`highlight`) series so the eye knows where to look —
  the rest should step down the ash ramp, not compete for attention.
- Both chart types are SVG-based and scale to their container's width; give
  the wrapping element a fixed or responsive width.

## TypeScript

```tsx
import type { EntgraChartCardProps, EntgraChartLineSeries, EntgraChartCardType } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraCard`](../EntgraCard/README.md) — the general surface this borrows its chrome from
- [`EntgraKpiTile`](../EntgraKpiTile/README.md) — `sparklineData` for a much smaller inline trend next to a number
