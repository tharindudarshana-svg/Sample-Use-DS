# EntgraToast

Transient confirmations that stack bottom-right and auto-dismiss, triggered
imperatively from anywhere in the app.

## Import

```tsx
import { EntgraToastProvider, useEntgraToast, EntgraToast } from '@entgra-ui/mantine';
```

## Description

Mount `EntgraToastProvider` once near the root of your app (inside
`EntgraThemeProvider`). Anywhere beneath it, call `useEntgraToast().addToast(tone, message)`
to push a toast — it stacks bottom-right, plays a tone-matched sound cue via
`playEntgraSound`, and auto-dismisses after `duration` ms (or on manual
close). Use `EntgraAlert` instead for messages that should stay visible in
context.

## Basic example

```tsx
// once, near the root
<EntgraThemeProvider>
  <EntgraToastProvider>
    <App />
  </EntgraToastProvider>
</EntgraThemeProvider>

// anywhere under the provider
function BillActions() {
  const { addToast } = useEntgraToast();
  return (
    <EntgraButton onClick={() => addToast('success', 'Payment of LKR 4,876.30 received')}>
      Pay now
    </EntgraButton>
  );
}
```

## EntgraToastProvider props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | **Required.** |
| `duration` | `number` | `3400` | ms before a toast auto-dismisses. |
| `maxToasts` | `number` | `4` | Caps how many toasts stack at once; oldest drops first past this. |

## useEntgraToast()

Returns `{ addToast }`.

| Signature | Description |
| --- | --- |
| `addToast(tone: 'success' \| 'error' \| 'info' \| 'warning', message: ReactNode)` | Pushes a toast. Must be called under `EntgraToastProvider` — throws otherwise. |

## EntgraToast props

The presentational single-toast pill, exported for standalone previews.
Normally rendered for you by the provider.

| Prop | Type | Description |
| --- | --- | --- |
| `tone` | `'success' \| 'error' \| 'info' \| 'warning'` | Dot color. |
| `message` | `ReactNode` | Toast content. |
| `onClose` | `() => void` | Shows a close button when provided. |

## Customization

- Sound cues are tone-matched: `success` → the success chime, `error` → the
  error tone, `info`/`warning` → the notify cue.
- Toasts stack in insertion order; when `maxToasts` is exceeded the oldest
  toast is dropped, not the newest.

## TypeScript

```tsx
import type { EntgraToastProviderProps, EntgraToastProps, EntgraToastContextValue, EntgraToastTone, EntgraToastRecord } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraAlert`](../EntgraAlert/README.md) — persistent, in-context messages instead of transient confirmations
