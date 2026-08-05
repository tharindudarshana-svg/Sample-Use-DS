# EntgraConfirmDialog

A compact, focused prompt before a consequential or destructive action.

## Import

```tsx
import { EntgraConfirmDialog } from '@entgra-ui/mantine';
```

## Description

An icon badge sets the tone (info/warning/danger); the confirm button
carries the matching intent color — `destructive` for `tone="danger"`. Built
on Mantine's `Modal` at `size="sm"`.

## Basic example

```tsx
const [open, setOpen] = useState(false);

<EntgraButton variant="destructive" onClick={() => setOpen(true)}>
  Delete account…
</EntgraButton>

<EntgraConfirmDialog
  opened={open}
  onClose={() => setOpen(false)}
  onConfirm={handleDelete}
  tone="danger"
  title="Delete this account?"
  description="This action can't be undone. All associated records will be permanently removed."
  confirmLabel="Delete account"
  loading={isDeleting}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `opened` | `boolean` | — | **Required.** |
| `onClose` | `() => void` | — | **Required.** Fires on Cancel, overlay click, or Escape. |
| `onConfirm` | `() => void` | — | **Required.** Fires on the confirm button. |
| `title` | `ReactNode` | — | **Required.** |
| `description` | `ReactNode` | — | Supporting copy under the title. |
| `tone` | `'info' \| 'warning' \| 'danger'` | `'danger'` | Sets the icon color and the confirm button's variant. |
| `icon` | `EntgraIconType` | tone default | Overrides the tone's default icon (e.g. `IconTrash` for a delete). |
| `confirmLabel` | `ReactNode` | `'Confirm'` | — |
| `cancelLabel` | `ReactNode` | `'Cancel'` | — |
| `loading` | `boolean` | `false` | Spinner + disabled state on the confirm button while an async action runs. |

## Customization

- `tone="danger"` maps the confirm button to `EntgraButton variant="destructive"`
  — always pair irreversible actions with this dialog rather than firing on a
  single click.
- Pass `icon` to swap the generic tone icon for something action-specific
  (`IconTrash`, `IconArchive`, `IconLogout`, …).

## TypeScript

```tsx
import type { EntgraConfirmDialogProps, EntgraConfirmDialogTone } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraButton`](../EntgraButton/README.md) — pair `variant="destructive"` with `tone="danger"`
- [`EntgraDrawer`](../EntgraDrawer/README.md) / [`EntgraPopover`](../EntgraPopover/README.md) — other overlay surfaces in this family
