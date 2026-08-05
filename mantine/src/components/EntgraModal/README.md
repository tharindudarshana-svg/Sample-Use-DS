# EntgraModal

A focused dialog for confirmations and short forms, built on Mantine's
`Modal`.

## Import

```tsx
import { EntgraModal } from '@entgra-ui/mantine';
```

## Description

Dimmed backdrop, level-4 elevation, a clear title, and the primary action on
the right. Pass `primaryAction`/`secondaryAction` for the common
confirm-or-cancel footer, or a fully custom `footer` for anything else.

## Basic example

```tsx
const [open, setOpen] = useState(false);

<EntgraButton onClick={() => setOpen(true)}>Make a complaint</EntgraButton>

<EntgraModal
  opened={open}
  onClose={() => setOpen(false)}
  title="Make a complaint"
  subtitle="We'll route this to the right team."
  primaryAction={{ label: 'Submit complaint', onClick: submit, loading: submitting }}
>
  <EntgraFormField type="select" label="Category" options={categoryOptions} value={category} onChange={setCategory} />
  <EntgraFormField type="textarea" label="Describe the issue" value={desc} onChange={setDesc} />
</EntgraModal>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `opened` | `boolean` | — | **Required.** |
| `onClose` | `() => void` | — | **Required.** Fires on backdrop click, Escape, the close button, and the default secondary action. |
| `title` / `subtitle` | `ReactNode` | — | Header text. |
| `children` | `ReactNode` | — | Body content. |
| `primaryAction` | `EntgraModalAction` | — | Right-hand footer button. |
| `secondaryAction` | `EntgraModalAction \| null` | a "Cancel" button calling `onClose` | Left-hand footer button; pass `null` to omit it entirely. |
| `footer` | `ReactNode` | — | Fully custom footer — overrides `primaryAction`/`secondaryAction` when set. |
| `size` | `number` | `460` | Content max-width in px. |
| `closeOnClickOutside` / `closeOnEscape` | `boolean` | `true` | Dismiss behavior. |
| `className` / `style` | — | — | Applied to the modal content panel. |

## EntgraModalAction

| Prop | Type | Description |
| --- | --- | --- |
| `label` | `ReactNode` | Button text. |
| `onClick` | `() => void` | Click handler. |
| `variant` | `EntgraButtonVariant` | Defaults to `'primary'`/`'secondary'` respectively. |
| `loading` / `disabled` | `boolean` | Passed through to `EntgraButton`. |

## Customization

- Omitting both `title` and `subtitle` skips the header row entirely — use
  for a fully custom layout in `children`.
- Pass `secondaryAction={null}` for a single-action modal (e.g. an
  acknowledgement dialog with only "Got it").

## TypeScript

```tsx
import type { EntgraModalProps, EntgraModalAction } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraLifeCycleManagement`](../EntgraLifeCycleManagement/README.md) — a purpose-built modal composed on top of this one
- [`EntgraButton`](../EntgraButton/README.md) — powers the footer actions
