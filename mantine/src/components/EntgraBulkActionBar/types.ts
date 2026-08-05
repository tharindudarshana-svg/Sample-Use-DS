import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraBulkAction {
  key?: string;
  label: ReactNode;
  icon?: EntgraIconType;
  onClick?: () => void;
  /** @default 'default' */
  tone?: 'default' | 'danger';
  disabled?: boolean;
}

export interface EntgraBulkActionBarProps extends EntgraPassthroughProps {
  /** Number of rows currently selected. `0` shows the idle header instead of the toolbar. */
  selectedCount: number;
  /** Actions scoped to the current selection — Export, Assign, Delete, etc. */
  actions?: EntgraBulkAction[];
  /** Renders a clear-selection affordance next to the count when set. */
  onClear?: () => void;
  /** Idle-state heading, shown when `selectedCount` is 0. */
  title?: ReactNode;
  /** Idle-state hint text on the right. */
  emptyHint?: ReactNode;
}
