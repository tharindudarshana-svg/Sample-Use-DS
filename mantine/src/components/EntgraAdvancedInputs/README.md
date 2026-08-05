# EntgraAdvancedInputs

The specialised fields ERP forms lean on — formatted numbers, a typeahead
lookup, tag input, ratings, sliders, and file upload.

## Import

```tsx
import {
  EntgraCurrencyInput,
  EntgraNumberStepper,
  EntgraLookupInput,
  EntgraTagInput,
  EntgraRatingInput,
  EntgraSliderInput,
  EntgraFileUpload,
} from '@entgra-ui/mantine';
```

## Description

Seven fields that all share the base field's border, radius, and focus ring
(the same look as `EntgraFormField`) so they drop into the same forms without
looking like a different system.

## Basic example

```tsx
<EntgraCurrencyInput label="Amount" currency="LKR" value={amount} onChange={setAmount} />

<EntgraNumberStepper label="Quantity" value={qty} onChange={setQty} min={0} max={99} />

<EntgraLookupInput
  label="Customer"
  placeholder="Search by name or account…"
  onSearch={(query) => api.searchCustomers(query)}
  onSelect={(opt) => setCustomerId(opt.value)}
/>

<EntgraTagInput label="Tags" value={tags} onChange={setTags} placeholder="Add tag…" />

<EntgraRatingInput label="Service rating" value={rating} onChange={setRating} />

<EntgraSliderInput
  label="Load limit"
  min={5}
  max={60}
  value={amps}
  onChange={setAmps}
  formatValue={(v) => `${v} A`}
/>

<EntgraFileUpload
  label="Meter photo"
  accept=".pdf,.png,.jpg"
  helperText="PDF, PNG or JPG · up to 10 MB"
  maxSizeMb={10}
  onFilesChange={setFiles}
/>
```

## EntgraCurrencyInput props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` / `helperText` / `error` | `ReactNode` | — | Same field-chrome pattern as `EntgraFormField`. |
| `value` / `defaultValue` | `number` | — | Controlled/uncontrolled amount. |
| `onChange` | `(value: number) => void` | — | Fires on blur with the parsed number. |
| `currency` | `string` | `'LKR'` | Symbol or ISO code shown as an affix. |
| `currencyPosition` | `'left' \| 'right'` | `'left'` | Which side the affix renders on. |
| `disabled` | `boolean` | `false` | Disables the field. |

## EntgraNumberStepper props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `number` | — | Controlled/uncontrolled value. |
| `onChange` | `(value: number) => void` | — | Fires on every step or manual edit. |
| `min` / `max` | `number` | — | Clamps the value and disables the button at the bound. |
| `step` | `number` | `1` | Amount added/subtracted per click. |

## EntgraLookupInput props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSearch` | `(query: string) => Promise<EntgraLookupOption[]>` | — | **Required.** Debounced automatically. |
| `debounceMs` | `number` | `300` | Delay before `onSearch` fires after typing stops. |
| `minQueryLength` | `number` | `2` | Query length before a search is triggered. |
| `onSelect` | `(option: EntgraLookupOption) => void` | — | Fires when a result row is picked. |
| `noResultsText` | `ReactNode` | `'No results'` | Shown when a search resolves empty. |
| `icon` | `EntgraIconType` | `IconSearch` | Leading icon. |

## EntgraTagInput props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string[]` | `[]` | Controlled/uncontrolled tag list. |
| `onChange` | `(tags: string[]) => void` | — | Fires whenever a tag is added or removed. |
| `maxTags` | `number` | — | Stops accepting new tags once reached. |

Type text and press **Enter** or **,** to add a chip; press **Backspace** on
an empty draft to remove the last tag. Chips render via `EntgraChip`.

## EntgraRatingInput props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `number` | — | Controlled/uncontrolled rating. |
| `count` | `number` | `5` | Number of stars. |
| `readOnly` | `boolean` | `false` | Shows the rating without accepting input. |

Hovering a star previews the value; the preview clears on mouse-leave and
reverts to the committed value.

## EntgraSliderInput props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `number` | — | Controlled/uncontrolled value. |
| `min` / `max` / `step` | `number` | `0` / `100` / `1` | Range bounds. |
| `onChangeEnd` | `(value: number) => void` | — | Fires once on release — pair with `EntgraNumberStepper`-style commits. |
| `formatValue` | `(value: number) => string` | — | If set, echoes the formatted value next to the label. |

Built on Mantine's `Slider`, restyled so the track and thumb pick up
`--entgra-accent`.

## EntgraFileUpload props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `File[]` | `[]` | Controlled/uncontrolled file list. |
| `onFilesChange` | `(files: File[]) => void` | — | Fires with the full file list after add/remove. |
| `accept` | `string` | — | Native `accept` attribute. |
| `multiple` | `boolean` | `true` | Allows more than one file. |
| `maxSizeMb` | `number` | — | Files larger than this are silently dropped. |
| `helperText` | `ReactNode` | `'Up to 10 MB per file'` | Hint line inside the dropzone. |

Click-to-browse or drag-and-drop both add files; each row in the list has its
own remove button.

## Customization

- All seven read `--entgra-accent` / `--entgra-radius` from
  `EntgraThemeProvider` — no per-field color props needed.
- `EntgraCurrencyInput` and `EntgraNumberStepper` render numerals in
  `var(--entgra-font-mono)` per the token guidance for amounts/IDs.
- Pass `error` on the text-like fields to switch the border/ring to danger,
  matching `EntgraFormField`'s error state.

## TypeScript

```tsx
import type {
  EntgraCurrencyInputProps,
  EntgraNumberStepperProps,
  EntgraLookupInputProps,
  EntgraLookupOption,
  EntgraTagInputProps,
  EntgraRatingInputProps,
  EntgraSliderInputProps,
  EntgraFileUploadProps,
} from '@entgra-ui/mantine';
```

## Related components

- [`EntgraFormField`](../EntgraFormField/README.md) — the base text/select/textarea field these share a look with
- [`EntgraFormLayout`](../EntgraFormLayout/README.md) — composes these fields into a full form
- [`EntgraChip`](../EntgraChip/README.md) — powers the tag pills in `EntgraTagInput`
