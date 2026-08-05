import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraAppTableColumn<T = any> {
  key: string;
  header: ReactNode;
  /** @default 'left' */
  align?: 'left' | 'right' | 'center';
  width?: number | string;
  /** Custom cell renderer. Defaults to `row[key]`. Compose with `EntgraBadge` for status columns. */
  render?: (row: T, rowIndex: number) => ReactNode;
  /** Renders the cell in the monospace font (IDs, codes). @default false */
  mono?: boolean;
}

export interface EntgraAppTableProps<T = any> extends EntgraPassthroughProps {
  columns: EntgraAppTableColumn<T>[];
  rows: T[];
  /** @default (row, index) => index */
  rowKey?: (row: T, index: number) => string | number;
  onRowClick?: (row: T, index: number) => void;
  /** Shown in place of the body when `rows` is empty. */
  emptyMessage?: ReactNode;
}
