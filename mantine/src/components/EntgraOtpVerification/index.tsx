import React, { useEffect, useRef, useState } from 'react';
import { IconDeviceMobile } from '@tabler/icons-react';
import { EntgraButton } from '../EntgraButton';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraOtpVerificationProps } from './types';

/**
 * A single-purpose mobile/email verification screen — N discrete digit
 * boxes with auto-advance on input and backspace-to-previous, a resend
 * countdown, and a verify action. Supports pasting a full code into any box.
 */
export function EntgraOtpVerification({
  length = 6,
  value,
  defaultValue = '',
  onChange,
  onComplete,
  icon: Icon = IconDeviceMobile,
  title = 'Verify your phone',
  description,
  verifyLabel = 'Verify & continue',
  onVerify,
  loading = false,
  error,
  resendSeconds = 30,
  onResend,
  resendPrompt = "Didn't get a code?",
  resendActionLabel = 'Resend',
  className,
  style,
}: EntgraOtpVerificationProps) {
  const [internal, setInternal] = useState(defaultValue);
  const effectiveValue = value ?? internal;
  const digits = Array.from({ length }, (_, i) => effectiveValue[i] ?? '');

  const [secondsLeft, setSecondsLeft] = useState(resendSeconds);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const completedRef = useRef(false);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const t = setTimeout(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft]);

  useEffect(() => {
    const joined = digits.join('');
    if (joined.length === length && !digits.includes('')) {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete?.(joined);
      }
    } else {
      completedRef.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveValue]);

  const setValue = (next: string) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  const setDigitAt = (index: number, char: string) => {
    const chars = digits.slice();
    chars[index] = char;
    setValue(chars.join('').slice(0, length));
  };

  const handleChange = (index: number, raw: string) => {
    const char = raw.replace(/[^0-9]/g, '').slice(-1);
    setDigitAt(index, char);
    if (char && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        setDigitAt(index, '');
      } else if (index > 0) {
        inputsRef.current[index - 1]?.focus();
        setDigitAt(index - 1, '');
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputsRef.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handlePaste = (index: number, e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '');
    if (!pasted) return;
    e.preventDefault();
    const chars = digits.slice();
    let cursor = index;
    for (const ch of pasted) {
      if (cursor >= length) break;
      chars[cursor] = ch;
      cursor += 1;
    }
    setValue(chars.join('').slice(0, length));
    inputsRef.current[Math.min(cursor, length - 1)]?.focus();
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setSecondsLeft(resendSeconds);
    onResend?.();
  };

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.iconTile}>
        <Icon size={24} stroke={2} />
      </div>
      <div className={styles.title}>{title}</div>
      {description && <div className={styles.description}>{description}</div>}

      {error && <div className={styles.errorText}>{error}</div>}

      <div className={styles.digits}>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el;
            }}
            value={d}
            onChange={(e) => handleChange(i, e.currentTarget.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={(e) => handlePaste(i, e)}
            maxLength={1}
            inputMode="numeric"
            autoComplete="one-time-code"
            aria-label={`Digit ${i + 1}`}
            className={cx(styles.digitInput, Boolean(error) && styles.digitInputError)}
          />
        ))}
      </div>

      <EntgraButton
        type="button"
        variant="primary"
        fullWidth
        loading={loading}
        className={styles.verifyBtn}
        onClick={() => onVerify?.(effectiveValue)}
      >
        {verifyLabel}
      </EntgraButton>

      <div className={styles.resendRow}>
        {resendPrompt}{' '}
        {secondsLeft > 0 ? (
          <span className={styles.resendCountdown}>
            {resendActionLabel} in 0:{String(secondsLeft).padStart(2, '0')}
          </span>
        ) : (
          <button type="button" className={styles.resendAction} onClick={handleResend}>
            {resendActionLabel}
          </button>
        )}
      </div>
    </div>
  );
}

export default EntgraOtpVerification;
