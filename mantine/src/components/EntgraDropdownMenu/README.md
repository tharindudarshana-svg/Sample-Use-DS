# EntgraDropdownMenu

Action menu for row-level and page-level actions, built on Mantine's `Menu`.

## Import

```tsx
import { EntgraDropdownMenu } from '@entgra-ui/mantine';
```

## Description

A single popover menu component for every "..." / "Actions" affordance in
the product — page toolbars, table row actions, card overflow menus. Give it
`items` and an `onSelect` handler; swap in a custom `trigger` (e.g. an
`EntgraIconButton`) for compact row actions.

## Basic example

```tsx
<EntgraDropdownMenu
  triggerLabel="Actions"
  items={[
    { value: 'view', label: 'View details' },
    { value: 'download', label: 'Download PDF' },
    { value: 'share', label: 'Share' },
    { divider: true },
    { value: 'delete', label: 'Delete', danger: true },
  ]}
  onSelect={(value) => handleAction(value)}
/>

// Row actions with a custom icon-only trigger
<EntgraDropdownMenu
  trigger={<EntgraIconButton icon={IconDots} aria-label="Row actions" variant="ghost" />}
  items={rowItems}
  onSelect={handleRowAction}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EntgraMenuEntry[]` | — | **Required.** Menu items; use `{ divider: true }` between groups. |
| `onSelect` | `(value: string) => void` | — | Fires when an item is clicked. |
| `trigger` | `ReactNode` | default button | Custom trigger element (e.g. `EntgraIconButton`). |
| `triggerLabel` | `ReactNode` | `'Actions'` | Label for the default trigger button; ignored when `trigger` is set. |
| `icon` | `EntgraIconType` | — | Leading icon for the default trigger button. |
| `position` | `'bottom-start' \| 'bottom-end' \| 'bottom' \| 'top-start' \| 'top-end' \| 'top'` | `'bottom-start'` | Dropdown placement. |
| `opened` / `onOpenChange` | `boolean`, `(opened) => void` | — | Controlled open state (uncontrolled by default). |
| `width` | `number` | `210` | Dropdown panel width in px. |

## EntgraMenuItem

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` | Passed to `onSelect`. |
| `label` | `ReactNode` | Item content. |
| `icon` | `EntgraIconType` | Optional leading icon. |
| `danger` | `boolean` | Renders in danger red (e.g. "Delete"). |
| `disabled` | `boolean` | Disables the item. |

## Customization

- Reach for `danger` on exactly one destructive item per menu (e.g.
  "Delete") — don't apply it to items that merely navigate away.
- The default trigger is a bordered white button; pass `trigger` to embed the
  menu on any element (a row's icon button, an avatar, a card header).

## TypeScript

```tsx
import type { EntgraDropdownMenuProps, EntgraMenuItem, EntgraMenuEntry, EntgraDropdownMenuPosition } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraTooltip`](../EntgraTooltip/README.md) — for icon-only controls that don't open a menu
- [`EntgraButton`](../EntgraButton/README.md) — `EntgraIconButton` is a common custom `trigger`
