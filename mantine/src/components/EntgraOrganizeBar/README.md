# EntgraOrganizeBar

The organization layer above a dataset — saved views, sort, and grouping.

## Import

```tsx
import { EntgraOrganizeBar } from '@entgra-ui/mantine';
```

## Description

Two stacked toolbar rows: a saved-view pill switcher (with an optional
dashed "Save view" affordance), and a sort + group-by row with a
sort-direction toggle. Pairs with
[`EntgraFacetedSidebar`](../EntgraFacetedSidebar/README.md) to narrow the
same dataset. This is distinct from
[`EntgraTableFilterBar`](../EntgraTableFilterBar/README.md), which is
filter/search/export-focused — use both together above a table when a
screen needs both layers.

## Basic example

```tsx
<EntgraOrganizeBar
  savedViews={[
    { value: 'all', label: 'All bills' },
    { value: 'overdue', label: 'Overdue only' },
  ]}
  activeView={view}
  onViewChange={setView}
  onSaveView={() => openSaveViewDialog()}
  sortOptions={[{ value: 'billDate', label: 'Bill date' }, { value: 'amount', label: 'Amount' }]}
  sortValue={sort}
  onSortChange={setSort}
  groupOptions={[{ value: 'none', label: 'None' }, { value: 'tariff', label: 'Tariff' }]}
  groupValue={group}
  onGroupChange={setGroup}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `savedViews` | `EntgraOption[]` | 3 example views | Pills for the saved-view switcher. |
| `activeView` / `onViewChange` | `string`, `(v) => void` | uncontrolled | Active saved view. |
| `onSaveView` | `() => void` | — | Shows the dashed "Save view" pill when passed. |
| `savedViewsLabel` / `saveViewLabel` | `string` | `'Saved views'` / `'Save view'` | Copy. |
| `sortOptions` / `sortValue` / `onSortChange` | `EntgraOption[]`, `string`, `(v) => void` | 3 example fields | Sort field select. |
| `sortDirection` / `onSortDirectionChange` | `'asc' \| 'desc'`, `(d) => void` | `'desc'` | Sort direction toggle. |
| `groupOptions` / `groupValue` / `onGroupChange` | `EntgraOption[]`, `string`, `(v) => void` | 3 example fields | Group-by select. |
| `sortLabel` / `groupLabel` | `string` | `'Sort'` / `'Group by'` | Copy. |

All value props work uncontrolled (omit for internal state) or controlled.

## Customization

- Omit `onSaveView` to hide the "Save view" pill entirely (read-only view switcher).
- `sortOptions`/`groupOptions` accept any field list — pass your table's real columns.

## TypeScript

```tsx
import type { EntgraOrganizeBarProps, EntgraSortDirection } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraFacetedSidebar`](../EntgraFacetedSidebar/README.md) — narrows the same dataset
- [`EntgraTableFilterBar`](../EntgraTableFilterBar/README.md) — search/filter/export toolbar
