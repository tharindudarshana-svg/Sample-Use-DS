# EntgraErrorPage

Full-page state for not-found and access-denied screens.

## Import

```tsx
import { EntgraErrorPage } from '@entgra-ui/mantine';
```

## Description

A large muted code, a plain-language explanation, and a clear way back — no
dead ends. One flexible component covers both the 404 pattern (`code`) and
the 403 pattern (`icon` + `tone="danger"`) rather than two hardcoded
components.

## Basic example

```tsx
// 404
<EntgraErrorPage
  code={404}
  title="Page not found"
  description="The record may have been moved or removed. Check the link or head back to your dashboard."
  actionLabel="Back to dashboard"
  onAction={() => nav.push('/')}
/>

// 403
<EntgraErrorPage
  icon={IconLock}
  tone="danger"
  title="Access denied"
  description="You don't have permission to view this page (403). Ask an administrator to grant the required role."
  actionLabel="Request access"
  actionVariant="secondary"
  onAction={openAccessRequest}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string \| number` | — | Large muted code (e.g. `404`). Ignored if `icon` is set. |
| `icon` | `EntgraIconType` | — | Icon badge shown instead of `code` (e.g. `403`). |
| `tone` | `'neutral' \| 'danger' \| 'warning' \| 'info'` | `'neutral'` | Icon badge color — ignored unless `icon` is set. |
| `title` | `ReactNode` | — | **Required.** |
| `description` | `ReactNode` | — | Plain-language explanation. |
| `actionLabel` | `ReactNode` | — | Renders the way-back button when set. |
| `onAction` | `() => void` | — | Fires on the action button. |
| `actionVariant` | `EntgraButtonVariant` | `'primary'` | e.g. `'secondary'` for "Request access". |

## Customization

- Pass either `code` or `icon` — not both are meant to render together, `icon`
  takes priority if both are set.
- `tone="danger"` on the icon badge is the 403/permission-denied pattern;
  leave `tone` at its default `'neutral'` for a softer "coming soon"-style
  page.

## TypeScript

```tsx
import type { EntgraErrorPageProps, EntgraErrorPageTone } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraButton`](../EntgraButton/README.md) — powers the way-back action
