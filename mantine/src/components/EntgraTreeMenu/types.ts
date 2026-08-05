import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraTreeNode {
  id: string;
  label: string;
  /** Nested nodes at arbitrary depth. Omit/empty for a leaf. */
  children?: EntgraTreeNode[];
}

export interface EntgraTreeMenuProps extends EntgraPassthroughProps {
  data: EntgraTreeNode[];

  expandedIds?: string[];
  defaultExpandedIds?: string[];
  onExpandedChange?: (ids: string[]) => void;

  selectedId?: string;
  defaultSelectedId?: string;
  /** Fires when a leaf (a node with no children) is clicked. */
  onSelect?: (node: EntgraTreeNode) => void;
}
