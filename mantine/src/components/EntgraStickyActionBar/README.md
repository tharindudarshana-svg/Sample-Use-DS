# EntgraStickyActionBar

Save/cancel bar pinned to the bottom of long forms.

## Import

```tsx
import { EntgraStickyActionBar } from '@entgra-ui/mantine';
```

## Description

Keeps the primary action reachable while a long form scrolls above it.
Shows an "Unsaved changes" dot + label when `dirty` is true, and disables
Save whenever there's nothing to save (`dirty` is false) or a save is
already in flight.

## Basic example

```tsx
<form>
  <div style={{ padding: 24 }}>Form content scrolls above…</div>
  <EntgraStickyActionBar
    dirty={isDirty}
    loading={isSaving}
    onDiscard={resetForm}
    onSave={submitForm}
  />
</form>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dirty` | `boolean` | `false` | Unsaved changes present — shows the status label and enables Save. |
| `onSave` / `onDiscard` | `() => void` | — | Button handlers. |
| `saveLabel` / `discardLabel` / `unsavedLabel` | `ReactNode` | `'Save changes'` / `'Discard'` / `'Unsaved changes'` | Copy overrides. |
| `loading` | `boolean` | `false` | Save in flight — spinner, both buttons disabled. |
| `saveDisabled` | `boolean` | `false` | Force-disables Save (e.g. a validation error), independent of `dirty`. |
| `sticky` | `boolean` | `true` | `position: sticky; bottom: 0` on the bar. Set `false` to render inline. |

## Customization

- `sticky` needs a scrolling ancestor to stick within — usually the form's
  own scroll container, not the page.
- Pass `saveDisabled` for validation failures so Save stays off even while `dirty`.

## TypeScript

```tsx
import type { EntgraStickyActionBarProps } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraButton`](../EntgraButton/README.md) — the primitive this bar's Save/Discard buttons are built from
- [`EntgraEditableGrid`](../EntgraEditableGrid/README.md) — often paired above this bar for line-item forms
