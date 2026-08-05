# EntgraList

Simple and grouped lists for when a full table is overkill.

## Import

```tsx
import { EntgraList } from '@entgra-ui/mantine';
```

## Description

A thin, flexible primitive for settings rows, pickers, and notification
feeds. Pass `items` alone for a plain list, or `sections` (pre-grouped) /
`items` + `groupBy` (auto-grouped, preserving first-seen order) for section
headers that segment long lists. `renderItem` owns each row's content —
`EntgraList` only supplies the card, dividers, and section headers.

## Basic example

```tsx
// Plain (settings rows)
<EntgraList
  items={settings}
  renderItem={(s) => (
    <>
      <span style={{ flex: 1, fontSize: 13.5, fontWeight: 500 }}>{s.label}</span>
      <span style={{ fontSize: 12, color: 'var(--entgra-ash-400)' }}>{s.value}</span>
    </>
  )}
/>

// Grouped (notifications)
<EntgraList
  items={notifications}
  groupBy={(n) => n.day}
  renderItem={(n) => (
    <>
      <IconTile tone={n.tone}><n.icon size={16} /></IconTile>
      <div>
        <div style={{ fontWeight: 500 }}>{n.title}</div>
        <div style={{ fontSize: 12, color: 'var(--entgra-ash-400)' }}>{n.meta}</div>
      </div>
    </>
  )}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `T[]` | `[]` | Flat items. Ignored when `sections` is given. |
| `sections` | `{ id?, header?, items: T[] }[]` | — | Pre-grouped sections. Wins over `items`/`groupBy`. |
| `groupBy` | `(item) => string` | — | Groups `items` by this key when `sections` isn't given. |
| `renderItem` | `(item, index) => ReactNode` | — | **Required.** Row content. |
| `getId` | `(item, index) => string \| number` | `index` | Row key extractor. |
| `onItemClick` | `(item) => void` | — | Makes rows clickable (cursor + hover state). |

## Customization

- `renderItem` is a flex row (`display: flex; align-items: center; gap: 12px`)
  — return fragments/elements that lay out along that axis, same as the
  source's icon-tile + text pattern or label + value pattern.
- For server-grouped data, pass `sections` directly instead of `groupBy` to
  skip the client-side grouping pass.

## TypeScript

```tsx
import type { EntgraListProps, EntgraListSection } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraDetailView`](../EntgraDetailView/README.md) — read-only key–value layout, for record summaries rather than actionable rows
- [`EntgraKanbanBoard`](../EntgraKanbanBoard/README.md) — cards grouped into columns rather than a vertical list
