import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraOtpVerificationProps extends EntgraPassthroughProps {
  /** Number of digit boxes. @default 6 */
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Fires once when all boxes are filled. */
  onComplete?: (value: string) => void;

  icon?: EntgraIconType;
  /** @default 'Verify your phone' */
  title?: ReactNode;
  /** e.g. `We sent a 6-digit code to <strong>+94 77 •••• 210</strong>` — pass JSX for the bold part. */
  description?: ReactNode;

  /** @default 'Verify & continue' */
  verifyLabel?: string;
  onVerify?: (value: string) => void;
  loading?: boolean;
  error?: ReactNode;

  /** Countdown length in seconds before resend unlocks. @default 30 */
  resendSeconds?: number;
  onResend?: () => void;
  /** @default "Didn't get a code?" */
  resendPrompt?: ReactNode;
  /** @default 'Resend' */
  resendActionLabel?: string;
}
