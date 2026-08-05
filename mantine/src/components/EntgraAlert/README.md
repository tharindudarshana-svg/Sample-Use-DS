# EntgraAlert

Inline banner for persistent, in-context messages.

## Import

```tsx
import { EntgraAlert } from '@entgra-ui/mantine';
```

## Description

Use `EntgraAlert` for a message that should stay visible in context — a due
date, a confirmation, a past-due warning — as opposed to `EntgraToast`'s
transient, self-dismissing confirmations. Four tones (`success` / `warning`
/ `danger` / `info`) each carry a matching icon and soft-tinted background;
pass `dismissible` to add a close button.

## Basic example

```tsx
<EntgraAlert tone="info" title="Meter reading due">
  Submit your reading before 25 Mar to avoid an estimated bill.
</EntgraAlert>

<EntgraAlert tone="success" title="Payment received">
  LKR 4,165.20 was applied to your December bill.
</EntgraAlert>

<EntgraAlert tone="danger" title="Bill overdue" dismissible onDismiss={logDismiss}>
  Your January bill is 12 days past due. Pay now to avoid disconnection.
</EntgraAlert>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'success' \| 'warning' \| 'danger' \| 'info'` | `'info'` | Icon, border, and background color. |
| `title` | `ReactNode` | — | Bold headline. |
| `children` | `ReactNode` | — | Description body under the title. |
| `icon` | `EntgraIconType` | tone default | Overrides the tone's default icon. |
| `dismissible` | `boolean` | `false` | Shows a close button; the alert hides itself once dismissed. |
| `onDismiss` | `() => void` | — | Fires when the close button is clicked. |
| `className` / `style` | — | — | passthrough |

## Customization

- Alerts self-hide on dismiss even without `onDismiss` wired up — use
  `onDismiss` when you also need to persist the dismissal (e.g. per-user).
- For a data-driven list of alerts that a parent removes on dismiss, still
  pass `onDismiss` and let the parent filter its own list; the component's
  internal hide keeps the UI responsive either way.

## TypeScript

```tsx
import type { EntgraAlertProps, EntgraAlertTone } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraToast`](../EntgraToast/README.md) — transient, auto-dismissing confirmations
- [`EntgraBadge`](../EntgraBadge/README.md) — for record-level status instead of a page-level message
