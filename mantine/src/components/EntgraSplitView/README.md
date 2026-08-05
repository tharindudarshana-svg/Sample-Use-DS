# EntgraSplitView

Two resizable panes with a draggable divider.

## Import

```tsx
import { EntgraSplitView } from '@entgra-ui/mantine';
```

## Description

Compare records side by side, or keep a form beside a live preview. The
divider handle signals it's draggable and tracks real pointer events —
`pointerdown` on the handle, `pointermove`/`pointerup` on the window — clamped
so neither pane can shrink past `minLeftWidth`/`minRightWidth`. Arrow keys
nudge the split when the divider has focus.

## Basic example

```tsx
<EntgraSplitView
  height={220}
  left={<BillPreview month="January" />}
  right={<BillPreview month="December" />}
  minLeftWidth={160}
  minRightWidth={160}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `left` / `right` | `ReactNode` | — | **Required.** Pane content. |
| `defaultSplit` | `number` | `0.5` | Uncontrolled initial split fraction (0–1). |
| `split` / `onSplitChange` | `number` / `(split) => void` | — | Controlled split. |
| `minLeftWidth` / `minRightWidth` | `number` | `120` | Minimum pane width in px while dragging. |
| `height` | `number \| string` | `'320px'` | Container height. |
| `className` / `style` | — | — | Passthrough. |

## Customization

- Drive `split`/`onSplitChange` when you need to persist the user's chosen
  layout (e.g. to `localStorage`).
- The divider is `role="separator"` and keyboard-operable — don't remove
  its `tabIndex`.

## TypeScript

```tsx
import type { EntgraSplitViewProps } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraMasterDetail`](../EntgraMasterDetail/README.md) — fixed-width list + detail, no drag handle
