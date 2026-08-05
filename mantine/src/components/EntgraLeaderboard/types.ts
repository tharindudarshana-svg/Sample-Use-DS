import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraLeaderboardEntry {
  id?: string;
  label: ReactNode;
  /** Drives the proportional bar width, relative to the largest value in the list. */
  value: number;
  /** Overrides the auto-formatted figure on the right. */
  formattedValue?: ReactNode;
}

export interface EntgraLeaderboardProps extends EntgraPassthroughProps {
  title?: ReactNode;
  /** Small label on the right of the header, e.g. "This month". */
  caption?: ReactNode;
  /** Already ranked, first = #1. */
  entries: EntgraLeaderboardEntry[];
  /** @default (v) => v.toLocaleString() */
  valueFormatter?: (value: number) => string;
}
