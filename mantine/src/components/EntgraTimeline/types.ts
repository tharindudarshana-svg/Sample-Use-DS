import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraTimelineEvent {
  id: string | number;
  title: ReactNode;
  meta: ReactNode;
  /** Forces the accent "newest" node style regardless of position in the array. */
  accent?: boolean;
}

export interface EntgraTimelineProps extends EntgraPassthroughProps {
  /** Newest first. The first event (or any with `accent: true`) gets the filled accent node. */
  events: EntgraTimelineEvent[];
}
