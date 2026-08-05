import React, { useState } from 'react';
import { TextInput, NumberInput } from '@mantine/core';
import { IconPlus, IconTrash } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraEditableGridColumn, EntgraEditableGridProps } from './types';

let seq = 0;
const nextId = () => `row-${Date.now().toString(36)}-${seq++}`;

const defaultFormatAmount = (value: number) =>
  (Number.isFinite(value) ? value : 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function defaultCreateRow<T>(columns: EntgraEditableGridColumn<T>[]): Record<string, any> {
  const row: Record<string, any> = {};
  columns.forEach((c) => {
    if (!c.compute) row[c.key] = c.type === 'number' ? 0 : '';
  });
  return row;
}

/**
 * Inline-edit rows for line items (invoice lines, purchase orders, meter
 * entries). Cells are editable in place, computed columns (e.g. amount)
 * recompute as you type, and the totals row sums the running total.
 */
export function EntgraEditableGrid<T extends { id: string | number } = any>({
  columns,
  rows,
  defaultRows = [],
  onRowsChange,
  createRow,
  totalKey,
  totalLabel = 'Total',
  formatAmount = defaultFormatAmount,
  addLineLabel = 'Add line',
  onAddLine,
  onRemoveRow,
  removeAriaLabel = 'Remove line',
  className,
  style,
}: EntgraEditableGridProps<T>) {
  const [innerRows, setInnerRows] = useState<T[]>(defaultRows);
  const data = rows ?? innerRows;
  const setData = (next: T[]) => {
    if (rows === undefined) setInnerRows(next);
    onRowsChange?.(next);
  };

  const computeKey = totalKey ?? columns.find((c) => c.compute)?.key;
  const computeCol = columns.find((c) => c.key === computeKey);

  const updateCell = (id: string | number, key: string, value: string | number) => {
    setData(data.map((row: any) => (row.id === id ? { ...row, [key]: value } : row)));
  };

  const addLine = () => {
    if (onAddLine) {
      onAddLine();
      return;
    }
    const fields = createRow ? createRow() : defaultCreateRow(columns);
    setData([...data, { id: nextId(), ...fields } as unknown as T]);
  };

  const removeRow = (id: string | number) => {
    setData(data.filter((row: any) => row.id !== id));
    onRemoveRow?.(id);
  };

  const total = computeCol ? data.reduce((sum: number, row: any) => sum + (computeCol.compute?.(row) ?? 0), 0) : 0;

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
              <th className={styles.th} style={{ width: 52 }} />
            </tr>
          </thead>
          <tbody>
            {data.map((row: any) => (
              <tr key={row.id} className={styles.row}>
                {columns.map((c) => (
                  <td key={c.key} className={styles.td} style={{ textAlign: c.align ?? 'left' }}>
                    {c.compute ? (
                      <span className={cx(styles.computedValue, c.align === 'right' && styles.numeric)}>
                        {formatAmount(c.compute(row))}
                      </span>
                    ) : c.type === 'number' ? (
                      <NumberInput
                        value={row[c.key]}
                        onChange={(v) => updateCell(row.id, c.key, typeof v === 'number' ? v : 0)}
                        variant="unstyled"
                        hideControls
                        classNames={{ input: cx(styles.cellInput, styles.numeric) }}
                      />
                    ) : (
                      <TextInput
                        value={row[c.key]}
                        onChange={(e) => updateCell(row.id, c.key, e.currentTarget.value)}
                        variant="unstyled"
                        classNames={{ input: styles.cellInput }}
                      />
                    )}
                  </td>
                ))}
                <td className={cx(styles.td, styles.removeCell)}>
                  <button type="button" aria-label={removeAriaLabel} className={styles.removeBtn} onClick={() => removeRow(row.id)}>
                    <IconTrash size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className={styles.addRow}>
              <td colSpan={columns.length + 1} className={styles.addCell}>
                <button type="button" className={styles.addLineBtn} onClick={addLine}>
                  <IconPlus size={14} stroke={2.4} />
                  {addLineLabel}
                </button>
              </td>
            </tr>
            <tr className={styles.totalRow}>
              <td colSpan={Math.max(columns.length - 1, 1)} className={styles.totalLabel}>
                {totalLabel}
              </td>
              <td className={styles.totalValue}>{formatAmount(total)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default EntgraEditableGrid;
