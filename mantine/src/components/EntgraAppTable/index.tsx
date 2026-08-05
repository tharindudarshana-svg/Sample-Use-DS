import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraAppTableProps } from './types';

/**
 * The base data table: neutral (ash, not accent) header row, generous row
 * height, right-aligned numbers, and a horizontal-scroll wrapper for narrow
 * viewports. Render status with `EntgraBadge` and row actions with quiet
 * secondary buttons from a column's `render`.
 */
export function EntgraAppTable<T = any>({
  columns,
  rows,
  rowKey,
  onRowClick,
  emptyMessage = 'No records to show.',
  className,
  style,
}: EntgraAppTableProps<T>) {
  return (
    <div className={cx(styles.wrapper, className)} style={style}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.headRow}>
            {columns.map((col) => (
              <th
                key={col.key}
                className={cx(styles.th, col.align === 'right' && styles.alignRight, col.align === 'center' && styles.alignCenter)}
                style={{ width: col.width }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className={styles.empty} colSpan={columns.length}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr
                key={rowKey ? rowKey(row, i) : i}
                className={cx(styles.row, onRowClick && styles.rowClickable)}
                onClick={onRowClick ? () => onRowClick(row, i) : undefined}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cx(
                      styles.td,
                      col.align === 'right' && styles.alignRight,
                      col.align === 'center' && styles.alignCenter,
                      col.mono && styles.mono,
                    )}
                  >
                    {col.render ? col.render(row, i) : (row as any)?.[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EntgraAppTable;
