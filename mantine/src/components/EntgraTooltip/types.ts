import type { ReactElement, ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraTooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export interface EntgraTooltipProps extends EntgraPassthroughProps {
  /** Tooltip content. */
  label: ReactNode;
  /** The single element the tooltip anchors to — typically an icon-only control. */
  children: ReactElement;
  /** @default 'top' */
  position?: EntgraTooltipPosition;
  disabled?: boolean;
  /** Wraps long content instead of a single-line pill. @default false */
  multiline?: boolean;
  /** ms before showing on hover/focus. @default 0 */
  openDelay?: number;
  /** ms before hiding after hover/focus leaves. @default 0 */
  closeDelay?: number;
}
