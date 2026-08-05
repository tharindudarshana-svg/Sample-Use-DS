import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraSplitViewProps extends EntgraPassthroughProps {
  left: ReactNode;
  right: ReactNode;
  /** Fraction (0–1) the left pane occupies. Uncontrolled default when `split` is omitted. @default 0.5 */
  defaultSplit?: number;
  /** Controlled split fraction (0–1). */
  split?: number;
  onSplitChange?: (split: number) => void;
  /** Minimum left pane width in px. @default 120 */
  minLeftWidth?: number;
  /** Minimum right pane width in px. @default 120 */
  minRightWidth?: number;
  /** Container height (any CSS length). @default '320px' */
  height?: number | string;
}
