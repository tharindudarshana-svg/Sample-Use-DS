import React, { useState } from 'react';
import { EntgraFormField } from '../EntgraFormField';
import { EntgraButton } from '../EntgraButton';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraLoginProps } from './types';

/**
 * A split login shell — branding pane on one side, the form on the other.
 * Wraps its own `email`/`password` fields with a submit callback by
 * default; pass `children` to swap in your own fields (e.g. SSO, a
 * different auth provider) while keeping the same shell/branding/submit
 * chrome. On narrow viewports the branding pane drops via `flex-wrap` and
 * the form takes the full width.
 */
export function EntgraLogin({
  brandingSlot,
  brandInitial = 'V',
  brandName,
  headline,
  description,
  footerText,
  title = 'Welcome back',
  subtitle = 'Sign in to your workspace to continue.',
  children,
  emailLabel = 'Work email',
  emailPlaceholder = 'you@company.com',
  email,
  defaultEmail = '',
  onEmailChange,
  passwordLabel = 'Password',
  password,
  defaultPassword = '',
  onPasswordChange,
  forgotPasswordLabel = 'Forgot?',
  onForgotPasswordClick,
  submitLabel = 'Sign in',
  loading = false,
  error,
  onSubmit,
  footerPrompt = 'New here?',
  footerActionLabel = 'Create an account',
  onFooterActionClick,
  className,
  style,
}: EntgraLoginProps) {
  const [emailState, setEmailState] = useState(defaultEmail);
  const [passwordState, setPasswordState] = useState(defaultPassword);
  const effectiveEmail = email ?? emailState;
  const effectivePassword = password ?? passwordState;

  const updateEmail = (v: string) => {
    if (email === undefined) setEmailState(v);
    onEmailChange?.(v);
  };
  const updatePassword = (v: string) => {
    if (password === undefined) setPasswordState(v);
    onPasswordChange?.(v);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit?.({ email: effectiveEmail, password: effectivePassword });
  };

  return (
    <div className={cx(styles.shell, className)} style={style}>
      <div className={styles.brandPane}>
        {brandingSlot ?? (
          <>
            <div className={styles.brandRow}>
              <div className={styles.brandMark}>{brandInitial}</div>
              <span className={styles.brandName}>{brandName}</span>
            </div>
            <div>
              {headline && <div className={styles.headline}>{headline}</div>}
              {description && <div className={styles.description}>{description}</div>}
            </div>
            <div className={styles.footerText}>{footerText ?? `© ${new Date().getFullYear()} ${brandName}`}</div>
          </>
        )}
      </div>

      <div className={styles.formPane}>
        <div className={styles.title}>{title}</div>
        <div className={styles.subtitle}>{subtitle}</div>

        {error && <div className={styles.errorText}>{error}</div>}

        <form onSubmit={handleSubmit}>
          {children ?? (
            <>
              <div className={styles.field}>
                <EntgraFormField
                  label={emailLabel}
                  type="text"
                  placeholder={emailPlaceholder}
                  value={effectiveEmail}
                  onChange={updateEmail}
                  name="email"
                  required
                />
              </div>
              <div>
                <div className={styles.passwordRow}>
                  <span className={styles.passwordLabel}>{passwordLabel}</span>
                  <button type="button" className={styles.forgotLink} onClick={onForgotPasswordClick}>
                    {forgotPasswordLabel}
                  </button>
                </div>
                <EntgraFormField
                  type="password"
                  value={effectivePassword}
                  onChange={updatePassword}
                  name="password"
                  required
                />
              </div>
            </>
          )}

          <EntgraButton type="submit" variant="primary" fullWidth loading={loading} className={styles.submit}>
            {submitLabel}
          </EntgraButton>
        </form>

        <div className={styles.footerRow}>
          {footerPrompt}{' '}
          <button type="button" className={styles.footerAction} onClick={onFooterActionClick}>
            {footerActionLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EntgraLogin;
