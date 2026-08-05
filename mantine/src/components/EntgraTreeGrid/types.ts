import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraTreeGridNode<T = any> {
  id: string | number;
  data: T;
  children?: EntgraTreeGridNode<T>[];
}

export interface EntgraTreeGridColumn<T = any> {
  key: string;
  header: string;
  /** @default 'left' */
  align?: 'left' | 'right';
  width?: number | string;
  /** Cell content for this column. The first column also gets the disclosure caret + indentation. */
  render: (data: T, node: EntgraTreeGridNode<T>) => ReactNode;
}

export interface EntgraTreeGridProps<T = any> extends EntgraPassthroughProps {
  columns: EntgraTreeGridColumn<T>[];
  nodes: EntgraTreeGridNode<T>[];
  /** Uncontrolled initial expanded ids. Defaults to every branch node expanded. */
  defaultExpandedIds?: Array<string | number>;
  /** Controlled expanded ids. */
  expandedIds?: Array<string | number>;
  onExpandedChange?: (ids: Array<string | number>) => void;
  onRowClick?: (node: EntgraTreeGridNode<T>) => void;
  /** Indentation per depth level, in px. @default 24 */
  indent?: number;
}
