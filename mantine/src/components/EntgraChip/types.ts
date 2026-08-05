import type { ReactNode } from 'react';
import type { EntgraPassthroughProps, EntgraIconType } from '../../utils/sharedTypes';

export interface EntgraChipProps extends EntgraPassthroughProps {
  children: ReactNode;
  /** Present -> renders a remove (×) button. */
  onRemove?: () => void;
  /** @default 'accent' */
  tone?: 'accent' | 'neutral';
  icon?: EntgraIconType;
}

export interface EntgraTagProps extends EntgraPassthroughProps {
  children: ReactNode;
}
