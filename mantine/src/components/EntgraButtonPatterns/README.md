# EntgraButtonPatterns

Compositions beyond the single button — split buttons for a default action
plus alternatives, segmented button groups for view switches, and a floating
action button.

## Import

```tsx
import { EntgraSplitButton, EntgraButtonGroup, EntgraFab } from '@entgra-ui/mantine';
```

## Description

All three compose `EntgraButton` (or its visual language) rather than
reinventing button chrome — this directory is patterns on top of the
primitive in `../EntgraButton`.

## Basic example

```tsx
<EntgraSplitButton
  label="Save"
  onClick={handleSave}
  actions={[
    { label: 'Save as draft', onClick: handleSaveDraft },
    { label: 'Save & duplicate', onClick: handleDuplicate },
  ]}
/>

<EntgraButtonGroup
  value={view}
  onChange={setView}
  options={[
    { value: 'grid', label: 'Grid', icon: IconLayoutGrid },
    { value: 'list', label: 'List', icon: IconList },
  ]}
/>

<EntgraFab icon={IconPlus} label="New complaint" onClick={openCreate} />
```

## EntgraSplitButton props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | **Required.** Label for the default action. |
| `onClick` | `() => void` | — | Fires when the main (left) segment is clicked. |
| `actions` | `EntgraSplitButtonAction[]` | — | **Required.** Alternatives listed in the caret's menu. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Matches `EntgraButton` sizes. |
| `loading` | `boolean` | `false` | Spinner + disables the main segment. |
| `disabled` | `boolean` | `false` | Disables both segments. |

## EntgraButtonGroup props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `EntgraButtonGroupOption[]` | — | **Required.** `{ value, label, icon?, disabled? }`. |
| `value` / `defaultValue` | `string` | — | Controlled/uncontrolled active option. |
| `onChange` | `(value: string) => void` | — | Fires on selection. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | — |

## EntgraFab props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `EntgraIconType` | — | **Required.** |
| `label` | `ReactNode` | — | If set, expands next to the icon on hover/focus. |
| `position` | `'bottom-right' \| 'bottom-left' \| 'top-right' \| 'top-left' \| 'static'` | `'bottom-right'` | `static` renders inline (use inside a demo/preview surface); the rest fix to the viewport corner. |
| `onClick` | `() => void` | — | — |
| `aria-label` | `string` | falls back to `label` | Announces the button's purpose when `label` isn't a plain string. |

## Customization

- `EntgraSplitButton`'s main segment is a real `EntgraButton` — pass nothing
  else to keep it visually identical to a standalone primary button.
- `EntgraFab` only ever carries the accent color — it's the one place a
  circular filled button appears outside `EntgraIconButton`.

## TypeScript

```tsx
import type {
  EntgraSplitButtonProps,
  EntgraSplitButtonAction,
  EntgraButtonGroupProps,
  EntgraButtonGroupOption,
  EntgraFabProps,
  EntgraFabPosition,
} from '@entgra-ui/mantine';
```

## Related components

- [`EntgraButton` / `EntgraIconButton`](../EntgraButton/README.md) — the primitive these compose
