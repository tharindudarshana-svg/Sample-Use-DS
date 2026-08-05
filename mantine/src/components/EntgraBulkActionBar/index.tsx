import React from 'react';
import { IconX } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraBulkActionBarProps } from './types';

/**
 * Sits where a table's header row normally goes. With no selection it shows
 * the plain title + hint; once rows are ticked it swaps to a contextual
 * toolbar scoped to the selection — count, actions, and a clear affordance.
 */
export function EntgraBulkActionBar({
  selectedCount,
  actions = [],
  onClear,
  title = 'Records',
  emptyHint = 'Select rows for bulk actions',
  className,
  style,
}: EntgraBulkActionBarProps) {
  if (selectedCount > 0) {
    return (
      <div className={cx(styles.bar, styles.barActive, className)} style={style}>
        <span className={styles.count}>{selectedCount} selected</span>
        {onClear && (
          <button type="button" className={styles.clearBtn} onClick={onClear} aria-label="Clear selection">
            <IconX size={12} stroke={2.6} />
          </button>
        )}
        <span className={styles.spacer} />
        {actions.map((action, i) => {
          const Icon = action.icon;
          return (
            <button
              key={action.key ?? i}
              type="button"
              className={cx(styles.actionBtn, action.tone === 'danger' && styles.actionBtnDanger)}
              onClick={action.onClick}
              disabled={action.disabled}
            >
              {Icon && <Icon size={14} />}
              {action.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cx(styles.bar, styles.barIdle, className)} style={style}>
      <div className={styles.title}>{title}</div>
      <span className={styles.hint}>{emptyHint}</span>
    </div>
  );
}
