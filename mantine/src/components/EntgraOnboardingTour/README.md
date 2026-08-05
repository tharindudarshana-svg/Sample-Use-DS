# EntgraOnboardingTour

Guided coachmarks that point at real UI: a spotlight bubble with a step
count, Skip, and Next.

## Import

```tsx
import { EntgraOnboardingTour } from '@entgra-ui/mantine';
```

## Description

Renders a dark bubble ("Step X of N", Skip, Next) fixed-positioned next to a
real anchor element, plus a soft accent ring around the anchor itself.
Anchor each step to an element via `anchorSelector` (a CSS selector resolved
with `document.querySelector`) or `anchorEl` (a direct ref) — position is
recomputed from `getBoundingClientRect` on step change, resize, and scroll.
Rendered through a `Portal` so it isn't clipped by an ancestor's
`overflow: hidden`.

## Basic example

```tsx
<EntgraOnboardingTour
  open={tourOpen}
  step={tourStep}
  onStepChange={setTourStep}
  onClose={() => setTourOpen(false)}
  steps={[
    { title: 'Start a new bill here', description: 'Click Create to open the bill form. You can save a draft and come back anytime.', anchorSelector: '#create-bill-button' },
    { title: 'Search any account', description: 'Use the search bar to jump straight to a customer record.', anchorSelector: '#header-search' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `EntgraOnboardingStep[]` | — | **Required.** `{ title, description, anchorSelector?, anchorEl?, placement? }`. |
| `open` | `boolean` | `true` | Whether the tour renders at all. |
| `step` / `defaultStep` | `number` | `0` | Controlled/uncontrolled current step index. |
| `onStepChange` | `(index: number) => void` | — | Fires on Next. |
| `onClose` | `() => void` | — | Fires on Skip, or Next from the final step. |
| `skipLabel` / `nextLabel` / `doneLabel` | `string` | `'Skip'` / `'Next'` / `'Done'` | Button copy; `doneLabel` replaces `nextLabel` on the final step. |
| `stepLabel` | `(current, total) => string` | `` `Step ${current} of ${total}` `` | Step-count copy. |
| `highlightAnchor` | `boolean` | `true` | Draws the accent ring around the anchor. |

## Customization

- `placement: 'top'` flips the bubble above the anchor (arrow points down) instead of the default below.
- If no anchor resolves (element not yet mounted, bad selector), the bubble centers on screen rather than disappearing.

## TypeScript

```tsx
import type { EntgraOnboardingTourProps, EntgraOnboardingStep, EntgraOnboardingPlacement } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraTooltip`](../EntgraTooltip/README.md) — for a single hover hint rather than a multi-step guided tour
- [`EntgraModal`](../EntgraModal/README.md) — for a welcome/intro step that isn't anchored to any specific element
