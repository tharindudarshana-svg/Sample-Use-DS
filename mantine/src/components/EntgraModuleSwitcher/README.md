# EntgraModuleSwitcher

The app launcher grid opened from the header of a multi-product suite.

## Import

```tsx
import { EntgraModuleSwitcher } from '@entgra-ui/mantine';
```

## Description

A grid of module tiles, each a route into a separate app, with an icon and
an optional per-module accent color. Renders inside a `Popover` triggered by
a grid-icon button by default; pass `disablePopover` to embed the panel
inline (e.g. inside a header you already control the dropdown for).

## Basic example

```tsx
import { EntgraModuleSwitcher } from '@entgra-ui/mantine';
import { IconReceipt2, IconUsers, IconBoxSeam } from '@tabler/icons-react';

<EntgraModuleSwitcher
  activeModuleId="billing"
  modules={[
    { id: 'billing', label: 'Billing', icon: IconReceipt2, accentColor: '#2b303b' },
    { id: 'hr', label: 'HR', icon: IconUsers },
    { id: 'inventory', label: 'Inventory', icon: IconBoxSeam },
  ]}
  onModuleClick={(mod) => navigate(`/${mod.id}`)}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modules` | `EntgraModuleSwitcherModule[]` | — | **Required.** `{ id, label, icon, accentColor?, href?, onClick? }`. |
| `activeModuleId` | `string` | — | Highlights the current module's tile. |
| `onModuleClick` | `(module) => void` | — | Fires on tile click (after the module's own `onClick`), and closes the popover. |
| `title` | `string` | `'Switch module'` | Panel header text. |
| `manageLabel` | `string` | `'Manage apps'` | Header link text. |
| `onManageClick` | `() => void` | — | Fires when the header link is clicked. |
| `disablePopover` | `boolean` | `false` | Renders the panel inline with no `Popover` wrapper. |
| `trigger` | `ReactNode` | — | Custom trigger element. Defaults to a grid-icon `EntgraIconButton`. |
| `triggerLabel` | `string` | `'Switch module'` | `aria-label` for the default trigger. |
| `opened` / `defaultOpened` | `boolean` | `false` | Controlled/uncontrolled popover open state. |
| `onOpenChange` | `(opened: boolean) => void` | — | Fires when the popover opens or closes. |

## Customization

- Give a module its own `accentColor` to tint its icon tile and its active
  highlight independently of the theme accent.
- Use `disablePopover` when the switcher is already mounted inside your own
  `EntgraMegaMenu`-style header dropdown.

## TypeScript

```tsx
import type { EntgraModuleSwitcherProps, EntgraModuleSwitcherModule } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraMegaMenu`](../EntgraMegaMenu/README.md) — wide labelled-column dropdown for deep in-app navigation
