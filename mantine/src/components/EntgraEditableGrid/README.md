# EntgraEditableGrid

Inline-edit rows for line items — invoice lines, purchase orders, meter entries.

## Import

```tsx
import { EntgraEditableGrid } from '@entgra-ui/mantine';
```

## Description

Cells become editable fields in place (click or focus), a computed column
(e.g. amount = qty × unit price) recomputes live, and a totals row sums it.
The footer's "Add line" appends a row; each row has a remove action. Put
your computed/total column last in `columns` — the totals row spans every
column before it and puts the sum under that final column.

## Basic example

```tsx
<EntgraEditableGrid
  defaultRows={[
    { id: '1', item: 'Energy charge — TOU peak', qty: 420, unitPrice: 8.9 },
    { id: '2', item: 'Fixed charge', qty: 1, unitPrice: 540 },
  ]}
  columns={[
    { key: 'item', header: 'Item' },
    { key: 'qty', header: 'Qty', type: 'number', align: 'right', width: 110 },
    { key: 'unitPrice', header: 'Unit price', type: 'number', align: 'right', width: 150 },
    { key: 'amount', header: 'Amount', align: 'right', width: 140, compute: (row) => row.qty * row.unitPrice },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `EntgraEditableGridColumn[]` | — | **Required.** Column defs — `key`, `header`, `align`, `width`, `type` (`'text'` \| `'number'`), and optional `compute(row)` for derived/read-only columns. |
| `rows` / `defaultRows` | `T[]` | — | Controlled rows / uncontrolled initial rows. Each row needs a stable `id`. |
| `onRowsChange` | `(rows) => void` | — | Fires on any edit, add, or remove. |
| `createRow` | `() => Omit<T, 'id'>` | fields defaulted from `columns` | Builds a new row's fields for "Add line". |
| `totalKey` | `string` | first `compute` column | Column summed into the totals row. |
| `totalLabel` | `ReactNode` | `'Total'` | Totals row label. |
| `formatAmount` | `(value) => string` | 2-decimal locale format | Formats computed values and the total. |
| `addLineLabel` | `ReactNode` | `'Add line'` | Footer button copy. |
| `onAddLine` / `onRemoveRow` | `() => void` / `(id) => void` | — | Override the default add/remove behavior (e.g. to call an API). |
| `removeAriaLabel` | `string` | `'Remove line'` | Accessible label for the row's remove button. |

## Customization

- Text/number cells are Mantine `TextInput`/`NumberInput` in `variant="unstyled"`
  so they carry the source's borderless-until-focus look — restyle via the
  component's own `styles.module.css`, not by fighting Mantine's defaults.
- Leave `onAddLine`/`onRemoveRow` unset for simple client-side editing;
  supply them when line changes need to hit an API before the grid updates.

## TypeScript

```tsx
import type { EntgraEditableGridProps, EntgraEditableGridColumn } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraTreeGrid`](../EntgraTreeGrid/README.md) — read-only nested rows, for chart-of-accounts style data
- [`EntgraStickyActionBar`](../EntgraStickyActionBar/README.md) — pair below a long line-item form
