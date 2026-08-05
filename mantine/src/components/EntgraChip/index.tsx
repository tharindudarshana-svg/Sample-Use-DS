import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraChipProps, EntgraTagProps } from './types';

/** Removable pill reflecting active query state (a chosen filter, a saved search). Renders a × button when `onRemove` is passed. */
export function EntgraChip({ children, onRemove, tone = 'accent', icon: Icon, className, style }: EntgraChipProps) {
  return (
    <span className={cx(styles.chip, styles[tone], !onRemove && styles.noRemove, className)} style={style}>
      {Icon && <Icon size={12} />}
      {children}
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label="remove" className={styles.remove}>
          ✕
        </button>
      )}
    </span>
  );
}

/** Static, non-removable label for a record attribute (e.g. "Solar", "Residential"). */
export function EntgraTag({ children, className, style }: EntgraTagProps) {
  return (
    <span className={cx(styles.tag, className)} style={style}>
      {children}
    </span>
  );
}

export default EntgraChip;
