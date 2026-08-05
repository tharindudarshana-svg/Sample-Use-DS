# EntgraFacetedSidebar

A narrow sidebar of expandable facet groups for narrowing a dataset.

## Import

```tsx
import { EntgraFacetedSidebar } from '@entgra-ui/mantine';
```

## Description

Renders one collapsible group per facet (e.g. Status, Tariff), each a list
of checkboxes with a result count. Sits beside a table/list, typically with
[`EntgraOrganizeBar`](../EntgraOrganizeBar/README.md) above the content
column.

## Basic example

```tsx
<EntgraFacetedSidebar
  groups={[
    {
      key: 'status',
      label: 'Status',
      options: [
        { value: 'paid', label: 'Paid', count: 28 },
        { value: 'pending', label: 'Pending', count: 12 },
        { value: 'overdue', label: 'Overdue', count: 8 },
      ],
    },
    {
      key: 'tariff',
      label: 'Tariff',
      options: [
        { value: 'domestic', label: 'Domestic', count: 31 },
        { value: 'commercial', label: 'Commercial', count: 17 },
      ],
    },
  ]}
  selected={selected}
  onSelectedChange={setSelected}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `'Facets'` | Eyebrow heading. |
| `groups` | `EntgraFacetGroup[]` | — | **Required.** One entry per facet group. |
| `selected` / `onSelectedChange` | `EntgraFacetSelection`, `(v) => void` | uncontrolled | Map of group key to selected option values. |
| `defaultExpandedGroups` | `string[]` | all group keys | Which groups start expanded. |
| `width` | `number` | `230` | Sidebar width in px. |

## Customization

- Each group collapses independently — click the group label to toggle.
- On narrow viewports the sidebar drops its fixed width to stack above the content (pair with a flex/grid wrapper that switches to a single column).

## TypeScript

```tsx
import type { EntgraFacetedSidebarProps, EntgraFacetGroup, EntgraFacetSelection } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraOrganizeBar`](../EntgraOrganizeBar/README.md) — saved views, sort, grouping above the same dataset
- [`EntgraTableFilterBar`](../EntgraTableFilterBar/README.md) — search/filter/export toolbar
