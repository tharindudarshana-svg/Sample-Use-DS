import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraNotificationItem {
  id: string;
  /** Rendered as the first line; pass a `<strong>` fragment for a bolded lead-in like the source ("**Payment received** — LKR 4,165 …"). */
  message: ReactNode;
  timestamp: string;
  /** Unmarked notifications get an accent dot and a tinted row. @default false */
  read?: boolean;
  /** Matched against a filter pill's `value` (besides the built-in `'all'`/`'unread'`). e.g. `'mention'`. */
  type?: string;
}

export interface EntgraNotificationFilterOption {
  value: string;
  label: string;
}

export interface EntgraNotificationInboxProps extends EntgraPassthroughProps {
  notifications: EntgraNotificationItem[];
  /** @default [{value:'all',label:'All'},{value:'unread',label:'Unread'},{value:'mentions',label:'Mentions'}] */
  filters?: EntgraNotificationFilterOption[];
  activeFilter?: string;
  defaultActiveFilter?: string;
  onFilterChange?: (value: string) => void;
  onMarkAllRead?: () => void;
  onNotificationClick?: (id: string) => void;
  title?: string;
  markAllLabel?: string;
  emptyMessage?: string;
}
