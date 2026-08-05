# EntgraTooltip

Dark pill tooltip that clarifies icon-only controls, built on Mantine's
`Tooltip`.

## Import

```tsx
import { EntgraTooltip } from '@entgra-ui/mantine';
```

## Description

A single-line dark pill (`#12161d` background, white text) that appears on
hover or focus. Use it on any icon-only affordance — notification bells,
help icons, toolbar buttons — where the icon alone doesn't say enough.

## Basic example

```tsx
<EntgraTooltip label="Notifications">
  <EntgraIconButton icon={IconBell} aria-label="Notifications" />
</EntgraTooltip>

<EntgraTooltip label="Longer explanation of what this metric means and how it's calculated." multiline>
  <EntgraIconButton icon={IconHelp} aria-label="Get help" />
</EntgraTooltip>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | **Required.** Tooltip content. |
| `children` | `ReactElement` | — | **Required.** The single anchored element. |
| `position` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Placement relative to the anchor. |
| `disabled` | `boolean` | `false` | Suppresses the tooltip entirely. |
| `multiline` | `boolean` | `false` | Wraps longer content to ~220px instead of a single-line pill. |
| `openDelay` / `closeDelay` | `number` | `0` | ms before showing/hiding. |
| `className` / `style` | — | — | Applied to the tooltip popup (this component has no root of its own). |

## Customization

- Reserve tooltips for icon-only controls or truncated text — never
  duplicate a visible label.
- `children` must be a single element that can hold a ref (all Entgra
  interactive components qualify).

## TypeScript

```tsx
import type { EntgraTooltipProps, EntgraTooltipPosition } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraDropdownMenu`](../EntgraDropdownMenu/README.md) — for actions instead of clarifying text
- [`EntgraButton`](../EntgraButton/README.md) — `EntgraIconButton` is the most common tooltip anchor
