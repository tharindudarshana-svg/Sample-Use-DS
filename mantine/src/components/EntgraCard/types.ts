import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraCardProps extends EntgraPassthroughProps {
  title?: ReactNode;
  /** Small muted line under the title (e.g. a date range). */
  subtitle?: ReactNode;
  /** Right side of the header row — a badge, buttons, a link. */
  actions?: ReactNode;
  /** Footer strip of actions, rendered on a soft background with a top border. */
  footer?: ReactNode;
  children?: ReactNode;
  /** Adds standard padding around `children`. Turn off to lay out a table/chart flush to the edges. @default true */
  padded?: boolean;
}
