import React from 'react';
import { EntgraChip } from '../EntgraChip';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraFilterSummaryBarProps } from './types';

/** A compact "Filters: [chips] … Matched N of total" bar summarizing the current query state. */
export function EntgraFilterSummaryBar({
  chips,
  onRemove,
  emptyLabel = 'None applied.',
  matched,
  total,
  className,
  style,
}: EntgraFilterSummaryBarProps) {
  return (
    <div className={cx(styles.bar, className)} style={style}>
      <span className={styles.label}>Filters:</span>
      {chips.map((c) => (
        <EntgraChip key={c.id} onRemove={() => onRemove(c.id)}>
          {c.label}
        </EntgraChip>
      ))}
      {chips.length === 0 && <span className={styles.empty}>{emptyLabel}</span>}
      <span className={styles.spacer} />
      {matched !== undefined && (
        <span className={styles.matched}>
          Matched <strong>{matched}</strong>
          {total !== undefined ? ` of ${total}` : ''}
        </span>
      )}
    </div>
  );
}

export default EntgraFilterSummaryBar;
