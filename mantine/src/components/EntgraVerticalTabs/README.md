# EntgraVerticalTabs

Side-mounted tabs for settings and record sub-views.

## Import

```tsx
import { EntgraVerticalTabs } from '@entgra-ui/mantine';
```

## Description

For settings pages and record sub-views where labels are long or numerous
enough that a horizontal `Tabs` row would wrap awkwardly. Built on Mantine's
`Tabs` with `orientation="vertical"`, so keyboard nav and focus handling
come for free. Click a tab in the left rail to switch its panel.

## Basic example

```tsx
import { EntgraVerticalTabs } from '@entgra-ui/mantine';
import { IconUser, IconBell, IconLock } from '@tabler/icons-react';

<EntgraVerticalTabs
  items={[
    { value: 'profile', label: 'Profile', icon: IconUser, title: 'Profile', content: 'Update your name, email, and avatar.' },
    { value: 'notifications', label: 'Notifications', icon: IconBell, title: 'Notifications', content: 'Choose what you get notified about.' },
    { value: 'security', label: 'Security', icon: IconLock, title: 'Security', content: 'Manage passwords and two-factor auth.' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EntgraVerticalTabsItem[]` | — | **Required.** `{ value, label, icon?, disabled?, title?, content? }`. |
| `value` / `defaultValue` | `string` | first item's value | Controlled/uncontrolled active tab. |
| `onChange` | `(value: string) => void` | — | Fires when the active tab changes. |
| `className` / `style` | — | — | Passed to the root. |

## Customization

- Omit `title`/`content` on an item and render your own panel content by
  keying off the controlled `value` instead, if a richer panel body is
  needed than the built-in title + paragraph layout.
- `icon` renders as a `leftSection` next to the label in the rail.

## TypeScript

```tsx
import type { EntgraVerticalTabsProps, EntgraVerticalTabsItem } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraTreeMenu`](../EntgraTreeMenu/README.md) — nested navigation when the sub-view set isn't flat
