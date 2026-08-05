# EntgraFormLayout

How fields compose into a full form — section headers with helper text, a
responsive two-column grid, and a footer of save patterns.

## Import

```tsx
import { EntgraFormLayout, EntgraFormSection } from '@entgra-ui/mantine';
```

## Description

`EntgraFormSection` lays out one row: a title + helper text on the left, the
fields on the right (grid or stack). `EntgraFormLayout` wraps one or more
sections in a card and adds the standard footer — Cancel, Save & New, Save &
Close, composed from `EntgraButton`. This is layout only — bring your own
field state, `value`/`onChange`, and validation.

## Basic example

```tsx
<EntgraFormLayout
  onCancel={() => nav.back()}
  onSaveNew={() => submit({ andNew: true })}
  onSaveClose={() => submit({ andNew: false })}
  saving={isSubmitting}
>
  <EntgraFormSection title="Contact details" description="How we reach the account holder for bills and alerts.">
    <EntgraFormField label="Full name" value={name} onChange={setName} />
    <EntgraFormField label="Phone" value={phone} onChange={setPhone} />
    <div style={{ gridColumn: 'span 2' }}>
      <EntgraFormField label="Email" value={email} onChange={setEmail} />
    </div>
  </EntgraFormSection>

  <EntgraFormSection title="Preferences" description="Conditional fields appear based on the channel." fieldsLayout="stack">
    <EntgraFormField type="select" label="Preferred channel" options={channelOptions} value={channel} onChange={setChannel} />
  </EntgraFormSection>
</EntgraFormLayout>
```

## EntgraFormSection props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | **Required.** Section heading. |
| `description` | `ReactNode` | — | Helper text under the title. |
| `children` | `ReactNode` | — | The fields for this section. |
| `fieldsLayout` | `'grid' \| 'stack'` | `'grid'` | `grid` auto-fits fields into responsive columns; `stack` lays them out vertically (for a single field + an inline note). |

## EntgraFormLayout props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | One or more `EntgraFormSection` elements. |
| `onCancel` | `() => void` | — | Renders the Cancel button when set. |
| `cancelLabel` | `ReactNode` | `'Cancel'` | — |
| `onSave` | `() => void` | — | Renders a plain Save button when set (off by default, matching the source's Cancel / Save & New / Save & Close footer). |
| `saveLabel` | `ReactNode` | `'Save'` | — |
| `onSaveNew` | `() => void` | — | Renders the Save & New button when set. |
| `saveNewLabel` | `ReactNode` | `'Save & New'` | — |
| `onSaveClose` | `() => void` | — | Renders the Save & Close (primary) button when set. |
| `saveCloseLabel` | `ReactNode` | `'Save & Close'` | — |
| `extraActions` | `EntgraFormLayoutAction[]` | `[]` | Extra buttons rendered before the built-in ones. |
| `saving` | `boolean` | `false` | Disables every footer button and puts a spinner on Save & Close. |

## Customization

- To span a field across the grid (like "Email" in the source), wrap it in a
  `<div style={{ gridColumn: 'span 2' }}>` — the grid uses
  `repeat(auto-fit, minmax(140px, 1fr))` so any span works at any width.
- Use `fieldsLayout="stack"` for a section that's a single control plus an
  inline note (e.g. a channel select next to a billing disclaimer).
- Footer buttons map onto `EntgraButton` variants: Cancel is `secondary`,
  Save & New is `outline`, Save & Close is `primary`.

## TypeScript

```tsx
import type { EntgraFormLayoutProps, EntgraFormSectionProps, EntgraFormLayoutAction } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraFormField`](../EntgraFormField/README.md) / [`EntgraAdvancedInputs`](../EntgraAdvancedInputs/README.md) — the fields that go inside a section
- [`EntgraButton`](../EntgraButton/README.md) — powers the footer actions
