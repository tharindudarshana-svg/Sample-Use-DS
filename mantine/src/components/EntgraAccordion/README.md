# EntgraAccordion

Progressive disclosure for FAQs and settings groups.

## Import

```tsx
import { EntgraAccordion } from '@entgra-ui/mantine';
```

## Description

A stack of rows; clicking a row's header expands its content and collapses
any other open row, by default. Pass `multiple` to let more than one row
stay open at once. The expand/collapse animates via a `grid-template-rows`
transition, so height doesn't need to be measured in JS.

## Basic example

```tsx
<EntgraAccordion
  defaultOpenIds={['billing']}
  items={[
    { id: 'billing', question: 'When is my bill generated?', content: 'Bills generate on the 1st of every month…' },
    { id: 'meter', question: 'How do I submit a meter reading?', content: 'Use the Meter Readings page…' },
    { id: 'outage', question: 'How do I report an outage?', content: 'Raise a complaint from the dashboard…' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EntgraAccordionItem[]` | — | **Required.** `{ id, question, content }` rows, in order. |
| `multiple` | `boolean` | `false` | Allow more than one row open at a time. |
| `openIds` / `defaultOpenIds` / `onOpenChange` | `string[]` | `[]` | Controlled/uncontrolled set of open row ids. |
| `className` / `style` | — | — | Applied to the root card. |

## Customization

- Leave `multiple` off for FAQ-style single-open behavior; turn it on for settings groups where several sections may stay open.
- Control `openIds` to deep-link into a specific open row.

## TypeScript

```tsx
import type { EntgraAccordionProps, EntgraAccordionItem } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraEmptyState`](../EntgraEmptyState/README.md), [`EntgraSkeleton`](../EntgraSkeleton/README.md) — other feedback/disclosure primitives commonly placed near FAQ or settings pages.
