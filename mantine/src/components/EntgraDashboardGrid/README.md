# EntgraDashboardGrid

Configurable tiles for a composable dashboard.

## Import

```tsx
import { EntgraDashboardWidget, EntgraDashboardGrid } from '@entgra-ui/mantine';
```

## Description

`EntgraDashboardWidget` is a chrome-only tile — title, drag handle (visual
grab-cursor affordance; hook up real reordering at the app layer), and an
overflow `Menu` — with a `children` content slot for whatever the widget
shows (a KPI number, a mini bar chart, a progress list, `EntgraGaugeChart`,
etc). `EntgraDashboardGrid` arranges any number of widgets in a responsive
`auto-fit` grid and can render a dashed "Add widget" affordance below it.

## Basic example

```tsx
<EntgraDashboardGrid onAddWidget={() => openWidgetPicker()}>
  <EntgraDashboardWidget
    title="Collections"
    menuItems={[
      { label: 'Configure', onClick: configure },
      { label: 'Remove', danger: true, onClick: remove },
    ]}
  >
    <div style={{ fontSize: 26, fontWeight: 600 }}>LKR 8.2M</div>
    <div style={{ fontSize: 12, color: 'var(--entgra-success)', fontWeight: 600 }}>▲ 6.2% vs last month</div>
  </EntgraDashboardWidget>

  <EntgraDashboardWidget title="Open complaints" menuItems={[{ label: 'Configure', onClick: configure }]}>
    <EntgraProgressBar label="High" value={40} tone="warning" />
  </EntgraDashboardWidget>
</EntgraDashboardGrid>
```

## Props

### EntgraDashboardWidget

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | **Required.** |
| `children` | `ReactNode` | — | Widget body. |
| `menuItems` | `EntgraDashboardWidgetMenuItem[]` | `[]` | Overflow menu; hides the trigger when empty. |
| `draggable` | `boolean` | `true` | Shows the grip drag-handle affordance. |

### EntgraDashboardGrid

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | `EntgraDashboardWidget`s. |
| `minColumnWidth` | `number` | `200` | Passed to `minmax()` in the `auto-fit` grid. |
| `gap` | `number` | `20` | Grid gap in px. |
| `onAddWidget` | `() => void` | — | Shows the dashed "Add widget" button when passed. |
| `addWidgetLabel` | `string` | `'Add widget'` | Copy. |

## Customization

- `menuItems[].danger` renders the item in red with a divider above it — use it for "Remove widget".
- Widgets don't ship a fixed height — size their content to match neighbors, or wrap in a fixed-height container.

## TypeScript

```tsx
import type { EntgraDashboardWidgetProps, EntgraDashboardGridProps, EntgraDashboardWidgetMenuItem } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraGaugeChart`](../EntgraGaugeChart/README.md) — a common widget content type
- [`EntgraLeaderboard`](../EntgraLeaderboard/README.md) — another common widget content type
