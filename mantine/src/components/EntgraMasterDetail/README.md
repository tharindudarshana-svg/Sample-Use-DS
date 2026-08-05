# EntgraMasterDetail

List on the left, selected record on the right — the backbone of records-heavy screens.

## Import

```tsx
import { EntgraMasterDetail } from '@entgra-ui/mantine';
```

## Description

Selecting a row keeps list context visible while the right pane swaps to
that record's detail. Below `720px` the layout collapses to a single pane —
the list, or the detail with a back button — instead of squeezing both
columns onto a narrow screen.

## Basic example

```tsx
const [selectedId, setSelectedId] = useState(complaints[0].id);

<EntgraMasterDetail
  items={complaints}
  selectedId={selectedId}
  onSelect={setSelectedId}
  searchable
  getItemSearchText={(c) => c.title}
  renderListItem={(c, { selected }) => (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontWeight: 600 }}>{c.title}</span>
        <EntgraBadge tone={c.status === 'open' ? 'warning' : 'success'}>{c.status}</EntgraBadge>
      </div>
      <div style={{ fontSize: 12, color: 'var(--entgra-ash-400)' }}>{c.meta}</div>
    </div>
  )}
  renderDetail={(complaint) =>
    complaint ? (
      <div>
        <h3>{complaint.title}</h3>
        <p>{complaint.body}</p>
      </div>
    ) : null
  }
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `T[]` | — | **Required.** Rows for the master list. |
| `renderListItem` | `(item, { selected }) => ReactNode` | — | **Required.** Renders one row's content. |
| `selectedId` | `string \| number \| null` | — | Currently-selected row id. |
| `onSelect` | `(id, item) => void` | — | Fires when a row is clicked/activated. |
| `getId` | `(item) => string \| number` | `item => item.id` | Row id extractor. |
| `renderDetail` | `(selectedItem) => ReactNode` | — | Right-pane content, computed from selection. |
| `children` | `ReactNode` | — | Static right-pane content, used if `renderDetail` isn't given. |
| `emptyDetailLabel` | `ReactNode` | `'Select a record…'` | Shown when nothing is selected and no detail content is supplied. |
| `searchable` | `boolean` | `false` | Shows a search input above the list. |
| `searchPlaceholder` | `string` | `'Search'` | Search input placeholder. |
| `searchValue` / `onSearchChange` | `string` / `(value) => void` | — | Controlled search; internal state otherwise. |
| `getItemSearchText` | `(item) => string` | — | When given, the list filters itself client-side by this text. |
| `backLabel` | `string` | `'Back'` | Label for the narrow-viewport back button. |
| `listWidth` | `number` | `280` | Master pane width (px) on wide viewports. |

## Customization

- Omit `getItemSearchText` and drive filtering yourself via `onSearchChange`
  + a pre-filtered `items` array for server-side search.
- `renderDetail` beats `children` — prefer it when the detail pane depends
  on the selected item.

## TypeScript

```tsx
import type { EntgraMasterDetailProps } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraSplitView`](../EntgraSplitView/README.md) — resizable two-pane layout without the list/record semantics
- [`EntgraDetailView`](../EntgraDetailView/README.md) — good fit for the right pane's read-only summary
