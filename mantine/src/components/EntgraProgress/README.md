# EntgraProgress

`EntgraProgressBar`, `EntgraProgressRing`, and `EntgraSpinner` — the three
progress indicators.

## Import

```tsx
import { EntgraProgressBar, EntgraProgressRing, EntgraSpinner } from '@entgra-ui/mantine';
```

## Description

Linear bars for determinate tasks like complaint resolution; a ring for
compact dashboard summaries; a spinner for indeterminate waits.

## Basic example

```tsx
<EntgraProgressBar label="Complaint resolution" value={60} />
<EntgraProgressBar label="Monthly quota" value={92} tone="warning" />
<EntgraProgressBar label="Upload" indeterminate />

<EntgraProgressRing value={72} caption="On track" />

<EntgraSpinner />
```

## EntgraProgressBar props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `0` | 0-100. Ignored when `indeterminate`. |
| `label` | `ReactNode` | — | Label above the bar. |
| `tone` | `'accent' \| 'warning' \| 'success' \| 'neutral'` | `'accent'` | Fill color. |
| `showValue` | `boolean` | `true` | Shows the numeric value on the right. |
| `indeterminate` | `boolean` | `false` | Muted fill, hides the numeric value (e.g. "Uploading…"). |

## EntgraProgressRing props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | **Required.** 0-100. |
| `size` | `number` | `104` | Diameter in px. |
| `thickness` | `number` | `10` | Ring stroke width. |
| `label` | `ReactNode` | `${value}%` | Center label. |
| `caption` | `ReactNode` | — | Small muted line under the label. |

## EntgraSpinner props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `number` | `36` | Diameter in px. |
| `color` | `string` | accent token | Stroke color. |

## TypeScript

```tsx
import type { EntgraProgressBarProps, EntgraProgressRingProps, EntgraSpinnerProps, EntgraProgressTone } from '@entgra-ui/mantine';
```
