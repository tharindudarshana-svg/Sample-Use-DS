import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraDetailViewProps } from './types';

/**
 * Read-only key–value layout for record summaries. Labels are muted and
 * consistent width; values sit in a scannable column, grouped under
 * uppercase section headers.
 */
export function EntgraDetailView({ sections, className, style }: EntgraDetailViewProps) {
  return (
    <div className={cx(styles.card, className)} style={style}>
      {sections.map((section, i) => (
        <div key={i} className={styles.section}>
          <div className={styles.sectionTitle}>{section.title}</div>
          <div className={styles.grid}>
            {section.rows.map((row, ri) => (
              <div key={ri} style={{ gridColumn: row.span && row.span > 1 ? `span ${row.span}` : undefined }}>
                <div className={styles.label}>{row.label}</div>
                <div className={cx(styles.value, row.mono && styles.valueMono)}>{row.value}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default EntgraDetailView;
