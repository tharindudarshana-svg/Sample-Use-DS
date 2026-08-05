# EntgraAdvanceSearch

Global search surface — search input, scope pills, a live result list, recent
searches, and a collapsible advanced field/operator/value row.

## Import

```tsx
import { EntgraAdvanceSearch } from '@entgra-ui/mantine';
```

## Description

Distinct from [`EntgraAdvancedFilterBuilder`](../EntgraAdvancedFilterBuilder/README.md):
this is search-first (type and see ranked results across record types),
the builder is filter-first (structured AND/OR conditions on a known
dataset). Pressing Enter plays a search sound cue and should open the first
result (wire `onEnter`).

## Basic example

```tsx
<EntgraAdvanceSearch
  query={query}
  onQueryChange={setQuery}
  onEnter={() => openResult(results[0])}
  scopes={[
    { value: 'all', label: 'All' },
    { value: 'accounts', label: 'Accounts' },
    { value: 'invoices', label: 'Invoices' },
  ]}
  activeScope={scope}
  onScopeChange={setScope}
  results={results}
  recentSearches={[{ label: '0507670108', onClick: () => setQuery('0507670108') }]}
  advancedFieldOptions={[{ value: 'Bill status', label: 'Bill status' }]}
  advancedOperatorOptions={[{ value: 'is', label: 'is' }]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `query` / `onQueryChange` | `string`, `(v) => void` | — | Search box value. |
| `placeholder` | `string` | "Search accounts, invoices…" | — |
| `onEnter` | `() => void` | — | Fires on Enter (open the first result). |
| `scopes` | `EntgraOption[]` | — | **Required.** Scope pills (All/Accounts/Invoices/…). |
| `activeScope` / `onScopeChange` | `string`, `(v) => void` | — | Selected scope. |
| `results` | `EntgraAdvanceSearchResult[]` | — | **Required.** Live result list. |
| `resultsLabel` | `ReactNode` | `'Results'` | Small caption above the result list. |
| `recentSearches` | `{ label, onClick? }[]` | `[]` | Rendered as inline links in the footer. |
| `advancedOpen` / `onAdvancedToggle` | `boolean`, `(open) => void` | — | Controlled advanced-row visibility. |
| `advancedFieldOptions` / `advancedOperatorOptions` | `EntgraOption[]` | `[]` | Populate to show the "Advanced" toggle at all. |
| `onAdvancedApply` | `({ field, operator, value }) => void` | — | Fires as the advanced row changes. |

## TypeScript

```tsx
import type { EntgraAdvanceSearchProps, EntgraAdvanceSearchResult, EntgraAdvanceSearchRecent } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraAdvancedFilterBuilder`](../EntgraAdvancedFilterBuilder/README.md)
- [`EntgraTableFilterBar`](../EntgraTableFilterBar/README.md)
- [`EntgraCommandPalette`](../EntgraCommandPalette/README.md) — ⌘K quick-launch, a different search surface again (actions/navigation, not records)
