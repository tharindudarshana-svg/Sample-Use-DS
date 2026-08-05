# EntgraCalendar

Month grid for scheduled work — meter reads, disconnection runs, maintenance.

## Import

```tsx
import { EntgraCalendar } from '@entgra-ui/mantine';
```

## Description

Today is ringed with an accent outline; days carrying events show either an
accent dot or a labeled chip (`eventDisplay`). Clicking a day selects it and
hands back that day's events via `onSelectDay` — pair with a small "events
today" panel next to the calendar.

## Basic example

```tsx
<EntgraCalendar
  events={{
    '2026-05-14': [{ id: 'e1', label: 'Meter read — Kotikawatta' }],
    '2026-05-27': [{ id: 'e2', label: 'Disconnection run' }, { id: 'e3', label: 'Maintenance' }],
  }}
  onSelectDay={(date, dayEvents) => setSelected({ date, dayEvents })}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `month` / `onMonthChange` | `Date` / `(month) => void` | current month | Controlled displayed month. |
| `events` | `Record<string, EntgraCalendarEvent[]>` | `{}` | Events keyed by ISO date (`YYYY-MM-DD`). |
| `selectedDate` / `onSelectDay` | `string \| null` / `(date, dayEvents) => void` | — | Controlled selection; internal state otherwise. |
| `eventDisplay` | `'dot' \| 'chip'` | `'chip'` | Plain accent dot vs. a labeled pill (first event's label, or "N events"). |
| `todayLabel` | `string` | `'Today'` | Copy for the "jump to current month" button. |

## Customization

- Weeks start on Monday to match the source; there's no `weekStartsOn` prop
  — fork the grid math in `index.tsx` if a consumer needs Sunday-first.
- `eventDisplay="dot"` reads better in dense grids; `"chip"` surfaces the
  first event's title for a quicker glance.

## TypeScript

```tsx
import type { EntgraCalendarProps, EntgraCalendarEvent } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraTimeline`](../EntgraTimeline/README.md) — chronological feed rather than a month grid, for the same kind of scheduled/audit data
