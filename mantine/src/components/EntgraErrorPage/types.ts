import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';
import type { EntgraButtonVariant } from '../EntgraButton/types';

export type EntgraErrorPageTone = 'neutral' | 'danger' | 'warning' | 'info';

export interface EntgraErrorPageProps extends EntgraPassthroughProps {
  /** Large muted code shown when `icon` isn't set, e.g. `404`. */
  code?: string | number;
  /** Icon badge shown instead of `code` when set, e.g. a lock icon for 403. */
  icon?: EntgraIconType;
  /** Icon badge color. Ignored when `icon` isn't set. @default 'neutral' */
  tone?: EntgraErrorPageTone;
  title: ReactNode;
  description?: ReactNode;
  actionLabel?: ReactNode;
  onAction?: () => void;
  /** @default 'primary' */
  actionVariant?: EntgraButtonVariant;
}
