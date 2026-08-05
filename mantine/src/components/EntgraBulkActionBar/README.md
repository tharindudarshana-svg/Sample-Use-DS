# EntgraBulkActionBar

When table rows are selected, a contextual toolbar replaces the table header
with actions scoped to the selection.

## Import

```tsx
import { EntgraBulkActionBar } from '@entgra-ui/mantine';
```

## Description

Drop this where a table's header row normally sits. With `selectedCount={0}`
it renders the plain idle header (title + hint); as soon as rows are ticked
it swaps to the toolbar — a selected count, a clear-selection affordance, and
the action buttons for that selection.

## Basic example

```tsx
<EntgraBulkActionBar
  selectedCount={selectedIds.length}
  onClear={() => setSelectedIds([])}
  title="Accounts"
  actions={[
    { label: 'Export', icon: IconDownload, onClick: exportSelected },
    { label: 'Assign', onClick: assignSelected },
    { label: 'Delete', tone: 'danger', onClick: deleteSelected },
  ]}
/>
<table>…</table>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectedCount` | `number` | — | **Required.** `0` shows the idle header instead of the toolbar. |
| `actions` | `EntgraBulkAction[]` | `[]` | `{ label, icon?, onClick?, tone?, disabled? }` — rendered right-aligned. |
| `onClear` | `() => void` | — | Renders a small round clear button next to the count when set. |
| `title` | `ReactNode` | `'Records'` | Idle-state heading. |
| `emptyHint` | `ReactNode` | `'Select rows for bulk actions'` | Idle-state hint text. |

## Customization

- Use `tone: 'danger'` on an action for the one destructive option (Delete) —
  it gets a danger border/text instead of the default neutral chrome.
- Pair with `EntgraCheckbox`'s `indeterminate` prop for the table's
  select-all checkbox.

## TypeScript

```tsx
import type { EntgraBulkActionBarProps, EntgraBulkAction } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraSelectionControls`](../EntgraSelectionControls/README.md) — `EntgraCheckbox` for the row/select-all checkboxes
- [`EntgraConfirmDialog`](../EntgraConfirmDialog/README.md) — pair with a destructive bulk action like Delete
