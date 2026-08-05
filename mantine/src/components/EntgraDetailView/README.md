# EntgraDetailView

Read-only key–value layout for record summaries.

## Import

```tsx
import { EntgraDetailView } from '@entgra-ui/mantine';
```

## Description

Labels are muted and a consistent size; values sit in a scannable column,
grouped under uppercase section headers. Built for the right pane of an
`EntgraMasterDetail`, a record's "Overview" tab, or any read-only summary
where a form would be overkill.

## Basic example

```tsx
<EntgraDetailView
  sections={[
    {
      title: 'Account',
      rows: [
        { label: 'Account holder', value: 'Nimal Perera' },
        { label: 'Account number', value: '1234567890', mono: true },
        { label: 'Tariff', value: 'Domestic TOU' },
        { label: 'Status', value: <EntgraBadge tone="success">Active</EntgraBadge> },
        { label: 'Connection', value: 'Single phase' },
        { label: 'Since', value: 'Mar 2019' },
      ],
    },
    {
      title: 'Address',
      rows: [
        { label: 'Service address', value: '42 Galle Road, Colombo 03, Western', span: 2 },
        { label: 'CSC', value: 'Kotikawatta' },
      ],
    },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sections` | `EntgraDetailViewSection[]` | — | **Required.** `{ title, rows: { label, value, mono?, span? }[] }`. |

## Customization

- Set `mono: true` on a row for IDs/account numbers/hex codes, per the
  library's numeric-value convention.
- `span` widens a row across multiple grid columns for long values like an
  address.

## TypeScript

```tsx
import type { EntgraDetailViewProps, EntgraDetailViewSection, EntgraDetailViewRow } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraMasterDetail`](../EntgraMasterDetail/README.md) — a common home for this in the right pane
- [`EntgraList`](../EntgraList/README.md) — for actionable rows instead of read-only summaries
