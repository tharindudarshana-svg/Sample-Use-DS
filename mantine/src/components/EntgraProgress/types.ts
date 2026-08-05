import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraProgressTone = 'accent' | 'warning' | 'success' | 'neutral';

export interface EntgraProgressBarProps extends EntgraPassthroughProps {
  /** 0-100. Ignored when `indeterminate` is true. */
  value?: number;
  label?: ReactNode;
  /** @default 'accent' */
  tone?: EntgraProgressTone;
  /** Shows the numeric value to the right of the label. @default true */
  showValue?: boolean;
  /** Renders a muted, non-deterministic fill (e.g. "Uploading…") instead of `value`. @default false */
  indeterminate?: boolean;
}

export interface EntgraProgressRingProps extends EntgraPassthroughProps {
  /** 0-100. */
  value: number;
  /** @default 104 */
  size?: number;
  /** @default 10 */
  thickness?: number;
  label?: ReactNode;
  caption?: ReactNode;
}

export interface EntgraSpinnerProps extends EntgraPassthroughProps {
  /** @default 36 */
  size?: number;
  color?: string;
}
