import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraBadgeVariant = 'soft' | 'solid' | 'outline' | 'counter';
export type EntgraBadgeTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent';

export interface EntgraBadgeProps extends EntgraPassthroughProps {
  children: ReactNode;
  /** @default 'soft' */
  variant?: EntgraBadgeVariant;
  /** @default 'neutral' */
  tone?: EntgraBadgeTone;
  /** Leading status dot. Only applies to `variant="soft"`. @default true */
  dot?: boolean;
}
