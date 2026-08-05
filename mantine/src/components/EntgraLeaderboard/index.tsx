import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraLeaderboardProps } from './types';

function opacityForRank(index: number): number {
  if (index === 0) return 1;
  return Math.max(0.2, 0.55 - (index - 1) * 0.1);
}

/**
 * A ranked list where a proportional bar encodes the value — regions by
 * collection, officers by resolved complaints. Rank, label, bar, and figure
 * in one scannable row.
 */
export function EntgraLeaderboard({
  title,
  caption,
  entries,
  valueFormatter = (v) => v.toLocaleString(),
  className,
  style,
}: EntgraLeaderboardProps) {
  const max = Math.max(1, ...entries.map((e) => e.value));

  return (
    <div className={cx(styles.card, className)} style={style}>
      {(title || caption) && (
        <div className={styles.head}>
          {title && <div className={styles.title}>{title}</div>}
          {caption && <span className={styles.caption}>{caption}</span>}
        </div>
      )}
      <div className={styles.rows}>
        {entries.map((entry, i) => {
          const widthPct = Math.max(4, (entry.value / max) * 100);
          return (
            <div key={entry.id ?? i} className={styles.row}>
              <span className={cx(styles.rank, i === 0 && styles.rankFirst)}>{i + 1}</span>
              <span className={styles.label}>{entry.label}</span>
              <div className={styles.track}>
                <div className={styles.fill} style={{ width: `${widthPct}%`, opacity: opacityForRank(i) }} />
              </div>
              <span className={styles.value}>{entry.formattedValue ?? valueFormatter(entry.value)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default EntgraLeaderboard;
