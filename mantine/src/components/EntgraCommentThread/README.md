# EntgraCommentThread

Threaded discussion attached to a record, with a composer at the bottom.

## Import

```tsx
import { EntgraCommentThread } from '@entgra-ui/mantine';
```

## Description

Renders a list of comments — avatar, author, timestamp, body — followed by a
composer (an autosizing textarea + a Send pill). Comments submit on Enter
(Shift+Enter for a newline) or via the button. Backs case notes and internal
collaboration threads attached to any record.

## Basic example

```tsx
<EntgraCommentThread
  comments={[
    { author: 'Kanchana A.', initials: 'KA', timestamp: '3h ago', body: 'Verified the reading against the field log — approving the adjustment.' },
    { author: 'Priya S.', initials: 'PS', accent: true, timestamp: '1h ago', body: 'Thanks — reviewing the finance side now. Will post by EOD.' },
  ]}
  currentUser={{ initials: 'ME' }}
  onSubmit={(text) => addComment(text)}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `comments` | `EntgraComment[]` | — | **Required.** `{ id?, author, avatarSrc?, initials?, accent?, timestamp, body }`. |
| `currentUser` | `{ initials?, avatarSrc? }` | — | Avatar shown next to the composer. |
| `placeholder` | `string` | `'Write a comment…'` | Composer placeholder. |
| `submitLabel` | `string` | `'Send'` | Submit button text. |
| `value` / `defaultValue` | `string` | — | Controlled/uncontrolled composer text. |
| `onChange` | `(value: string) => void` | — | Fires as the composer text changes. |
| `onSubmit` | `(value: string) => void` | — | Fires with the trimmed text on submit; clears the composer when uncontrolled. |
| `emptyMessage` | `string` | `'No comments yet.'` | Shown when `comments` is empty. |

## Customization

- Mark a comment `accent: true` to fill its avatar with the accent color (e.g. the current user's own past replies).
- Pass `value`/`onChange` to keep the draft in your own state (e.g. to persist it across an accidental close).

## TypeScript

```tsx
import type { EntgraCommentThreadProps, EntgraComment } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraAvatar`](../EntgraAvatar/README.md) — the avatar primitive used for each comment
- [`EntgraTimeline`](../EntgraTimeline/README.md) — for record activity that isn't conversational
