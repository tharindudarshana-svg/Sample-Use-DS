# EntgraOtpVerification

A single-purpose OTP entry screen — N discrete digit boxes, resend
countdown, and a verify action.

## Import

```tsx
import { EntgraOtpVerification } from '@entgra-ui/mantine';
```

## Description

Renders `length` individual digit inputs. Typing a digit auto-advances
focus to the next box; Backspace on an empty box clears and steps back to
the previous one; pasting a full code into any box distributes it across
the remaining boxes. A countdown ("Resend in 0:24") blocks the resend
action until it reaches zero, then swaps to a clickable link.

## Basic example

```tsx
<EntgraOtpVerification
  length={6}
  description={<>We sent a 6-digit code to <strong>+94 77 •••• 210</strong></>}
  onComplete={(code) => setCode(code)}
  onVerify={(code) => verifyOtp(code)}
  loading={isVerifying}
  error={otpError}
  onResend={() => resendOtp()}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `6` | Number of digit boxes. |
| `value` / `defaultValue` / `onChange` | `string` | — | Controlled/uncontrolled joined code. |
| `onComplete` | `(value: string) => void` | — | Fires once when every box is filled. |
| `icon` | `EntgraIconType` | `IconDeviceMobile` | Icon in the top tile. |
| `title` | `ReactNode` | `'Verify your phone'` | Heading. |
| `description` | `ReactNode` | — | Sub-line; pass JSX to bold the masked destination. |
| `verifyLabel` / `onVerify` | `string` / `fn` | `'Verify & continue'` | Verify button. |
| `loading` | `boolean` | `false` | Spinner + disables the verify button. |
| `error` | `ReactNode` | — | Error banner above the digit boxes. |
| `resendSeconds` | `number` | `30` | Countdown length before resend unlocks. |
| `onResend` | `() => void` | — | Fires when resend is clicked (also resets the countdown). |
| `resendPrompt` / `resendActionLabel` | `ReactNode` / `string` | `"Didn't get a code?"` / `'Resend'` | Resend row copy. |

## Customization

- Works uncontrolled out of the box — just read `onComplete`/`onVerify`.
- Pair with `EntgraLogin` for a full auth flow (login → OTP step).

## TypeScript

```tsx
import type { EntgraOtpVerificationProps } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraLogin`](../EntgraLogin/README.md) — usually the step before this one.
