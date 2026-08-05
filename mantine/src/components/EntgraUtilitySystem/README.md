# EntgraUtilitySystem

The system-level pieces every product needs: `EntgraThemeLocaleSwitcher`,
`EntgraSessionTimeoutModal`, `EntgraKeyboardShortcutsSheet`, and
`EntgraHelpWidget`.

## Import

```tsx
import {
  EntgraThemeLocaleSwitcher,
  EntgraSessionTimeoutModal,
  EntgraKeyboardShortcutsSheet,
  EntgraHelpWidget,
} from '@entgra-ui/mantine';
```

## Description

Four independent, small utility surfaces grouped in one directory because
the source groups them under one "Utility & System" section:

- **EntgraThemeLocaleSwitcher** — a light/dark segmented control next to a language `<select>`.
- **EntgraSessionTimeoutModal** — a Mantine `Modal` wrapping a countdown warning card; it runs its own 1-second interval from `initialSeconds` while `opened`, calling `onExpire` at zero.
- **EntgraKeyboardShortcutsSheet** — a `Modal` listing grouped shortcut rows with `<kbd>` chips.
- **EntgraHelpWidget** — a pinned bottom-right launcher that opens a small panel around whatever `children` you give it (docs links, a support form, a chat embed).

## Basic example

```tsx
<EntgraThemeLocaleSwitcher theme={theme} onThemeChange={setTheme} locale={locale} onLocaleChange={setLocale} />

<EntgraSessionTimeoutModal
  opened={sessionExpiring}
  initialSeconds={120}
  onExpire={forceLogout}
  onStaySignedIn={refreshSession}
  onLogout={logout}
/>

<EntgraKeyboardShortcutsSheet
  opened={shortcutsOpen}
  onClose={() => setShortcutsOpen(false)}
  groups={[{ title: 'Global', shortcuts: [{ keys: ['⌘K'], description: 'Open command palette' }] }]}
/>

<EntgraHelpWidget opened={helpOpen} onOpenChange={setHelpOpen}>
  <p>Need a hand? Browse docs or start a chat.</p>
</EntgraHelpWidget>
```

## EntgraThemeLocaleSwitcher props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `theme` / `defaultTheme` | `'light' \| 'dark'` | `'light'` | Controlled/uncontrolled appearance. |
| `onThemeChange` | `(mode) => void` | — | Fires on segment click. |
| `locale` / `defaultLocale` | `string` | first locale | Controlled/uncontrolled language. |
| `locales` | `EntgraLocaleOption[]` | English/Sinhala/Tamil | `{ value, label }` options. |
| `onLocaleChange` | `(value: string) => void` | — | Fires on select change. |

## EntgraSessionTimeoutModal props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `opened` | `boolean` | — | **Required.** |
| `initialSeconds` | `number` | `120` | Countdown starting point, reset each time `opened` becomes `true`. |
| `onExpire` | `() => void` | — | Fires once when the countdown hits 0. |
| `onStaySignedIn` / `onLogout` | `() => void` | — | Footer actions (also fires `onStaySignedIn` on backdrop/Esc dismiss). |
| `message` | `(mmss: string) => string` | `"You'll be signed out in {mmss} for inactivity."` | Body copy, given the formatted countdown. |

## EntgraKeyboardShortcutsSheet props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `opened` / `onClose` | `boolean` / `() => void` | — | **Required.** |
| `groups` | `EntgraShortcutSheetGroup[]` | — | **Required.** `{ title, shortcuts: { keys, description }[] }`. |
| `title` | `string` | `'Keyboard shortcuts'` | Modal title. |

## EntgraHelpWidget props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `opened` / `defaultOpened` | `boolean` | `false` | Controlled/uncontrolled panel visibility. |
| `onOpenChange` | `(opened: boolean) => void` | — | Fires on launcher click / panel close. |
| `label` | `string` | `'Help'` | Launcher text. |
| `panelTitle` | `string` | `'Help'` | Panel header text. |
| `children` | `ReactNode` | — | Panel body — bring your own docs/support content. |

## TypeScript

```tsx
import type {
  EntgraThemeLocaleSwitcherProps,
  EntgraSessionTimeoutModalProps,
  EntgraKeyboardShortcutsSheetProps,
  EntgraHelpWidgetProps,
} from '@entgra-ui/mantine';
```

## Related components

- [`EntgraKeyboardAndSound`](../EntgraKeyboardAndSound/README.md) — `useEntgraKeyboardShortcuts` for wiring the shortcuts this sheet documents, `EntgraShortcutReference` for a non-modal shortcut list
- [`EntgraModal`](../EntgraModal/README.md) — the base modal these two utility surfaces build on
