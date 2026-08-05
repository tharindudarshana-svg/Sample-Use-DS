# EntgraKeyboardAndSound

`useEntgraKeyboardShortcuts`, `EntgraSoundToggle`, and
`EntgraShortcutReference` — the hook and controls behind the Ash "Keyboard &
Sound" pattern.

## Import

```tsx
import { useEntgraKeyboardShortcuts, EntgraSoundToggle, EntgraShortcutReference } from '@entgra-ui/mantine';
```

## Description

- **`useEntgraKeyboardShortcuts(bindings, options?)`** — wires one global `keydown` listener for a map of combo strings to handlers, cleans up on unmount. `'mod'` resolves to Cmd on Mac / Ctrl elsewhere. Combos without `'mod'` (and that aren't `'escape'`) are ignored while a text field has focus, so `/` doesn't hijack normal typing.
- **`EntgraSoundToggle`** — an `EntgraSwitch` wired to `setEntgraSoundEnabled`/`isEntgraSoundEnabled` from `../../utils/sound`, plus click/success/error/notify preview buttons that call `playEntgraSound`.
- **`EntgraShortcutReference`** — a presentational, non-modal list of shortcut chips; reuse it inside your own drawer/panel, or pair it with `EntgraKeyboardShortcutsSheet`.

## Basic example

```tsx
useEntgraKeyboardShortcuts({
  'mod+k': () => setPaletteOpen(true),
  escape: () => closeAnyOverlay(),
  '/': () => searchInputRef.current?.focus(),
});

<EntgraSoundToggle />

<EntgraShortcutReference
  title="Global shortcuts"
  shortcuts={[
    { keys: ['⌘K'], description: 'Open command palette' },
    { keys: ['Esc'], description: 'Close any overlay' },
    { keys: ['/'], description: 'Focus search' },
  ]}
/>
```

## useEntgraKeyboardShortcuts

| Param | Type | Description |
| --- | --- | --- |
| `bindings` | `Record<string, (event: KeyboardEvent) => void>` | Combo string → handler, e.g. `'mod+k'`, `'shift+mod+p'`, `'escape'`, `'/'`. |
| `options.enabled` | `boolean` | `false` disables all bindings without unmounting. @default `true` |

## EntgraSoundToggle props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'UI sounds'` | Row title. |
| `description` | `string` | "Short, low-volume cues…" | Helper copy. |
| `showPreview` | `boolean` | `true` | Shows the click/success/error/notify buttons. |

## EntgraShortcutReference props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Optional small caption above the list. |
| `shortcuts` | `EntgraShortcutReferenceItem[]` | — | **Required.** `{ keys: string[], description }`. |

## Customization

- Preview buttons in `EntgraSoundToggle` respect the mute state — flip the switch off and they go silent too, matching `playEntgraSound`'s own enabled-gate.
- `EntgraShortcutReference`'s `keys` is an array so you can render a chord as separate chips (`['G', 'B']`) instead of one combined label.

## TypeScript

```tsx
import type {
  EntgraKeyboardBindings,
  EntgraKeyboardShortcutsOptions,
  EntgraSoundToggleProps,
  EntgraShortcutReferenceProps,
  EntgraShortcutReferenceItem,
} from '@entgra-ui/mantine';
```

## Related components

- [`EntgraUtilitySystem`](../EntgraUtilitySystem/README.md) — `EntgraKeyboardShortcutsSheet` for a modal presentation of a shortcut list
- [`EntgraSelectionControls`](../EntgraSelectionControls/README.md) — `EntgraSwitch`, the primitive `EntgraSoundToggle` composes
