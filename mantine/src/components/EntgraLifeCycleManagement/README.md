# EntgraLifeCycleManagement

A reusable dialog for moving a record through its lifecycle: state-change
cards plus a history timeline, built as a modal.

## Import

```tsx
import { EntgraLifeCycleManagement } from '@entgra-ui/mantine';
```

## Description

Pick the next state from a set of cards, then confirm — the full history of
past transitions renders underneath as a timeline. Used for account status,
disconnection notices, or any workflow with named states. Composes
`EntgraModal` for the dialog chrome.

## Basic example

```tsx
const [open, setOpen] = useState(false);
const [choice, setChoice] = useState('suspended');

<EntgraButton variant="secondary" onClick={() => setOpen(true)}>Change status</EntgraButton>

<EntgraLifeCycleManagement
  opened={open}
  onClose={() => setOpen(false)}
  subtitle="Account 0507670108 — currently Active"
  states={[
    { key: 'active', label: 'Active', desc: 'Service is connected and billing normally.' },
    { key: 'suspended', label: 'Suspended', desc: 'Temporarily paused — no new charges accrue.' },
    { key: 'disconnected', label: 'Disconnected', desc: 'Service physically cut; requires reconnection visit.' },
  ]}
  value={choice}
  onChange={setChoice}
  history={[
    { label: 'Active → Suspended', when: '14 Mar, 10:02', by: 'A. Fernando' },
    { label: 'Disconnected → Active', when: '02 Jan, 09:15', by: 'System' },
  ]}
  onConfirm={(key) => {
    updateAccountStatus(key);
    setOpen(false);
  }}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `opened` / `onClose` | `boolean`, `() => void` | — | **Required.** |
| `states` | `EntgraLifecycleState[]` | — | **Required.** `{ key, label, desc? }[]` — the selectable next states. |
| `value` / `defaultValue` / `onChange` | `string`, `string`, `(key) => void` | first state | Controlled/uncontrolled selected next state. |
| `onConfirm` | `(key: string) => void` | — | **Required.** Fires with the selected state key on "Confirm change". |
| `title` | `ReactNode` | `'Change status'` | Modal title. |
| `subtitle` | `ReactNode` | — | Record identity + current state line. |
| `history` | `EntgraLifecycleHistoryEntry[]` | `[]` | `{ label, when, by }[]`, most recent first. |
| `historyLabel` | `ReactNode` | `'History'` | Section label above the timeline. |
| `cancelLabel` / `confirmLabel` | `ReactNode` | `'Cancel'` / `'Confirm change'` | Footer button text. |
| `confirmLoading` | `boolean` | `false` | Disables and spins the confirm button. |
| `className` / `style` | — | — | Applied to the underlying `EntgraModal` content panel. |

## Customization

- The confirm button is disabled until a state is selected — with a default
  state pre-selected (`defaultValue` or `states[0]`), it's enabled from
  first render unless you clear `value`.
- Omit `history` (or pass `[]`) to hide the timeline section entirely.

## TypeScript

```tsx
import type { EntgraLifeCycleManagementProps, EntgraLifecycleState, EntgraLifecycleHistoryEntry } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraModal`](../EntgraModal/README.md) — the dialog shell this composes
- [`EntgraBadge`](../EntgraBadge/README.md) — typically shows the current state elsewhere on the page
