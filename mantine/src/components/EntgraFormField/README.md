# EntgraFormField

The base field pattern for the whole library — label, input, helper/error
text — covering text, password, search, textarea, and select in one
component.

## Import

```tsx
import { EntgraFormField } from '@entgra-ui/mantine';
```

## Description

Label above the field, helper or error below. Focus draws an accent ring;
errors switch the border and helper text to danger. Every field keeps a 44px
minimum hit height. Built on Mantine's `TextInput` / `PasswordInput` /
`Textarea` / `Select`, restyled to the Ash spec.

## Basic example

```tsx
<EntgraFormField
  label="Account holder"
  value={name}
  onChange={setName}
  helperText="As printed on your bill."
/>

<EntgraFormField
  type="select"
  label="Ownership type"
  value={ownership}
  onChange={setOwnership}
  options={[
    { value: 'OWN', label: 'Own (Primary)' },
    { value: 'SHARED', label: 'Shared' },
  ]}
/>

<EntgraFormField
  label="Account number"
  value={acct}
  onChange={setAcct}
  error={acct.length !== 10 ? 'Account number must be 10 digits.' : undefined}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'text' \| 'password' \| 'search' \| 'textarea' \| 'select'` | `'text'` | Which field renders. |
| `label` | `ReactNode` | — | Field label. |
| `helperText` | `ReactNode` | — | Muted helper text below the field (hidden when `error` is set). |
| `error` | `ReactNode` | — | Puts the field in its error state and shows this message instead of `helperText`. |
| `placeholder` | `string` | — | Placeholder text. |
| `value` / `defaultValue` | `string` | — | Controlled/uncontrolled value. |
| `onChange` | `(value: string) => void` | — | Fires with the new string value. |
| `options` | `EntgraOption[]` | `[]` | Options for `type="select"`. |
| `rows` | `number` | `3` | Rows for `type="textarea"`. |
| `icon` | `EntgraIconType` | — | Leading icon (ignored for `type="search"`, which always shows a search icon). |
| `disabled` | `boolean` | `false` | Disables the field. |
| `required` | `boolean` | `false` | Marks the field required. |
| `name` / `id` | `string` | — | Passed through to the underlying input. |

## Customization

- `type="search"` always renders a leading search icon — pair it with
  `EntgraFilterField`'s search variant when it needs to live in a filter bar.
- Error state is driven purely by whether `error` is truthy — no separate
  `isError` boolean to keep in sync.

## TypeScript

```tsx
import type { EntgraFormFieldProps, EntgraFormFieldType } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraFilterField`](../EntgraFilterField/README.md) — the same field types, repurposed for filter bars
- [`EntgraAdvancedInputs`](../EntgraAdvancedInputs/README.md) — currency, tag, rating, slider, file upload
