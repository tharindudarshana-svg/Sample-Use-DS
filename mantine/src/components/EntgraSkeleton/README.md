# EntgraSkeleton

Loading placeholders that mirror real layout shapes, with a shimmer
animation — line, block, and circle primitives, plus composed row/card
skeletons.

## Import

```tsx
import {
  EntgraSkeletonLine,
  EntgraSkeletonBlock,
  EntgraSkeletonCircle,
  EntgraSkeletonRow,
  EntgraSkeletonCard,
} from '@entgra-ui/mantine';
```

## Description

Three primitives (`EntgraSkeletonLine`, `EntgraSkeletonBlock`,
`EntgraSkeletonCircle`) cover any individual shape; `EntgraSkeletonRow`
composes an avatar circle + text lines (a list row), and
`EntgraSkeletonCard` composes a full card (avatar row + body lines) so you
rarely need to hand-build a loading layout. Every shimmer runs the same
1.4s linear gradient sweep across the ash-100/ash-200 ramp.

## Basic example

```tsx
{loading ? (
  <EntgraSkeletonCard rows={3} />
) : (
  <ComplaintCard {...data} />
)}

<EntgraSkeletonRow avatarSize={36} lines={2} />
<EntgraSkeletonLine width="60%" />
<EntgraSkeletonBlock height={120} radius={12} />
```

## Props

### EntgraSkeletonLine / EntgraSkeletonBlock

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | `number \| string` | `'100%'` (line) / `'100%'` (block) | Placeholder width. |
| `height` | `number \| string` | `11` (line) / `40` (block) | Placeholder height. |
| `radius` | `number \| string` | `6px` (line) / `--entgra-radius` (block) | Corner radius. |

### EntgraSkeletonCircle

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `number` | `40` | Diameter in px. |

### EntgraSkeletonRow

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `avatarSize` | `number` | `46` | Circle diameter. |
| `lines` | `number` | `2` | Text lines next to the avatar. |

### EntgraSkeletonCard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showAvatarRow` | `boolean` | `true` | Shows an `EntgraSkeletonRow` above the body lines. |
| `rows` | `number` | `3` | Number of full-width body lines. |

## Customization

- Compose the primitives directly for bespoke layouts (a KPI tile skeleton, a chart skeleton) — they're plain shimmering shapes.
- Swap in `EntgraEmptyState` once loading resolves to zero results, rather than leaving a skeleton or blank state on screen.

## TypeScript

```tsx
import type {
  EntgraSkeletonLineProps,
  EntgraSkeletonBlockProps,
  EntgraSkeletonCircleProps,
  EntgraSkeletonRowProps,
  EntgraSkeletonCardProps,
} from '@entgra-ui/mantine';
```

## Related components

- [`EntgraEmptyState`](../EntgraEmptyState/README.md) — the state a skeleton resolves to when there's no data.
