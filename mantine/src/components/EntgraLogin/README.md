# EntgraLogin

A split login shell — branding pane on one side, the form on the other.

## Import

```tsx
import { EntgraLogin } from '@entgra-ui/mantine';
```

## Description

Left pane carries brand, a headline, and a footer line; it drops on narrow
viewports so the form takes the full width. The right pane ships with
built-in email/password fields wired to a `values => void` `onSubmit`
callback and an internal uncontrolled fallback (pass `email`/`password` to
control them) — or pass `children` to swap in your own fields (SSO, a
different provider) while keeping the same shell.

## Basic example

```tsx
<EntgraLogin
  brandName="Voltra"
  headline="One workspace for every meter, bill, and outage."
  description="Trusted by utility teams to manage billing, field operations, and customer service in one place."
  onSubmit={({ email, password }) => login(email, password)}
  loading={isSubmitting}
  error={loginError}
  onFooterActionClick={() => navigate('/signup')}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brandingSlot` | `ReactNode` | — | Full override of the branding pane. |
| `brandInitial` | `string` | `'V'` | Letter in the default logo tile. |
| `brandName` | `string` | — | **Required.** |
| `headline` | `ReactNode` | — | Large headline on the branding pane. |
| `description` | `ReactNode` | — | Sub-line under the headline. |
| `footerText` | `ReactNode` | `© {year} {brandName}` | Branding pane footer. |
| `title` | `ReactNode` | `'Welcome back'` | Form heading. |
| `subtitle` | `ReactNode` | `'Sign in to your workspace to continue.'` | Form sub-line. |
| `children` | `ReactNode` | — | Replaces the built-in email/password fields. |
| `emailLabel` / `emailPlaceholder` / `email` / `defaultEmail` / `onEmailChange` | — | `'Work email'` / `'you@company.com'` | Email field. |
| `passwordLabel` / `password` / `defaultPassword` / `onPasswordChange` | — | `'Password'` | Password field. |
| `forgotPasswordLabel` / `onForgotPasswordClick` | `string` / `fn` | `'Forgot?'` | Forgot-password link. |
| `submitLabel` | `string` | `'Sign in'` | Submit button label. |
| `loading` | `boolean` | `false` | Shows a spinner and disables the submit button. |
| `error` | `ReactNode` | — | Error banner above the form. |
| `onSubmit` | `(values: { email, password }) => void` | — | Fires on form submit (built-in fields only). |
| `footerPrompt` / `footerActionLabel` / `onFooterActionClick` | `ReactNode` / `string` / `fn` | `'New here?'` / `'Create an account'` | Bottom sign-up prompt. |

## Customization

- Not tied to a specific auth provider — pass `children` for SSO buttons, a magic-link field, or extra MFA step, and keep the shell/branding/submit chrome.
- `error` renders as a danger banner directly above the form fields.

## TypeScript

```tsx
import type { EntgraLoginProps, EntgraLoginSubmitValues } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraOtpVerification`](../EntgraOtpVerification/README.md) — the next step in most auth flows.
- [`EntgraFormField`](../EntgraFormField/README.md) — powers the built-in fields.
