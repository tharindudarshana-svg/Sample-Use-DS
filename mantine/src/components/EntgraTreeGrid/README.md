# EntgraTreeGrid

A table whose first column nests — chart of accounts, BOM, org structure.

## Import

```tsx
import { EntgraTreeGrid } from '@entgra-ui/mantine';
```

## Description

Indentation plus a disclosure caret on the first column show hierarchy
while every other column stays aligned across rows regardless of depth.
Click a branch row (or its caret) to expand/collapse; leaf rows render
without a caret but keep the same indentation rhythm.

## Basic example

```tsx
<EntgraTreeGrid
  columns={[
    { key: 'name', header: 'Account', render: (d) => d.name },
    { key: 'code', header: 'Code', render: (d) => <span style={{ fontFamily: 'var(--entgra-font-mono)' }}>{d.code}</span> },
    { key: 'balance', header: 'Balance (LKR)', align: 'right', render: (d) => d.balance.toLocaleString() },
  ]}
  nodes={[
    {
      id: 'assets',
      data: { name: 'Assets', code: '1000', balance: 12480000 },
      children: [
        {
          id: 'current-assets',
          data: { name: 'Current assets', code: '1100', balance: 8240000 },
          children: [
            { id: 'cash', data: { name: 'Cash & equivalents', code: '1110', balance: 3120000 } },
            { id: 'ar', data: { name: 'Accounts receivable', code: '1120', balance: 5120000 } },
          ],
        },
      ],
    },
    { id: 'liabilities', data: { name: 'Liabilities', code: '2000', balance: 4860000 } },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `EntgraTreeGridColumn[]` | — | **Required.** `key`, `header`, `align`, `width`, `render(data, node)`. First column also gets the caret/indent. |
| `nodes` | `EntgraTreeGridNode[]` | — | **Required.** Recursive `{ id, data, children? }` tree. |
| `defaultExpandedIds` | `Array<string \| number>` | every branch node | Uncontrolled initial expanded state. |
| `expandedIds` / `onExpandedChange` | `Array<string \| number>` / `(ids) => void` | — | Controlled expanded state. |
| `onRowClick` | `(node) => void` | — | Fires for any row click, in addition to the built-in expand/collapse. |
| `indent` | `number` | `24` | Indentation per depth level, in px. |

## Customization

- All rows start fully expanded by default (matches the source); pass
  `defaultExpandedIds={[]}` for a collapsed-by-default tree.
- `render` receives the row's `data` and the full `node` — return whatever
  markup the column needs (badges, links, monospace amounts).

## TypeScript

```tsx
import type { EntgraTreeGridProps, EntgraTreeGridNode, EntgraTreeGridColumn } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraEditableGrid`](../EntgraEditableGrid/README.md) — flat, editable line items rather than nested read-only rows
