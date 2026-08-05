# EntgraTableFilterBar

The unified advanced filter bar that mounts on top of any table or chart:
search, sort, filter (ALL/ANY condition builder), saved views, and export —
plus applied-condition and saved-filter chip rows.

## Import

```tsx
import { EntgraTableFilterBar } from '@entgra-ui/mantine';
```

## Description

Promote a screen to this once users need more than a couple of inline
filters. It wraps `EntgraAdvancedFilterBuilder` for the condition panel and
renders `children` (your table or chart) directly beneath itself, so the
whole thing reads as one card.

## Basic example

```tsx
<EntgraTableFilterBar
  title="Bill failures"
  searchPlaceholder="Search account, RO…"
  onSearchSubmit={runSearch}
  sortOptions={[
    { value: 'latest', label: 'Latest first' },
    { value: 'amount_desc', label: 'Amount high–low' },
  ]}
  sortValue={sort}
  onSortChange={setSort}
  fieldOptions={[
    { value: 'Account No', label: 'Account No' },
    { value: 'Bill status', label: 'Bill status' },
  ]}
  operatorOptions={[
    { value: 'is', label: 'is' },
    { value: 'contains', label: 'contains' },
  ]}
  defaultConditions={[]}
  onApplyFilters={({ match, conditions }) => runQuery(match, conditions)}
  savedViews={savedViews}
  onApplyView={applyView}
  onDeleteView={deleteView}
  onSaveView={saveView}
  exportColumns={['Account No', 'Revenue Officer', 'Meter type', 'Bill status', 'Reason']}
  rowCount={rows.length}
  onExport={({ format, columns }) => exportRows(format, columns)}
>
  <EntgraAppTable columns={columns} rows={rows} />
</EntgraTableFilterBar>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | **Required.** Toolbar title, left side. |
| `activeCount` | `number` | conditions length | Overrides the auto-computed "N active" badge. |
| `searchValue` / `onSearchChange` / `onSearchSubmit` | `string`, `(v) => void`, `(v) => void` | — | Search pill. `onSearchSubmit` fires on the Search button or Enter. |
| `sortOptions` / `sortValue` / `onSortChange` | `EntgraSortOption[]`, `string`, `(v) => void` | — | Single-select sort dropdown. |
| `fieldOptions` / `operatorOptions` | `EntgraOption[]` | — | **Required.** Passed through to the embedded `EntgraAdvancedFilterBuilder`. |
| `conditions` / `defaultConditions` / `onConditionsChange` | see `EntgraAdvancedFilterBuilder` | — | Condition rows. |
| `match` / `defaultMatch` / `onMatchChange` | `'all' \| 'any'` | `'all'` | ALL/ANY logic. |
| `onApplyFilters` / `onClearFilters` | — | — | Filter panel Apply/Clear. |
| `savedViews` / `onApplyView` / `onDeleteView` / `onSaveView` | `EntgraSavedView[]`, callbacks | `[]` | Views dropdown. |
| `savedChips` / `onRemoveSavedChip` | `EntgraSavedChip[]`, `(id) => void` | `[]` | Quick-access saved-filter chip row above the filter panel. |
| `exportColumns` / `rowCount` / `onExport` | `string[]`, `number`, `({format, columns}) => void` | `[]` | Export dropdown with column picker. |
| `children` | `ReactNode` | — | Your table/chart, rendered below the bar. |

## Customization

- The **Filter** button has three visual states: solid dark when the panel
  is open, white with a dark outline + dot when filters are active but the
  panel is collapsed, plain gray border when inactive.
- Applied-condition chips (bottom row) appear whenever there are active
  conditions, independent of whether the filter panel itself is open.
- "Save filter" inside the filter panel opens the Views dropdown so the
  user names and saves the current condition set in one flow.

## TypeScript

```tsx
import type {
  EntgraTableFilterBarProps,
  EntgraSortOption,
  EntgraSavedView,
  EntgraSavedChip,
  EntgraFilterCondition,
  EntgraFilterMatch,
} from '@entgra-ui/mantine';
```

## Related components

- [`EntgraAdvancedFilterBuilder`](../EntgraAdvancedFilterBuilder/README.md) — the condition panel this embeds
- [`EntgraAppTable`](../EntgraAppTable/README.md) — typically passed as `children`
- [`EntgraAdvanceSearch`](../EntgraAdvanceSearch/README.md) — a separate, search-first surface
