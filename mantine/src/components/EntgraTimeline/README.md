# EntgraTimeline

Chronological activity feed — audit history, record activity, status changes.

## Import

```tsx
import { EntgraTimeline } from '@entgra-ui/mantine';
```

## Description

A connecting rail ties events together. The newest event (first in the
array, or any with `accent: true`) gets the filled, glowing accent node;
every event after it is a hollow node whose border steps down the ash
neutral ramp (300 → 200 → 100 → 50) the further back it sits.

## Basic example

```tsx
<EntgraTimeline
  events={[
    { id: 1, title: 'Payment received — LKR 4,165.20', meta: 'by Nimal Perera · Today, 10:24' },
    { id: 2, title: 'Bill issued — INV-202601', meta: 'System · 04 Feb, 08:00' },
    { id: 3, title: 'Meter read captured — 1,249 kWh', meta: 'Field Officer / RO · 02 Feb, 14:10' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `events` | `EntgraTimelineEvent[]` | — | **Required.** Newest first — `{ id, title, meta, accent? }`. |

## Customization

- Pass events newest-first; the component doesn't sort them.
- Set `accent: true` on an item other than the first if a later status
  change (not chronological recency) should carry the emphasis.

## TypeScript

```tsx
import type { EntgraTimelineProps, EntgraTimelineEvent } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraCalendar`](../EntgraCalendar/README.md) — month-grid view of the same kind of scheduled/audit data
- [`EntgraDetailView`](../EntgraDetailView/README.md) — pair as a record's summary above its activity timeline
