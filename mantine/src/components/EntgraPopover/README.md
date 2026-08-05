# EntgraPopover

Richer than a tooltip — a small anchored surface holding text, actions, or a
mini form.

## Import

```tsx
import { EntgraPopover } from '@entgra-ui/mantine';
```

## Description

Use for info cards, quick previews, and confirm-in-place actions. Built on
Mantine's `Popover`; clicking `target` toggles it, and it closes on an
outside click by default. Content is entirely up to you — plain text, a row
of buttons, or a couple of form fields.

## Basic example

```tsx
<EntgraPopover
  target={
    <EntgraButton variant="secondary" icon={IconInfoCircle}>
      Account info
    </EntgraButton>
  }
>
  <div style={{ display: 'flex', gap: 11, marginBottom: 12 }}>
    <EntgraAvatar name="Nimal Perera" />
    <div>
      <div style={{ fontWeight: 600, fontSize: 13.5 }}>Nimal Perera</div>
      <div style={{ fontSize: 12, color: 'var(--entgra-ash-400)' }}>Account 1234567890</div>
    </div>
  </div>
  <p style={{ fontSize: 12.5, color: 'var(--entgra-ash-500)', margin: '0 0 12px' }}>
    Domestic TOU · Single phase · Active since Mar 2019.
  </p>
  <EntgraButton fullWidth size="sm" onClick={() => nav.push(`/accounts/${id}`)}>
    Open record
  </EntgraButton>
</EntgraPopover>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `target` | `ReactNode` | — | **Required.** The trigger — click toggles the popover. |
| `children` | `ReactNode` | — | **Required.** Popover content. |
| `opened` / `onChange` | `boolean` / `(opened: boolean) => void` | — | Controlled/uncontrolled open state. |
| `position` | `EntgraPopoverPosition` | `'bottom-start'` | Anchored side, e.g. `'bottom-end'`, `'right'`. |
| `width` | `number \| string` | `260` | Dropdown width. |
| `closeOnClickOutside` | `boolean` | `true` | — |

## Customization

- Call the `onChange` you pass in (or just re-render with `opened={false}`)
  from a button inside `children` to close the popover in place — e.g. after
  a "confirm-in-place" action succeeds.
- Compose `EntgraAvatar`, `EntgraButton`, or `EntgraFormField` inside the
  dropdown for info cards or mini forms.

## TypeScript

```tsx
import type { EntgraPopoverProps, EntgraPopoverPosition } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraConfirmDialog`](../EntgraConfirmDialog/README.md) — for a focused, modal confirmation instead of an anchored surface
- [`EntgraDrawer`](../EntgraDrawer/README.md) — for content too roomy for a popover
