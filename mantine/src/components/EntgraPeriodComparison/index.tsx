import React, { useState } from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraPeriodComparisonProps } from './types';

const DEFAULT_RANGES = [
  { value: 'month', label: 'Month' },
  { value: 'quarter', label: 'Quarter' },
  { value: 'year', label: 'Year' },
];

/**
 * Period-over-period framing — a range selector, this-vs-last values, and
 * the variance called out with a delta badge. Green marks the favorable
 * direction and red the adverse one, regardless of which way the metric
 * itself moves (set via `favorable`) — the same convention as the KPI tile.
 */
export function EntgraPeriodComparison({
  title,
  ranges = DEFAULT_RANGES,
  activeRange,
  defaultActiveRange,
  onRangeChange,
  currentLabel = 'This period',
  currentValue,
  currentPercent = 100,
  previousLabel = 'Last period',
  previousValue,
  previousPercent = 100,
  varianceLabel = 'Variance',
  variancePercent,
  varianceCaption,
  favorable = 'increase',
  className,
  style,
}: EntgraPeriodComparisonProps) {
  const [inner, setInner] = useState(defaultActiveRange ?? ranges[0]?.value ?? '');
  const range = activeRange ?? inner;
  const setRange = (v: string) => {
    if (activeRange === undefined) setInner(v);
    onRangeChange?.(v);
  };

  const isFavorable = favorable === 'increase' ? variancePercent >= 0 : variancePercent <= 0;
  const sign = variancePercent > 0 ? '+' : variancePercent < 0 ? '' : '+';

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.head}>
        {title && <div className={styles.title}>{title}</div>}
        <div className={styles.segmentGroup}>
          {ranges.map((r) => (
            <button
              key={String(r.value)}
              type="button"
              className={cx(styles.segmentBtn, r.value === range && styles.segmentBtnActive)}
              onClick={() => setRange(String(r.value))}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        <div>
          <div className={styles.colLabel}>{currentLabel}</div>
          <div className={styles.colValue}>{currentValue}</div>
          <div className={styles.track}>
            <div className={cx(styles.fill, styles.fillCurrent)} style={{ width: `${currentPercent}%` }} />
          </div>
        </div>
        <div>
          <div className={styles.colLabel}>{previousLabel}</div>
          <div className={cx(styles.colValue, styles.colValueMuted)}>{previousValue}</div>
          <div className={styles.track}>
            <div className={cx(styles.fill, styles.fillPrevious)} style={{ width: `${previousPercent}%` }} />
          </div>
        </div>
        <div>
          <div className={styles.colLabel}>{varianceLabel}</div>
          <div className={cx(styles.colValue, isFavorable ? styles.colValuePositive : styles.colValueNegative)}>
            {sign}
            {variancePercent}%
          </div>
          {varianceCaption && <div className={styles.varianceCaption}>{varianceCaption}</div>}
        </div>
      </div>
    </div>
  );
}

export default EntgraPeriodComparison;
