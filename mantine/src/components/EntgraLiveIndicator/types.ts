import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraLiveIndicatorProps extends EntgraPassthroughProps {
  /** @default 'Live' */
  label?: ReactNode;
  /** When false, renders a static muted dot instead of the pulsing green one. @default true */
  active?: boolean;
}

export interface EntgraDataFreshnessProps extends EntgraPassthroughProps {
  /** Preformatted freshness text, e.g. "Updated 4 min ago". Takes priority over `updatedAt`. */
  label?: ReactNode;
  /** Timestamp to compute "Updated Xm ago" from when `label` isn't passed. */
  updatedAt?: Date | number;
  onRefresh?: () => void;
  /** Spins the refresh icon while true. */
  refreshing?: boolean;
  /** @default 'Refresh' */
  refreshLabel?: string;
  /** @default true (shown whenever `onRefresh` is passed) */
  showRefreshButton?: boolean;
}
