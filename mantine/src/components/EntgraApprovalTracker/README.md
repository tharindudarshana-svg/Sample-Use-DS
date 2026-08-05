# EntgraApprovalTracker

Vertical tracker showing where a request sits in a multi-approver chain.

## Import

```tsx
import { EntgraApprovalTracker } from '@entgra-ui/mantine';
```

## Description

Renders a connected list of steps: signed-off approvers get a green check and
a timestamp, the current approver is accent-highlighted with a numbered
badge, and everyone still waiting is muted. Use it on a request/case detail
view so the requester can see exactly who's holding things up.

## Basic example

```tsx
<EntgraApprovalTracker
  steps={[
    { approver: 'Revenue Officer', status: 'approved', title: 'Submitted — Revenue Officer', timestamp: '02 Feb', note: 'Bill adjustment request created' },
    { approver: 'Branch Manager', status: 'approved', timestamp: '03 Feb', note: 'Kanchana A. · "Verified against meter log"' },
    { approver: 'Finance Controller', status: 'current', timestamp: 'Now', note: 'Pending review · assigned to Priya S.' },
    { approver: 'Posting', status: 'pending', note: 'Not started' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `EntgraApprovalStep[]` | — | **Required.** `{ approver, status, timestamp?, note?, title?, stepNumber? }`. |
| `approvedLabel` | `string` | `'Approved'` | Heading prefix for approved steps when `title` isn't set. |
| `currentLabel` | `string` | `'Awaiting'` | Heading prefix for the current step when `title` isn't set. |

## Customization

- Pass `title` on a step to fully override the derived "{label} — {approver}" heading (used above for the "Submitted" first step).
- `stepNumber` lets you renumber steps if you filter/paginate a long chain.
- Steps with no `note` simply omit the secondary line.

## TypeScript

```tsx
import type { EntgraApprovalTrackerProps, EntgraApprovalStep, EntgraApprovalStepStatus } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraTimeline`](../EntgraTimeline/README.md) — general-purpose event timeline, for history that isn't a linear approval chain
- [`EntgraBadge`](../EntgraBadge/README.md) — status pills for record state elsewhere on the same page
