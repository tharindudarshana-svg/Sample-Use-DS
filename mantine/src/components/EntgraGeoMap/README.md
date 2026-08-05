# EntgraGeoMap

Marker legend + selected-location card shell, ready to wire to a real map
provider.

## Import

```tsx
import { EntgraGeoMap } from '@entgra-ui/mantine';
```

## Description

A map panel for location-bound data — outages, plants, field crews. This
component owns the surrounding chrome: an optional layer toggle, positioned
markers with a color-keyed legend, and a selected-location summary card. It
does **not** ship a mapping library — drop your real provider (Leaflet,
Mapbox, Google Maps) in via `renderMap`; without it, a placeholder grid
canvas renders instead so the shell still previews correctly.

## Basic example

```tsx
<EntgraGeoMap
  title="Grid assets — Western Province"
  layers={['Substations', 'Outages', 'Crews']}
  defaultActiveLayer="Substations"
  markers={[
    { id: 'sub-1', label: 'Kotikawatta substation', x: 66, y: 58, tone: 'danger', meta: 'Feeder 04 · 33kV', detail: 'Load: 86% · Last inspected 12 Feb' },
    { id: 'sub-2', label: 'Kelaniya substation', x: 28, y: 38 },
    { id: 'sub-3', label: 'Kaduwela substation', x: 52, y: 24 },
  ]}
  selectedMarkerId={selectedId}
  onSelectMarker={setSelectedId}
  // renderMap={() => <MapboxMap ... />}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Panel header title. |
| `layers` | `string[]` | — | Layer toggle segments; omit to hide the toggle. |
| `activeLayer` / `defaultActiveLayer` / `onLayerChange` | `string`, `string`, `(layer) => void` | — | Controlled/uncontrolled layer selection. |
| `markers` | `EntgraGeoMarker[]` | — | **Required.** `{ id, label, x, y, tone?, meta?, detail? }[]`, `x`/`y` as 0-100 percentages. |
| `selectedMarkerId` / `onSelectMarker` | `string`, `(id) => void` | — | Controlled/uncontrolled marker selection; opens the summary card. |
| `legend` | `EntgraGeoLegendItem[]` | derived from marker tones | Legend rows under the map. |
| `height` | `number` | `340` | Map canvas height in px. |
| `renderMap` | `() => ReactNode` | — | Renders your real map provider under the marker/legend/card chrome. |
| `className` / `style` | — | — | passthrough |

## EntgraGeoMarker

| Prop | Type | Description |
| --- | --- | --- |
| `id` | `string` | Marker identity. |
| `label` | `ReactNode` | Selected-card title. |
| `x` / `y` | `number` | Position as a 0-100 percentage of the canvas. |
| `tone` | `'accent'\|'success'\|'danger'\|'warning'\|'neutral'` | Marker + legend dot color. `@default 'accent'` |
| `meta` | `ReactNode` | Small line under the title (e.g. "Feeder 04 · 33kV"). |
| `detail` | `ReactNode` | Extra detail line (e.g. "Load: 86% · Last inspected 12 Feb"). |

## Customization

- Without `renderMap`, the placeholder grid canvas still supports marker
  click-to-select — useful for previewing layouts before the real map
  integration lands.
- `legend` auto-derives from the distinct `tone`s present in `markers`
  (`accent` → "Online", `danger` → "Fault", etc.) — pass it explicitly to
  override the labels.

## TypeScript

```tsx
import type { EntgraGeoMapProps, EntgraGeoMarker, EntgraGeoLegendItem, EntgraGeoMarkerTone } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraCard`](../EntgraCard/README.md) — the general surface this borrows its chrome from
- [`EntgraTooltip`](../EntgraTooltip/README.md) — pairs well with markers for a lighter-weight hover preview
