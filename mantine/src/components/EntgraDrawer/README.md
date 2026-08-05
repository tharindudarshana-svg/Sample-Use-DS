# EntgraDrawer

A slide-out side panel for detail views and quick edits that keep the user
in context.

## Import

```tsx
import { EntgraDrawer } from '@entgra-ui/mantine';
```

## Description

Lighter-weight than a full page, roomier than a modal. Built on Mantine's
`Drawer` — you get focus trapping and Escape-to-close for free. An optional
sticky `footer` slot holds save/cancel actions.

## Basic example

```tsx
const [open, setOpen] = useState(false);

<EntgraButton onClick={() => setOpen(true)}>Open account panel</EntgraButton>

<EntgraDrawer
  opened={open}
  onClose={() => setOpen(false)}
  title="Nimal Perera"
  footer={
    <>
      <EntgraButton variant="secondary" onClick={() => setOpen(false)}>Cancel</EntgraButton>
      <EntgraButton onClick={handleSave}>Save changes</EntgraButton>
    </>
  }
>
  <EntgraFormField label="Full name" value={name} onChange={setName} />
</EntgraDrawer>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `opened` | `boolean` | — | **Required.** |
| `onClose` | `() => void` | — | **Required.** |
| `title` | `ReactNode` | — | Header title. |
| `children` | `ReactNode` | — | Scrollable body content. |
| `position` | `'left' \| 'right' \| 'top' \| 'bottom'` | `'right'` | Which edge the drawer slides from. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string` | `'md'` | Panel width (or height for top/bottom). |
| `footer` | `ReactNode` | — | Sticky footer, e.g. save/cancel actions. |

## Customization

- Use `position="right"` (default) for detail/quick-edit panels and
  `position="bottom"` for a mobile-style sheet.
- The body scrolls independently of the header and footer, so a long form
  still keeps its actions visible.

## TypeScript

```tsx
import type { EntgraDrawerProps, EntgraDrawerPosition, EntgraDrawerSize } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraFormLayout`](../EntgraFormLayout/README.md) — a natural fit for a drawer's body
- [`EntgraConfirmDialog`](../EntgraConfirmDialog/README.md) — for a shorter, focused prompt instead of a full panel
