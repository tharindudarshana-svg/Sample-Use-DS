import React, { useMemo, useState } from 'react';
import { IconChevronDown } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraTreeGridNode, EntgraTreeGridProps } from './types';

function collectBranchIds<T>(nodes: EntgraTreeGridNode<T>[], acc: Array<string | number> = []): Array<string | number> {
  nodes.forEach((node) => {
    if (node.children && node.children.length > 0) {
      acc.push(node.id);
      collectBranchIds(node.children, acc);
    }
  });
  return acc;
}

interface FlatRow<T> {
  node: EntgraTreeGridNode<T>;
  depth: number;
  hasChildren: boolean;
}

function flatten<T>(nodes: EntgraTreeGridNode<T>[], depth: number, expanded: Set<string | number>, acc: FlatRow<T>[]): FlatRow<T>[] {
  nodes.forEach((node) => {
    const hasChildren = !!node.children && node.children.length > 0;
    acc.push({ node, depth, hasChildren });
    if (hasChildren && expanded.has(node.id)) {
      flatten(node.children as EntgraTreeGridNode<T>[], depth + 1, expanded, acc);
    }
  });
  return acc;
}

/**
 * A table whose first column nests — chart of accounts, BOM, org structure.
 * Indentation plus a disclosure caret show hierarchy while every other
 * column stays aligned across rows regardless of depth.
 */
export function EntgraTreeGrid<T = any>({
  columns,
  nodes,
  defaultExpandedIds,
  expandedIds,
  onExpandedChange,
  onRowClick,
  indent = 24,
  className,
  style,
}: EntgraTreeGridProps<T>) {
  const allBranchIds = useMemo(() => collectBranchIds(nodes), [nodes]);
  const [innerExpanded, setInnerExpanded] = useState<Array<string | number>>(defaultExpandedIds ?? allBranchIds);

  const expandedList = expandedIds ?? innerExpanded;
  const expandedSet = useMemo(() => new Set(expandedList), [expandedList]);

  const toggle = (id: string | number) => {
    const next = expandedSet.has(id) ? expandedList.filter((x) => x !== id) : [...expandedList, id];
    if (expandedIds === undefined) setInnerExpanded(next);
    onExpandedChange?.(next);
  };

  const rows = useMemo(() => flatten(nodes, 0, expandedSet, []), [nodes, expandedSet]);

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.headRow}>
              {columns.map((c) => (
                <th key={c.key} className={styles.th} style={{ width: c.width, textAlign: c.align ?? 'left' }}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ node, depth, hasChildren }) => (
              <tr
                key={node.id}
                className={cx(styles.row, hasChildren && styles.rowBranch)}
                onClick={() => {
                  if (hasChildren) toggle(node.id);
                  onRowClick?.(node);
                }}
              >
                {columns.map((c, colIndex) => {
                  const content = c.render(node.data, node);
                  if (colIndex !== 0) {
                    return (
                      <td key={c.key} className={styles.td} style={{ textAlign: c.align ?? 'left' }}>
                        {content}
                      </td>
                    );
                  }
                  return (
                    <td key={c.key} className={styles.td} style={{ paddingLeft: 18 + depth * indent }}>
                      <span className={cx(styles.label, hasChildren && styles.labelBranch)}>
                        {hasChildren ? (
                          <IconChevronDown size={14} stroke={2.4} className={cx(styles.caret, !expandedSet.has(node.id) && styles.caretCollapsed)} />
                        ) : (
                          <span className={styles.caretSpacer} />
                        )}
                        {content}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EntgraTreeGrid;
