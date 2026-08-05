# EntgraGaugeChart

Progress-to-goal and pipeline drop-off, as inline SVG/CSS charts.

## Import

```tsx
import { EntgraGaugeChart, EntgraFunnelChart } from '@entgra-ui/mantine';
```

## Description

`EntgraGaugeChart` shows progress toward a goal as a half-circle arc, built
from a `conic-gradient` (the same technique as `EntgraProgressRing`, adapted
to a half circle) — no charting library. `EntgraFunnelChart` shows drop-off
across stages as tapering horizontal bars, each with a value and an
opacity-scaled fill so the accent color reads as "confidence" from
top to bottom of the pipeline. Both use the accent color for the primary
value.

## Basic example

```tsx
<EntgraGaugeChart title="Collection target" value={78} caption="of LKR 10M" />

<EntgraFunnelChart
  title="Complaint resolution funnel"
  stages={[
    { label: 'Received', value: 1240 },
    { label: 'Triaged', value: 1010 },
    { label: 'In progress', value: 742 },
    { label: 'Resolved', value: 468 },
  ]}
/>
```

## Props

### EntgraGaugeChart

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Heading above the arc. |
| `value` | `number` | — | **Required.** 0-100. |
| `valueLabel` | `ReactNode` | `` `${value}%` `` | Big number inside the arc. |
| `caption` | `ReactNode` | — | Small line under the value. |
| `size` | `number` | `180` | Arc diameter in px. |

### EntgraFunnelChart

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Heading above the stages. |
| `stages` | `EntgraFunnelStage[]` | — | **Required.** Ordered widest-to-narrowest; bar widths are relative to `stages[0].value`. |
| `valueFormatter` | `(value) => string` | `toLocaleString()` | Formats each stage's figure. |

## Customization

- Funnel bar fill opacity steps down evenly across stages (accent at full opacity for stage one), and text automatically switches to dark once the fill is light enough to need it — no per-stage color prop needed.
- Gauge arc math clamps `value` to 0-100 so a bad input can't overflow the ring.

## TypeScript

```tsx
import type { EntgraGaugeChartProps, EntgraFunnelChartProps, EntgraFunnelStage } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraProgress`](../EntgraProgress/README.md) — linear bar, ring, and spinner primitives
- [`EntgraBulletChart`](../EntgraBulletChart/README.md) — actual-vs-target in a compact bar, the alternative to a gauge when space is tight
