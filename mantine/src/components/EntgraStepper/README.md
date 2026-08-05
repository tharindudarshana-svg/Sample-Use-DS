# EntgraStepper

Multi-step flows — account linking, onboarding, guided creation.

## Import

```tsx
import { EntgraStepper } from '@entgra-ui/mantine';
```

## Description

Completed steps get a check mark and an accent-filled dot; the current step
gets an accent ring. Back/Next buttons move between steps, and (by default)
clicking a completed step's dot jumps straight to it. Hand-rolled rather
than Mantine's `Stepper` to match the Ash card layout exactly (connector
line, separate label row, centered content panel) — it's still a fully
controlled component, so it composes the same way.

## Basic example

```tsx
<EntgraStepper
  steps={[
    { label: 'Account', title: 'Link your account', description: 'Enter your account number to get started.' },
    { label: 'Property', title: 'Confirm property', description: 'We found a match — confirm it is yours.' },
    { label: 'Verify', title: 'Verify identity', description: 'Enter the code we sent to your email.' },
    { label: 'Done', title: 'All set', description: 'Your account is now linked.' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `EntgraStepperStep[]` | — | **Required.** `{ label, title?, description? }`. |
| `activeStep` / `defaultActiveStep` | `number` | `0` | Controlled/uncontrolled current step index. |
| `onStepChange` | `(index: number) => void` | — | Fires whenever the active step changes (Next, Back, or dot click). |
| `onNext` | `() => void` | — | Fires when Next/Finish is clicked, in addition to `onStepChange`. |
| `onBack` | `() => void` | — | Fires when Back is clicked, in addition to `onStepChange`. |
| `allowJumpToCompleted` | `boolean` | `true` | Lets a completed step's dot be clicked to jump back to it. |
| `backLabel` | `string` | `'Back'` | Back button label. |
| `nextLabel` | `string` | `'Continue'` | Next button label on every step but the last. |
| `finishLabel` | `string` | `'Finish'` | Next button label on the last step. |
| `hideNextOnLastStep` | `boolean` | `false` | Hides the Next/Finish button entirely on the last step. |

## Customization

- Drive `activeStep` externally (e.g. from route or async validation state)
  and use `onStepChange` to sync it back — the dots and connector lines
  always reflect `activeStep` against each step's index.
- Clicking Finish on the last step still fires `onNext`, so wire your submit
  logic there.

## TypeScript

```tsx
import type { EntgraStepperProps, EntgraStepperStep } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraPagination`](../EntgraPagination/README.md) — for paging through records rather than a linear flow
