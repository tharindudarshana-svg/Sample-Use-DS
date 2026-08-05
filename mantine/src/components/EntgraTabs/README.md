# EntgraTabs

Underline tabs for page-level views, plus `EntgraSegmentedControl` for
filtering a single dataset.

## Import

```tsx
import { EntgraTabs, EntgraSegmentedControl } from '@entgra-ui/mantine';
```

## Description

`EntgraTabs` switches the whole view — the active tab carries an accent
underline and a darker label, the rest stay muted until hovered.
`EntgraSegmentedControl` is the compact pill switcher for filtering one
dataset in place (Daily / Monthly / Yearly) rather than navigating anywhere.
Both are built on Mantine's `Tabs` / `SegmentedControl` restyled to the Ash
look and both work controlled or uncontrolled.

## Basic example

```tsx
<EntgraTabs
  items={[
    { value: 'overview', label: 'Overview', content: <OverviewPanel /> },
    { value: 'activity', label: 'Activity', content: <ActivityPanel /> },
    { value: 'settings', label: 'Settings', content: <SettingsPanel /> },
  ]}
  defaultValue="overview"
/>

<EntgraSegmentedControl
  data={['Daily', 'Monthly', 'Yearly']}
  defaultValue="Monthly"
  onChange={setRange}
/>
```

## EntgraTabs props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EntgraTabItem[]` | — | **Required.** `{ value, label, content?, disabled? }` per tab. |
| `value` | `string` | — | Controlled active tab. |
| `defaultValue` | `string` | `items[0].value` | Uncontrolled initial active tab. |
| `onChange` | `(value: string) => void` | — | Fires on tab switch. |
| `className` / `style` | — | — | passthrough |

## EntgraSegmentedControl props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `Array<{ value, label } \| string>` | — | **Required.** Segment definitions; plain strings are used as both value and label. |
| `value` | `string` | — | Controlled active segment. |
| `defaultValue` | `string` | `data[0]`'s value | Uncontrolled initial active segment. |
| `onChange` | `(value: string) => void` | — | Fires on segment switch. |
| `fullWidth` | `boolean` | `false` | Stretches segments to fill the container width. |
| `className` / `style` | — | — | passthrough |

## Customization

- Omit `content` on a tab item if the tab only needs to emit `onChange` (e.g.
  it drives a query param rather than swapping in-place content).
- Use `EntgraSegmentedControl` inside a card header next to a metric, not as
  page navigation — reach for `EntgraTabs` when the whole view changes.

## TypeScript

```tsx
import type { EntgraTabsProps, EntgraTabItem, EntgraSegmentedControlProps, EntgraSegmentedControlItem } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraCard`](../EntgraCard/README.md) — tabs and segmented controls both commonly live inside a card header
