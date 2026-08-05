# EntgraKanbanBoard

Pipeline view for work that moves through stages — orders, tickets, work orders.

## Import

```tsx
import { EntgraKanbanBoard } from '@entgra-ui/mantine';
```

## Description

Columns count their own cards; cards carry a priority flag (via
`EntgraPriorityFlag`) and an assignee avatar slot. Drag-and-drop is
deliberately out of scope — each card exposes a small "move" menu that
lists every other column, so `onMoveCard` fires with the card id and the
from/to column ids without a DnD library in the bundle.

## Basic example

```tsx
<EntgraKanbanBoard
  onMoveCard={(cardId, from, to) => moveTicket(cardId, from, to)}
  onCardSelect={(card) => openTicket(card.data)}
  columns={[
    {
      id: 'new',
      title: 'New',
      cards: [
        { id: 't1', title: 'Meter fault #4821', meta: 'Kotikawatta · 0105850811', priority: 'high', assignee: { initials: 'RO' } },
        { id: 't2', title: 'Billing dispute', meta: 'Pita-Kotte · 0105849403', priority: 'medium' },
      ],
    },
    {
      id: 'in-progress',
      title: 'In progress',
      cards: [{ id: 't3', title: 'Disconnection AZ0832', meta: 'Execution 27 May', priority: 'high', progress: 55 }],
    },
    {
      id: 'done',
      title: 'Done',
      cards: [{ id: 't4', title: 'Reconnection #221', done: true }],
    },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `EntgraKanbanColumn[]` | — | **Required.** `{ id, title, cards, dotColor? }`. |
| `onMoveCard` | `(cardId, fromColumnId, toColumnId) => void` | — | Fires when a destination is picked from a card's move menu. Omit to hide the menu. |
| `onCardSelect` | `(card, column) => void` | — | Fires on card click. |
| `renderCard` | `(card, column) => ReactNode` | — | Overrides the default card body entirely. |

`EntgraKanbanCard`: `{ id, title, meta?, priority?, assignee?: { initials, src? }, progress?: 0-100, done?, data? }`.

## Customization

- Column header dots cycle through a default color ramp; set `dotColor` per
  column to match a status meaning (e.g. green for a "Done" column).
- `done` cards get the struck-through title + check glyph + dimmed card
  treatment straight out of the source; they also hide the assignee/move row.

## TypeScript

```tsx
import type { EntgraKanbanBoardProps, EntgraKanbanColumn, EntgraKanbanCard } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraPriorityFlag`](../EntgraPriorityAndRibbons/README.md) — the priority indicator kanban cards reuse
- [`EntgraList`](../EntgraList/README.md) — flat/grouped alternative when stages don't need columns
