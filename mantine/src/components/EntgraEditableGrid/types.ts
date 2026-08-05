import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraEditableGridColumn<T = any> {
  key: string;
  header: string;
  /** @default 'left' */
  align?: 'left' | 'right';
  width?: number | string;
  /** Editable field type. Ignored when `compute` is set. @default 'text' */
  type?: 'text' | 'number';
  /** Marks the column read-only/derived (e.g. qty × unit price) and supplies its value. */
  compute?: (row: T) => number;
}

export interface EntgraEditableGridProps<T = any> extends EntgraPassthroughProps {
  columns: EntgraEditableGridColumn<T>[];
  /** Controlled rows. Each row needs a stable `id`. */
  rows?: T[];
  /** Uncontrolled initial rows, used when `rows` is omitted. */
  defaultRows?: T[];
  onRowsChange?: (rows: T[]) => void;
  /** Builds a row's editable fields (no `id`) for "Add line". Defaults to `''`/`0` per column type. */
  createRow?: () => Omit<T, 'id'>;
  /** Column whose values are summed into the totals row. @default the first `compute` column */
  totalKey?: string;
  /** @default 'Total' */
  totalLabel?: ReactNode;
  formatAmount?: (value: number) => string;
  /** @default 'Add line' */
  addLineLabel?: ReactNode;
  onAddLine?: () => void;
  onRemoveRow?: (id: string | number) => void;
  /** @default 'Remove line' */
  removeAriaLabel?: string;
}
