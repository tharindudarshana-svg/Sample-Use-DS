# EntgraDatamodeSelector

The Live/Daily/Monthly/Yearly/Range mode toggle every dashboard header needs.

## Import

```tsx
import { EntgraDatamodeSelector } from '@entgra-ui/mantine';
```

## Description

Switches a dashboard between a live feed and historical rollups, then
narrows to an exact range. Live pulses (reusing the shared `entgra-pulse`
keyframe) to signal streaming data; the other modes are static snapshots.
Selecting "Range" reveals two native `<input type="date">` fields.

## Basic example

```tsx
<EntgraDatamodeSelector value={mode} onChange={setMode} startDate={start} endDate={end} onStartDateChange={setStart} onEndDateChange={setEnd} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `onChange` | `EntgraDatamodeValue`, `(v) => void` | uncontrolled | Active mode. |
| `modes` | `EntgraDatamode[]` | Live/Daily/Monthly/Yearly/Range | Mode list; reorder or trim as needed. |
| `caption` | `string` | — | Overrides the per-mode default caption on the right. |
| `captions` | `Partial<Record<EntgraDatamodeValue, string>>` | built-in copy | Per-mode caption overrides. |
| `startDate` / `endDate` / `onStartDateChange` / `onEndDateChange` | `string`, `(v) => void` | uncontrolled | Range mode's two date inputs. |

## Customization

- Trim `modes` to only the granularities your dataset actually supports (e.g. drop `yearly` for a 90-day retention window).
- The live dot only renders next to a mode whose `value === 'live'` — a custom `modes` list without that value never pulses.

## TypeScript

```tsx
import type { EntgraDatamodeSelectorProps, EntgraDatamodeValue, EntgraDatamode } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraLiveIndicator`](../EntgraLiveIndicator/README.md) — the standalone pulsing dot, for a single tile
- [`EntgraPeriodComparison`](../EntgraPeriodComparison/README.md) — pairs well below this toolbar
