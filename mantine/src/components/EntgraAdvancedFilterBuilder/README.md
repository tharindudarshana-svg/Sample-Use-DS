# EntgraAdvancedFilterBuilder

The condition-builder card: match ALL/ANY logic, add/remove field · operator
· value rows, Clear all / Apply. Used standalone ("Unified advance filter")
and embedded inside [`EntgraTableFilterBar`](../EntgraTableFilterBar/README.md).

## Import

```tsx
import { EntgraAdvancedFilterBuilder } from '@entgra-ui/mantine';
```

## Description

Promote to this once a screen needs field-level control, multiple
conditions, or ALL/ANY logic — beyond what a single [`EntgraFilterField`](../EntgraFilterField/README.md)
atom can express.

## Basic example

```tsx
<EntgraAdvancedFilterBuilder
  fieldOptions={[
    { value: 'Account No', label: 'Account No' },
    { value: 'Billing Cycle', label: 'Billing Cycle' },
    { value: 'Amount', label: 'Amount' },
  ]}
  operatorOptions={[
    { value: 'contains', label: 'contains' },
    { value: 'is', label: 'is' },
    { value: 'is not', label: 'is not' },
  ]}
  onApply={({ match, conditions }) => runQuery(match, conditions)}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fieldOptions` | `EntgraOption[]` | — | **Required.** Filterable field list. |
| `operatorOptions` | `EntgraOption[]` | — | **Required.** Operator list (contains, is, is not, …). |
| `conditions` / `defaultConditions` | `EntgraFilterCondition[]` | — | Controlled/uncontrolled condition rows. |
| `onConditionsChange` | `(conditions) => void` | — | Fires on every row edit/add/remove. |
| `match` / `defaultMatch` | `'all' \| 'any'` | `'all'` | Controlled/uncontrolled match logic. |
| `onMatchChange` | `(match) => void` | — | Fires when ALL/ANY toggles. |
| `onApply` | `({ match, conditions }) => void` | — | Fires when "Apply filters" is clicked. |
| `onClear` | `() => void` | — | Fires when "Clear all" is clicked (rows reset to one empty condition). |
| `showSaveFilter` | `boolean` | `false` | Shows a "Save filter" button (used inside `EntgraTableFilterBar`). |
| `onSaveFilter` | `() => void` | — | Fires when "Save filter" is clicked. |
| `headerVariant` | `'standalone' \| 'panel'` | `'standalone'` | `standalone`: "all/any of the following are true:" card copy. `panel`: "ALL/ANY of the conditions match" toolbar-panel copy, flush background. |

## TypeScript

```tsx
import type { EntgraAdvancedFilterBuilderProps, EntgraFilterCondition, EntgraFilterMatch } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraTableFilterBar`](../EntgraTableFilterBar/README.md) — full toolbar (search, sort, views, export) that embeds this builder
- [`EntgraAdvanceSearch`](../EntgraAdvanceSearch/README.md) — result-list search, with an optional single-condition advanced row
