# EntgraButton

The library's single button primitive — primary, secondary, ghost, outline,
destructive, and link variants, plus a matching `EntgraIconButton` for
icon-only affordances.

## Import

```tsx
import { EntgraButton, EntgraIconButton } from '@entgra-ui/mantine';
```

## Description

One primary action per view. Everything else steps down to `secondary`
(supporting actions), `ghost` (low-emphasis toolbar actions), `outline`, or
`link`. `destructive` is the only place semantic red appears on a button —
always pair it with `EntgraConfirmDialog` for irreversible actions.

## Basic example

```tsx
import { EntgraButton, EntgraIconButton } from '@entgra-ui/mantine';
import { IconPlus, IconSettings } from '@tabler/icons-react';

<EntgraButton variant="primary" icon={IconPlus}>
  New complaint
</EntgraButton>

<EntgraButton variant="destructive" loading={isDeleting} onClick={handleDelete}>
  Delete account
</EntgraButton>

<EntgraIconButton icon={IconSettings} aria-label="Settings" onClick={openSettings} />
```

## EntgraButton props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Button label/content. |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'outline' \| 'destructive' \| 'link'` | `'primary'` | Visual style. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Padding, font size, and radius. |
| `icon` | `EntgraIconType` | — | Icon component (e.g. from `@tabler/icons-react`). |
| `iconPosition` | `'left' \| 'right'` | `'left'` | Which side the icon renders on. |
| `loading` | `boolean` | `false` | Swaps the icon for a spinner and disables the button. |
| `disabled` | `boolean` | `false` | Disables the button. |
| `fullWidth` | `boolean` | `false` | Stretches to 100% of the container width. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button type. |
| `onClick` | `MouseEventHandler` | — | Click handler. |
| `className` | `string` | — | Extra class on the root. |
| `style` | `CSSProperties` | — | Inline style merged onto the root. |

## EntgraIconButton props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `EntgraIconType` | — | **Required.** |
| `aria-label` | `string` | — | **Required** — announces the button's purpose. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Padding/icon size. |
| `variant` | `'default' \| 'ghost'` | `'default'` | `default` has a border and white fill; `ghost` is transparent until hovered. |
| `disabled` | `boolean` | `false` | Disables the button. |
| `onClick` | `MouseEventHandler` | — | Click handler. |

## Customization

- Re-themes automatically from `EntgraThemeProvider`'s `accent`/`radius` — no
  per-button color props needed for brand color.
- Use `variant="link"` for inline text actions ("View all →") rather than a
  bordered button.
- `loading` disables the button and swaps in a spinner colored to match the
  variant (white on filled variants, accent on the rest).

## TypeScript

```tsx
import type { EntgraButtonProps, EntgraIconButtonProps, EntgraButtonVariant, EntgraButtonSize } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraSplitButton` / `EntgraButtonGroup` / `EntgraFab`](../EntgraButtonPatterns/README.md) — compositions built on this same primitive
- [`EntgraConfirmDialog`](../EntgraConfirmDialog/README.md) — pair with `variant="destructive"`
