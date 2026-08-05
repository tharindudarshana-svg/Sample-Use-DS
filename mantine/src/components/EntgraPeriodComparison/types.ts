import type { ReactNode } from 'react';
import type { EntgraOption, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraPeriodComparisonProps extends EntgraPassthroughProps {
  title?: ReactNode;

  /** Range segment control, top-right. @default Month/Quarter/Year */
  ranges?: EntgraOption[];
  activeRange?: string;
  defaultActiveRange?: string;
  onRangeChange?: (value: string) => void;

  currentLabel?: string;
  currentValue: ReactNode;
  /** Bar fill width, 0-100. @default 100 */
  currentPercent?: number;

  previousLabel?: string;
  previousValue: ReactNode;
  /** Bar fill width, 0-100. */
  previousPercent?: number;

  varianceLabel?: string;
  /** Signed percent, e.g. 6.2 or -6.2. */
  variancePercent: number;
  varianceCaption?: ReactNode;
  /**
   * Which direction of `variancePercent` counts as favorable — the delta
   * badge is green for favorable and red for adverse regardless of the
   * metric's own direction. @default 'increase'
   */
  favorable?: 'increase' | 'decrease';
}
