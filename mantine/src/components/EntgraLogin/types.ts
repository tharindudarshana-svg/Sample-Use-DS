import type { ReactNode, FormEventHandler } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraLoginSubmitValues {
  email: string;
  password: string;
}

export interface EntgraLoginProps extends EntgraPassthroughProps {
  /** Full custom override of the branding (left) pane — replaces logo/headline/footer entirely. */
  brandingSlot?: ReactNode;
  brandInitial?: string;
  brandName: string;
  /** Large headline on the branding pane. */
  headline?: ReactNode;
  description?: ReactNode;
  /** @default '© {year} {brandName}' */
  footerText?: ReactNode;

  /** @default 'Welcome back' */
  title?: ReactNode;
  /** @default 'Sign in to your workspace to continue.' */
  subtitle?: ReactNode;

  /**
   * Custom form fields. When provided, replaces the built-in email/password
   * fields — wrap your own inputs in a `<form>`-less fragment; the shell
   * still renders the submit button and footer link below them.
   */
  children?: ReactNode;

  emailLabel?: string;
  emailPlaceholder?: string;
  email?: string;
  defaultEmail?: string;
  onEmailChange?: (value: string) => void;

  passwordLabel?: string;
  password?: string;
  defaultPassword?: string;
  onPasswordChange?: (value: string) => void;

  forgotPasswordLabel?: string;
  onForgotPasswordClick?: () => void;

  submitLabel?: string;
  loading?: boolean;
  error?: ReactNode;
  /** Fires with `{ email, password }` on submit — only meaningful when using the built-in fields. */
  onSubmit?: (values: EntgraLoginSubmitValues) => void;

  footerPrompt?: ReactNode;
  footerActionLabel?: string;
  onFooterActionClick?: () => void;
}

export type EntgraLoginFormEventHandler = FormEventHandler<HTMLFormElement>;
