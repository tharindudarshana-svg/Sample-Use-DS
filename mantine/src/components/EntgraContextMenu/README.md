# EntgraContextMenu

Right-click actions menu on rows and canvas items.

## Import

```tsx
import { EntgraContextMenu } from '@entgra-ui/mantine';
```

## Description

Wraps any content (`<EntgraContextMenu items={...}><YourRow /></EntgraContextMenu>`),
listens for `onContextMenu`, and opens a Mantine `Menu` positioned at the
cursor. Items support icons, keyboard-shortcut hints, and a `destructive`
flag that visually sets an action apart (typically the last item, after a
divider).

## Basic example

```tsx
import { EntgraContextMenu } from '@entgra-ui/mantine';
import { IconEye, IconCopy, IconShare, IconTrash } from '@tabler/icons-react';

<EntgraContextMenu
  items={[
    { id: 'open', label: 'Open', icon: IconEye, shortcut: '↵', onSelect: openRow },
    { id: 'dup', label: 'Duplicate', icon: IconCopy, shortcut: '⌘D', onSelect: duplicateRow },
    { id: 'share', label: 'Share', icon: IconShare, onSelect: shareRow },
    { type: 'divider' },
    { id: 'delete', label: 'Delete', icon: IconTrash, shortcut: '⌫', destructive: true, onSelect: deleteRow },
  ]}
>
  <TableRow record={record} />
</EntgraContextMenu>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | **Required.** The wrapped surface (row, canvas item, card…). |
| `items` | `EntgraContextMenuEntry[]` | — | **Required.** Actions or `{ type: 'divider' }` separators. |
| `openOn` | `Array<'contextMenu' \| 'click'>` | `['contextMenu']` | Which interactions open the menu. Add `'click'` for touch/keyboard access — only if the wrapped content doesn't need its own click handler. |
| `opened` | `boolean` | — | Force-controls visibility (e.g. to close from a parent). |
| `onOpenChange` | `(opened: boolean) => void` | — | Fires whenever the menu opens or closes. |

## Customization

- `EntgraContextMenuAction` is `{ id, label, icon?, shortcut?, onSelect?, disabled?, destructive? }`.
- The destructive item renders in `--entgra-danger`; pair it with a divider
  above it, as in the source design, to set it apart from regular actions.

## TypeScript

```tsx
import type { EntgraContextMenuProps, EntgraContextMenuAction, EntgraContextMenuEntry } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraCommandPalette`](../EntgraCommandPalette/README.md) — global action search, complementary to per-row context menus
