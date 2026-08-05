# EntgraTreeMenu

Nested, expandable navigation for hierarchical structures.

## Import

```tsx
import { EntgraTreeMenu } from '@entgra-ui/mantine';
```

## Description

For regions, org units, categories, or any tree of destinations. Click a
parent (folder icon) to expand its children; leaf rows (dot marker) select.
The node shape (`EntgraTreeNode`) is recursive, so trees of arbitrary depth
work without any extra configuration.

## Basic example

```tsx
<EntgraTreeMenu
  data={[
    {
      id: 'apac',
      label: 'APAC',
      children: [
        { id: 'lk', label: 'Sri Lanka' },
        {
          id: 'in',
          label: 'India',
          children: [
            { id: 'in-north', label: 'North circle' },
            { id: 'in-south', label: 'South circle' },
          ],
        },
      ],
    },
    { id: 'emea', label: 'EMEA' },
  ]}
  onSelect={(node) => navigate(`/regions/${node.id}`)}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `EntgraTreeNode[]` | — | **Required.** `{ id, label, children?: EntgraTreeNode[] }`, recursive. |
| `expandedIds` / `defaultExpandedIds` | `string[]` | `[]` | Controlled/uncontrolled set of expanded node ids. |
| `onExpandedChange` | `(ids: string[]) => void` | — | Fires whenever a branch is expanded/collapsed. |
| `selectedId` / `defaultSelectedId` | `string` | — | Controlled/uncontrolled selected leaf id. |
| `onSelect` | `(node: EntgraTreeNode) => void` | — | Fires when a leaf (no `children`) is clicked. |

## Customization

- A node is treated as a branch (folder icon + chevron, click to expand)
  whenever its `children` array is non-empty, and as a leaf (dot marker,
  click to select) otherwise — at any depth.
- Drive `expandedIds` externally to implement "expand all" / "collapse all"
  or to restore a previously expanded path.

## TypeScript

```tsx
import type { EntgraTreeMenuProps, EntgraTreeNode } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraVerticalTabs`](../EntgraVerticalTabs/README.md) — flat side navigation for a fixed set of sub-views
