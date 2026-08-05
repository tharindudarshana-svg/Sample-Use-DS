import React, { useState } from 'react';
import { IconChevronRight, IconFolder } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraTreeMenuProps, EntgraTreeNode } from './types';

interface RowProps {
  node: EntgraTreeNode;
  depth: number;
  expanded: Set<string>;
  selectedId?: string;
  toggle: (id: string) => void;
  select: (node: EntgraTreeNode) => void;
}

function TreeRow({ node, depth, expanded, selectedId, toggle, select }: RowProps) {
  const hasChildren = !!node.children && node.children.length > 0;
  const isExpanded = expanded.has(node.id);

  if (!hasChildren) {
    return (
      <div
        role="treeitem"
        aria-selected={selectedId === node.id}
        className={cx(styles.leaf, selectedId === node.id && styles.leafSelected)}
        style={{ paddingLeft: 11 + depth * 22 + 25 }}
        onClick={() => select(node)}
      >
        <span className={styles.leafDot} />
        {node.label}
      </div>
    );
  }

  return (
    <div role="treeitem" aria-expanded={isExpanded}>
      <div
        className={styles.branch}
        style={{ paddingLeft: 11 + depth * 22 }}
        onClick={() => toggle(node.id)}
      >
        <IconChevronRight size={14} className={cx(styles.chevron, isExpanded && styles.chevronOpen)} />
        <IconFolder size={16} className={styles.folderIcon} />
        {node.label}
      </div>
      {isExpanded && (
        <div className={styles.children}>
          {node.children!.map((child) => (
            <TreeRow
              key={child.id}
              node={child}
              depth={depth + 1}
              expanded={expanded}
              selectedId={selectedId}
              toggle={toggle}
              select={select}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Nested, expandable navigation for hierarchical structures — regions, org
 * units, categories. Click a parent to expand its children; supports
 * arbitrary depth via the recursive `EntgraTreeNode` shape.
 */
export function EntgraTreeMenu({
  data,
  expandedIds,
  defaultExpandedIds = [],
  onExpandedChange,
  selectedId,
  defaultSelectedId,
  onSelect,
  className,
  style,
}: EntgraTreeMenuProps) {
  const [innerExpanded, setInnerExpanded] = useState<string[]>(defaultExpandedIds);
  const [innerSelected, setInnerSelected] = useState<string | undefined>(defaultSelectedId);

  const expandedList = expandedIds ?? innerExpanded;
  const expandedSet = new Set(expandedList);
  const currentSelected = selectedId ?? innerSelected;

  const toggle = (id: string) => {
    const next = expandedSet.has(id) ? expandedList.filter((x) => x !== id) : [...expandedList, id];
    if (expandedIds === undefined) setInnerExpanded(next);
    onExpandedChange?.(next);
  };

  const select = (node: EntgraTreeNode) => {
    if (selectedId === undefined) setInnerSelected(node.id);
    onSelect?.(node);
  };

  return (
    <div role="tree" className={cx(styles.tree, className)} style={style}>
      {data.map((node) => (
        <TreeRow key={node.id} node={node} depth={0} expanded={expandedSet} selectedId={currentSelected} toggle={toggle} select={select} />
      ))}
    </div>
  );
}

export default EntgraTreeMenu;
