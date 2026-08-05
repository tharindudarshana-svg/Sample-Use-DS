# EntgraCommandPalette

Global ⌘K/Ctrl+K quick-launch.

## Import

```tsx
import { EntgraCommandPalette } from '@entgra-ui/mantine';
```

## Description

For power users to jump to any record, page, or action without leaving the
keyboard. Mount it once, anywhere in the tree — it wires the ⌘K/Ctrl+K
global shortcut itself via `useEffect`, no separate provider required.
Search input filters a grouped command list; arrow keys move the selection,
Enter runs the highlighted command, Esc closes.

## Basic example

```tsx
import { EntgraCommandPalette } from '@entgra-ui/mantine';
import { IconFilePlus, IconUsers, IconSettings } from '@tabler/icons-react';

<EntgraCommandPalette
  items={[
    { id: 'new-complaint', label: 'New complaint', group: 'Actions', icon: IconFilePlus, shortcut: '⌘N', onSelect: () => openNewComplaint() },
    { id: 'customers', label: 'Customers', group: 'Navigate', icon: IconUsers, onSelect: () => navigate('/customers') },
    { id: 'settings', label: 'Settings', group: 'Navigate', icon: IconSettings, onSelect: () => navigate('/settings') },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EntgraCommandItem[]` | — | **Required.** `{ id, label, group?, icon?, shortcut?, keywords?, onSelect? }`. |
| `open` | `boolean` | — | Controlled open state. |
| `onOpenChange` | `(open: boolean) => void` | — | Fires when the palette opens or closes. |
| `placeholder` | `string` | `'Search or jump to…'` | Search input placeholder (and default trigger copy). |
| `emptyLabel` | `string` | `'No results'` | Shown when the query matches nothing. |
| `showTrigger` | `boolean` | `true` | Renders the visible "Search or jump to…" button; the ⌘K shortcut works either way. |
| `withSound` | `boolean` | `true` | Plays `playEntgraSound('notify')` each time the palette opens. |
| `disableShortcut` | `boolean` | `false` | Disables the global ⌘K/Ctrl+K listener (e.g. if another instance already owns it). |

## Customization

- `keywords` on an item widen what the search query matches beyond its
  visible `label` (e.g. aliases, IDs).
- Mount exactly one `EntgraCommandPalette` per app shell — with
  `showTrigger={false}` on any extra instance and `disableShortcut` to avoid
  double-binding ⌘K if you need more than one items list.

## TypeScript

```tsx
import type { EntgraCommandPaletteProps, EntgraCommandItem } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraContextMenu`](../EntgraContextMenu/README.md) — per-row/canvas-item actions, complementary to this global search
