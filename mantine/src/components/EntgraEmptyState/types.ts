import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraEmptyStateTone = 'neutral' | 'danger' | 'info';

export interface EntgraEmptyStateProps extends EntgraPassthroughProps {
  /** Icon rendered inside the default rounded tile. Ignored if `illustration` is set. */
  icon?: EntgraIconType;
  /** Full custom replacement for the icon tile (an actual illustration, image, etc). */
  illustration?: ReactNode;
  /** Tints the default icon tile for error/info contexts. @default 'neutral' */
  tone?: EntgraEmptyStateTone;

  title: ReactNode;
  description?: ReactNode;

  actionLabel?: string;
  actionIcon?: EntgraIconType;
  onAction?: () => void;

  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;

  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}
