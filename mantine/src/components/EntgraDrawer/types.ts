import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraDrawerPosition = 'left' | 'right' | 'top' | 'bottom';
export type EntgraDrawerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number | string;

export interface EntgraDrawerProps extends EntgraPassthroughProps {
  opened: boolean;
  onClose: () => void;
  title?: ReactNode;
  children: ReactNode;
  /** @default 'right' */
  position?: EntgraDrawerPosition;
  /** @default 'md' */
  size?: EntgraDrawerSize;
  /** Sticky footer, e.g. save/cancel actions for a quick edit. */
  footer?: ReactNode;
}
