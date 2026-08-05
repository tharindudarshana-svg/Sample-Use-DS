import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraListSection<T = any> {
  id?: string | number;
  header?: ReactNode;
  items: T[];
}

export interface EntgraListProps<T = any> extends EntgraPassthroughProps {
  /** Flat, ungrouped items. Ignored when `sections` is given. */
  items?: T[];
  /** Pre-grouped sections, each with its own header. Wins over `items`/`groupBy`. */
  sections?: EntgraListSection<T>[];
  /** Groups `items` by this key, preserving first-seen group order. */
  groupBy?: (item: T) => string;
  renderItem: (item: T, index: number) => ReactNode;
  getId?: (item: T, index: number) => string | number;
  onItemClick?: (item: T) => void;
}
