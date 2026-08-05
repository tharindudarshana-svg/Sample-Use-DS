# EntgraCard

The base surface for grouped content — a header row, a body, and an optional
footer of actions.

## Import

```tsx
import { EntgraCard } from '@entgra-ui/mantine';
```

## Description

A 1px-bordered surface with a whisper of shadow, used under every dashboard
panel, table, and chart shell in the library. A header row (title + optional
subtitle, with `actions` on the right) sits above the body; an optional
footer strip renders on a soft background for a row of actions like "Pay
now" / "View bill".

## Basic example

```tsx
<EntgraCard
  title="Billing summary"
  subtitle="01 Mar – 31 Mar 2026"
  actions={<EntgraBadge tone="danger">Overdue</EntgraBadge>}
  footer={
    <>
      <EntgraButton variant="primary">Pay now</EntgraButton>
      <EntgraButton variant="secondary">View bill</EntgraButton>
    </>
  }
>
  <div>Outstanding: LKR 4,876</div>
</EntgraCard>

// Flush body (e.g. a table)
<EntgraCard title="Recent bills" padded={false}>
  <EntgraAppTable columns={columns} rows={rows} />
</EntgraCard>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Header title. |
| `subtitle` | `ReactNode` | — | Small muted line under the title (e.g. a date range). |
| `actions` | `ReactNode` | — | Right side of the header row — a badge, buttons, a link. |
| `footer` | `ReactNode` | — | Footer strip of actions on a soft background with a top border. |
| `children` | `ReactNode` | — | Body content. |
| `padded` | `boolean` | `true` | Adds standard padding around `children`. Turn off for tables/charts that should sit flush to the edges. |
| `className` / `style` | — | — | passthrough |

## Customization

- Omit `title`/`subtitle`/`actions` entirely and the header row doesn't
  render — use this for the plain icon + description card pattern.
- `footer` is meant for a small row of actions, not arbitrary content — for
  anything richer, put it in `children` instead.

## TypeScript

```tsx
import type { EntgraCardProps } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraKpiTile`](../EntgraKpiTile/README.md) — a purpose-built metric tile, not built on this card
- [`EntgraChartCard`](../EntgraChartCard/README.md) — chart panel shell with the same chrome
- [`EntgraAppTable`](../EntgraAppTable/README.md) — typically wrapped in `EntgraCard` with `padded={false}`
