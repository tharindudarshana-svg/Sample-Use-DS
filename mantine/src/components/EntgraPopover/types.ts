import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraPopoverPosition =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

export interface EntgraPopoverProps extends EntgraPassthroughProps {
  /** The trigger — click toggles the popover. */
  target: ReactNode;
  /** Popover content — text, actions, or a mini form. */
  children: ReactNode;
  opened?: boolean;
  onChange?: (opened: boolean) => void;
  /** @default 'bottom-start' */
  position?: EntgraPopoverPosition;
  /** @default 260 */
  width?: number | string;
  /** @default true */
  closeOnClickOutside?: boolean;
}
