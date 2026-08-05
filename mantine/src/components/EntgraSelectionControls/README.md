# EntgraSelectionControls

Checkbox, radio group, and switch — the three selection primitives, all
re-themed to the accent color and built on Mantine's `Checkbox` / `Radio` /
`Switch`.

## Import

```tsx
import { EntgraCheckbox, EntgraRadioGroup, EntgraSwitch } from '@entgra-ui/mantine';
```

## Description

Checkboxes for multi-select, radios for one-of-many, switches for instant
on/off settings.

## Basic example

```tsx
<EntgraCheckbox label="Email me a copy" checked={emailCopy} onChange={setEmailCopy} />

<EntgraRadioGroup
  name="ownership"
  value={ownership}
  onChange={setOwnership}
  options={[
    { value: 'OWN', label: 'Own (Primary)' },
    { value: 'SHARED', label: 'Shared' },
  ]}
/>

<EntgraSwitch label="Marketing emails" checked={marketing} onChange={setMarketing} />
```

## EntgraCheckbox props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Label text. |
| `checked` / `defaultChecked` | `boolean` | — | Controlled/uncontrolled checked state. |
| `onChange` | `(checked: boolean) => void` | — | Fires on toggle. |
| `indeterminate` | `boolean` | `false` | Dash state for "some selected" (e.g. table header select-all). |
| `disabled` | `boolean` | `false` | Disables the control. |
| `name` / `value` | `string` | — | Form field name/value. |

## EntgraRadioGroup props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value, label, disabled? }[]` | — | **Required.** |
| `value` / `defaultValue` | `string` | — | Controlled/uncontrolled selected value. |
| `onChange` | `(value: string) => void` | — | Fires on selection. |
| `name` | `string` | — | Shared form field name for the group. |
| `disabled` | `boolean` | `false` | Disables every option. |
| `direction` | `'row' \| 'column'` | `'column'` | Layout direction. |

## EntgraSwitch props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Label, rendered to the left of the track. |
| `description` | `ReactNode` | — | Optional helper text under the label. |
| `checked` / `defaultChecked` | `boolean` | — | Controlled/uncontrolled state. |
| `onChange` | `(checked: boolean) => void` | — | Fires on toggle. |
| `disabled` | `boolean` | `false` | Disables the control. |

## TypeScript

```tsx
import type { EntgraCheckboxProps, EntgraRadioGroupProps, EntgraSwitchProps, EntgraRadioOption } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraFormField`](../EntgraFormField/README.md) — text/select/textarea fields with the same label/helper pattern
