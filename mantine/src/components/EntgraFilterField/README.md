# EntgraFilterField

Every filter atom in one documented component — search, select, multi-select
popover, date range with presets, number range, and a mutually-exclusive
toggle group.

## Import

```tsx
import { EntgraFilterField } from '@entgra-ui/mantine';
```

## Description

Use single atoms inline when a screen has one or two obvious filters.
Promote to [`EntgraAdvancedFilterBuilder`](../EntgraAdvancedFilterBuilder/README.md)
/ [`EntgraTableFilterBar`](../EntgraTableFilterBar/README.md) once users need
field-level control, multiple conditions, or ALL/ANY logic.

## Basic example

```tsx
<EntgraFilterField type="search" bare placeholder="Search bills…" value={q} onChange={setQ} />

<EntgraFilterField
  type="select"
  bare
  options={[{ value: 'all', label: 'All statuses' }, { value: 'paid', label: 'Paid' }]}
  value={status}
  onChange={setStatus}
/>

<EntgraFilterField
  type="daterange"
  bare
  presets={[{ value: '7d', label: 'Last 7 days' }, { value: '30d', label: 'Last 30 days' }]}
  activePreset={preset}
  onPresetChange={setPreset}
/>

<EntgraFilterField
  type="togglegroup"
  bare
  segments={[{ value: 'daily', label: 'Daily' }, { value: 'monthly', label: 'Monthly' }]}
  activeSegment={scope}
  onSegmentChange={setScope}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'search' \| 'select' \| 'multiselect' \| 'daterange' \| 'numberrange' \| 'togglegroup'` | — | **Required.** Which atom renders. |
| `title` / `description` | `ReactNode` | — | Card header, shown unless `bare`. |
| `bare` | `boolean` | `false` | Skip the card wrapper — just the control, for embedding in a toolbar. |
| `placeholder` | `string` | — | `search` only. |
| `value` / `onChange` | `string`, `(v) => void` | — | `search` value. |
| `options` | `EntgraOption[]` | `[]` | `select` / `multiselect` choices. |
| `selected` / `onSelectedChange` | `string[]`, `(v) => void` | — | `multiselect` value. |
| `presets` / `activePreset` / `onPresetChange` | `EntgraOption[]`, `string`, `(v) => void` | — | `daterange` preset pills. |
| `startDate` / `endDate` / `onStartDateChange` / `onEndDateChange` | `string`, `(v) => void` | — | `daterange` custom span (native `<input type="date">`). |
| `min` / `max` / `onMinChange` / `onMaxChange` | `string`, `(v) => void` | — | `numberrange` bounds. |
| `segments` / `activeSegment` / `onSegmentChange` | `EntgraOption[]`, `string`, `(v) => void` | — | `togglegroup` choices. |

Every value prop works uncontrolled (omit it and the field manages its own
state) or controlled (pass `value`/`selected`/etc. plus the matching
`onChange`).

## TypeScript

```tsx
import type { EntgraFilterFieldProps, EntgraFilterFieldType } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraAdvancedFilterBuilder`](../EntgraAdvancedFilterBuilder/README.md)
- [`EntgraTableFilterBar`](../EntgraTableFilterBar/README.md)
- [`EntgraFilterSummaryBar`](../EntgraFilterSummaryBar/README.md)
