# EntgraAppTable

The base data table: neutral header, generous row height, right-aligned
numbers, and status as badges.

## Import

```tsx
import { EntgraAppTable } from '@entgra-ui/mantine';
```

## Description

A generic, column-configurable table for any dataset. The header uses ash,
not the accent — a deliberate change from older magenta bars. Row actions
stay quiet until needed (secondary bordered buttons), status renders as
`EntgraBadge`, and the whole table sits in a horizontal-scroll wrapper so
narrow viewports don't break the layout.

## Basic example

```tsx
<EntgraAppTable
  columns={[
    { key: 'cycle', header: 'Billing cycle' },
    { key: 'id', header: 'Bill ID', mono: true },
    { key: 'consumption', header: 'Consumption', align: 'right', render: (r) => `${r.consumption} kWh` },
    { key: 'amount', header: 'Amount', align: 'right', render: (r) => `LKR ${r.amount}` },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <EntgraBadge tone={r.status === 'Paid' ? 'success' : 'danger'}>{r.status}</EntgraBadge>,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (r) => (
        <>
          <EntgraButton variant="secondary" size="sm">View</EntgraButton>
          <EntgraButton variant="secondary" size="sm">Download</EntgraButton>
        </>
      ),
    },
  ]}
  rows={bills}
  rowKey={(r) => r.id}
  emptyMessage="No bills yet."
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `EntgraAppTableColumn<T>[]` | — | **Required.** `{ key, header, align?, width?, render?, mono? }` per column. |
| `rows` | `T[]` | — | **Required.** Row data — any shape. |
| `rowKey` | `(row, index) => string \| number` | index | Row React key. |
| `onRowClick` | `(row, index) => void` | — | Makes rows clickable (adds a hover state). |
| `emptyMessage` | `ReactNode` | `'No records to show.'` | Shown in place of the body when `rows` is empty. |
| `className` / `style` | — | — | Applied to the scroll wrapper. |

## EntgraAppTableColumn

| Prop | Type | Description |
| --- | --- | --- |
| `key` | `string` | Column identity and default cell accessor (`row[key]`). |
| `header` | `ReactNode` | Column header label. |
| `align` | `'left' \| 'right' \| 'center'` | Defaults `'left'`; use `'right'` for numeric columns (tabular numerals). |
| `width` | `number \| string` | Optional fixed column width. |
| `render` | `(row, rowIndex) => ReactNode` | Custom cell content — badges, formatted numbers, action buttons. |
| `mono` | `boolean` | Renders the cell in the monospace font (IDs, codes). |

## Customization

- Pair with `EntgraCard` (`padded={false}`) or `EntgraTableFilterBar` for the
  full toolbar-plus-table pattern.
- Right-align every numeric column — it's what makes a column of amounts
  scannable.

## TypeScript

```tsx
import type { EntgraAppTableProps, EntgraAppTableColumn } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraTableFilterBar`](../EntgraTableFilterBar/README.md) — mounts this as `children` with search/sort/filter/export
- [`EntgraBadge`](../EntgraBadge/README.md) — status column cells
- [`EntgraCard`](../EntgraCard/README.md) — typical wrapping chrome (`padded={false}`)
