# EntgraSidebar

The primary navigation rail shared by every product: brand lockup, single
links, collapsible groups with nested children, one accent-tinted active
state, count badges, a collapse toggle, and a fully responsive mobile drawer.

## Import

```tsx
import { EntgraSidebar } from '@entgra-ui/mantine';
```

## Description

Brand lockup at the top, then a flat list of `items` — each either a direct
link or (if it has `children`) a collapsible group. The active link gets a
soft accent fill, accent label color, and a 3px leading accent bar; only one
item is active at a time. A pinned control at the bottom collapses the rail
to a ~76px icon-only strip — collapsed icons show their label in a
`Tooltip` on hover, and clicking a collapsed group re-expands the rail and
opens that group.

Below `breakpoint` (default `900`px, tracked live via `useMediaQuery`) the
rail switches to a slide-in drawer: a compact hamburger + brand top bar
replaces the inline rail, and tapping the hamburger slides the full rail in
over a dismissible backdrop. Tapping the backdrop, or any link, closes it.

## Basic example

```tsx
<EntgraSidebar
  brandName="Voltra"
  brandTagline="Utility Suite"
  defaultActiveId="dashboard"
  items={[
    { id: 'dashboard', label: 'Dashboard', icon: IconLayoutDashboard },
    {
      id: 'bill',
      label: 'Bill',
      icon: IconLayoutGrid,
      children: [
        { id: 'obs-docket', label: 'Observation Docket', icon: IconEdit },
        { id: 'bill-search', label: 'Bill Search', icon: IconList },
      ],
    },
    { id: 'sms', label: 'SMS History', icon: IconMessage },
    {
      id: 'disconnection',
      label: 'Disconnection',
      icon: IconPlugConnectedX,
      children: [{ id: 'notices', label: 'Notices', icon: IconFileAlert, badge: 2 }],
    },
  ]}
  onNavigate={(item) => router.push(`/${item.id}`)}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `ReactNode` | — | Full custom brand lockup override. |
| `brandInitial` | `string` | `'E'` | Letter in the default logo tile. |
| `brandName` | `string` | — | **Required.** |
| `brandTagline` | `string` | — | Small line under the brand name. |
| `items` | `EntgraSidebarItem[]` | — | **Required.** Flat list; items with `children` render as collapsible groups. |
| `activeId` / `defaultActiveId` / `onActiveChange` | `string` / `string` / `fn` | — | Controlled/uncontrolled active link id. |
| `expandedIds` / `defaultExpandedIds` / `onExpandedChange` | `string[]` / `string[]` / `fn` | `[]` | Controlled/uncontrolled set of expanded group ids. |
| `collapsed` / `defaultCollapsed` / `onCollapsedChange` | `boolean` | `false` | Controlled/uncontrolled icon-rail state. |
| `collapsible` | `boolean` | `true` | Shows/hides the pinned collapse toggle. |
| `collapseLabel` | `string` | `'Collapse'` | Label on the collapse toggle. |
| `breakpoint` | `number` | `900` | Viewport width (px) below which the rail becomes a drawer. |
| `mobileOpen` / `defaultMobileOpen` / `onMobileOpenChange` | `boolean` | `false` | Controlled/uncontrolled mobile drawer open state. |
| `onNavigate` | `(item) => void` | — | Fires for both top-level and nested child clicks, after the item's own `onClick`. |
| `className` / `style` | — | — | Applied to the outer wrapper. |

## Customization

- `EntgraSidebarItem.badge` accepts any `ReactNode` (usually a number); it collapses to a small unread dot on the icon rail.
- Nesting is one level deep — `children` items don't themselves accept `children`.
- Drive `activeId` from your router so the active item always matches the current route.

## TypeScript

```tsx
import type { EntgraSidebarProps, EntgraSidebarItem, EntgraSidebarChildItem } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraAppHeader`](../EntgraAppHeader/README.md) — the header this rail pairs with.
- [`EntgraBreadCrumb`](../EntgraBreadCrumb/README.md) — for the account-switcher-adjacent breadcrumb pattern shown alongside the rail.
