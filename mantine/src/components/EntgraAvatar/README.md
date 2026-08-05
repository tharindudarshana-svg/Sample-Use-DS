# EntgraAvatar

Initials-on-neutral-fill identity marker, with a presence dot and a stacked
`EntgraAvatarGroup` for collaboration surfaces.

## Import

```tsx
import { EntgraAvatar, EntgraAvatarGroup } from '@entgra-ui/mantine';
```

## Basic example

```tsx
<EntgraAvatar initials="NP" size="md" />
<EntgraAvatar initials="KA" presence="online" />
<EntgraAvatarGroup
  items={[{ initials: 'AB' }, { initials: 'CD' }, { initials: 'EF' }, { initials: 'GH' }, { initials: 'IJ' }]}
  max={4}
/>
```

## EntgraAvatar props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `initials` | `string` | — | Shown when `src` is absent or fails to load. |
| `src` / `alt` | `string` | — | Image avatar. Falls back to `initials` on load error. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | 28 / 36 / 44 / 56px. |
| `accent` | `boolean` | `false` | Fills with the accent color instead of neutral ash (use for "you"/current user). |
| `presence` | `'online' \| 'offline' \| 'none'` | `'none'` | Adds a presence dot. |

## EntgraAvatarGroup props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ initials, src?, alt? }[]` | — | **Required.** |
| `max` | `number` | `4` | Avatars beyond this collapse into a "+N" tile. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Applied to every avatar in the group. |

## TypeScript

```tsx
import type { EntgraAvatarProps, EntgraAvatarGroupProps, EntgraAvatarSize, EntgraPresence } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraCommentThread`](../EntgraCommentThread/README.md) — uses `EntgraAvatar` per comment author
