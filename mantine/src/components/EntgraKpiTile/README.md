# EntgraKpiTile

Dashboard KPI metric tiles with accent colors, optional delta indicators,
icons, and a responsive grid layout.

## Import

```tsx
import { EntgraKpiTile, EntgraKpiGrid } from '@entgra-ui/mantine';
```

## Description

A light, document-style tile for dashboard headers: a soft icon square, one
large number, and a caption. The top-right slot is flexible — a trend pill,
a ratio with a mini progress bar, a plain percentage, a date range, or
nothing at all — pick one per metric, never combine two. The caption can
carry a "View →" link instead of just labeling the metric, and the value can
pair with a tiny inline sparkline.

## Basic example

```tsx
<EntgraKpiGrid>
  <EntgraKpiTile
    icon={IconFileText}
    label="Total Bills"
    value="48,217"
    delta="↗ 6.2%"
    deltaTone="positive"
  />
  <EntgraKpiTile
    icon={IconFileText}
    label="Total Bills"
    value="48,217"
    delta="↗ 6.2%"
    deltaTone="positive"
    viewHref="/bills"
    viewLabel="View Bills →"
  />
  <EntgraKpiTile
    icon={IconFileText}
    label="SMS Delivery Rate"
    value="0.93%"
    badgeVariant="ratio"
    ratioLabel="54 / 215 Delivered"
    ratioPercent={25}
  />
  <EntgraKpiTile
    icon={IconFileText}
    label="Errors With Messages"
    value="215"
    badgeVariant="percentage"
    delta="30.50%"
  />
  <EntgraKpiTile
    icon={IconFileText}
    label="Total Messages"
    value="215"
    badgeVariant="dateRange"
    dateRangeFrom="01/07/2026"
    dateRangeTo="31/07/2026"
  />
  <EntgraKpiTile
    icon={IconFileText}
    label="Net Revenue"
    value="LKR 4.2M"
    delta="+3.2%"
    deltaTone="positive"
    sparklineData={[12, 14, 13, 18, 22, 20, 26]}
  />
</EntgraKpiGrid>
```

## EntgraKpiTile props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Required. Metric title. |
| `value` | `ReactNode` | — | Required. Primary numeric or text value. |
| `unit` | `ReactNode` | — | Unit suffix shown after value (e.g. MW, MWh). |
| `delta` | `ReactNode` | — | Change indicator (e.g. +3.2%). Drives the `'trend'` and `'percentage'` badge variants. |
| `deltaTone` | `'positive' \| 'negative' \| 'neutral'` | `'neutral'` | Styles delta text/pill and the sparkline color. |
| `icon` | `EntgraIconType` | — | Optional leading icon in the tile header. |
| `accent` | `'blue'\|'green'\|'amber'\|'cyan'\|'purple'\|'orange'\|'red'` | `'blue'` | Color theme for the icon square. |
| `helpText` | `ReactNode` | — | Short description; also shown in tooltip on hover/focus. |
| `index` | `number` | `0` | Stagger index for entrance animation delay. |
| `className` / `style` | — | — | passthrough |

### New in this batch — badge variants, view link, sparkline

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badgeVariant` | `'trend'\|'ratio'\|'percentage'\|'dateRange'\|'none'` | `'trend'` if `delta` is set, else `'none'` | Which top-right indicator renders. |
| `ratioLabel` | `ReactNode` | — | `badgeVariant="ratio"` — e.g. `"54 / 215 Delivered"`. |
| `ratioPercent` | `number` | `0` | `badgeVariant="ratio"` — 0-100 fill of the mini progress bar. |
| `ratioTone` | `'danger'\|'warning'\|'success'\|'accent'` | `'danger'` | `badgeVariant="ratio"` bar color. |
| `dateRangeFrom` / `dateRangeTo` | `ReactNode` | — | `badgeVariant="dateRange"` values. |
| `dateRangeFromLabel` / `dateRangeToLabel` | `string` | `'From'` / `'To'` | `badgeVariant="dateRange"` line prefixes. |
| `viewHref` | `string` | — | Renders a link in the caption row instead of a plain label-only row. |
| `viewLabel` | `ReactNode` | `'View →'` | Link text. |
| `onViewClick` | `() => void` | — | Use instead of/alongside `viewHref` for SPA navigation. |
| `sparklineData` | `number[]` | — | Renders a tiny inline SVG trend line next to the value, colored by `deltaTone`. |

## EntgraKpiGrid props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Required. `EntgraKpiTile` elements. |
| `layout` | `'grid'\|'column'` | `'grid'` | Responsive auto-fit grid or single column stack. |
| `stretch` | `boolean` | `false` | Equal-height tiles. |
| `className` | `string` | — | passthrough |

## Customization

- Keep the icon square ash-neutral (the `'blue'` default) unless a single
  KPI genuinely needs to stand out — that's why `'blue'` renders the
  Ash-neutral gray-and-border treatment rather than an actual blue tint; the
  other six accents are real, saturated tints.
- Pick exactly one `badgeVariant` per metric — never stack a trend pill and
  a ratio bar on the same tile.
- `sparklineData` is meant to be a lightweight shape next to the number, not
  a chart — for anything more detailed, use `EntgraChartCard`.

## TypeScript

```tsx
import type {
  EntgraKpiTileProps,
  EntgraKpiGridProps,
  EntgraKpiDeltaTone,
  EntgraKpiAccent,
  EntgraKpiBadgeVariant,
  EntgraKpiRatioTone,
} from '@entgra-ui/mantine';
```

## Related components

- [`EntgraCard`](../EntgraCard/README.md) — the general-purpose surface; KPI tiles are a purpose-built alternative
- [`EntgraChartCard`](../EntgraChartCard/README.md) — for a fuller chart alongside a headline number
- [`EntgraProgress`](../EntgraProgress/README.md) — `EntgraProgressBar` for a full-width progress indicator elsewhere on the page
