# EntgraLiveIndicator

Signals that tell users how current the data is.

## Import

```tsx
import { EntgraLiveIndicator, EntgraDataFreshness } from '@entgra-ui/mantine';
```

## Description

`EntgraLiveIndicator` is a small pulsing dot + "Live" label for streaming
values — it reuses the shared `entgra-pulse` keyframe from `tokens.css`
rather than redefining it. `EntgraDataFreshness` is a "Last updated Xm ago"
stamp with a manual refresh icon button, for periodic data. Drop either
into a KPI tile, dashboard widget header, or toolbar.

## Basic example

```tsx
<EntgraLiveIndicator />
<EntgraLiveIndicator active={false} label="Offline" />

<EntgraDataFreshness updatedAt={lastFetchedAt} onRefresh={refetch} refreshing={isRefetching} />
<EntgraDataFreshness label="Updated 4 min ago" onRefresh={refetch} />
```

## Props

### EntgraLiveIndicator

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | `'Live'` | Label text. |
| `active` | `boolean` | `true` | `false` renders a static muted dot (e.g. for "Offline"). |

### EntgraDataFreshness

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | computed from `updatedAt` | Preformatted freshness text; takes priority over `updatedAt`. |
| `updatedAt` | `Date \| number` | — | Timestamp to compute "Updated Xm ago" from. |
| `onRefresh` | `() => void` | — | Shows the refresh icon button when passed. |
| `refreshing` | `boolean` | `false` | Spins the refresh icon and disables the button. |
| `refreshLabel` | `string` | `'Refresh'` | Icon button `aria-label`. |
| `showRefreshButton` | `boolean` | `true` | Set `false` to render the stamp only, no button. |

## Customization

- Pass either `updatedAt` (auto-formatted, recomputed on each render) or a fully custom `label` string.
- Combine `EntgraDataFreshness` with `EntgraLiveIndicator` in the same widget header when a screen mixes streaming and periodic tiles.

## TypeScript

```tsx
import type { EntgraLiveIndicatorProps, EntgraDataFreshnessProps } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraDatamodeSelector`](../EntgraDatamodeSelector/README.md) — the toolbar-level live/historical mode toggle
- [`EntgraDashboardGrid`](../EntgraDashboardGrid/README.md) — common home for a live tile
