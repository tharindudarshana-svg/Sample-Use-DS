import React, { useState } from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraDatamodeSelectorProps, EntgraDatamodeValue } from './types';

const DEFAULT_MODES: { value: EntgraDatamodeValue; label: string }[] = [
  { value: 'live', label: 'Live' },
  { value: 'daily', label: 'Daily' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
  { value: 'range', label: 'Range' },
];

const DEFAULT_CAPTIONS: Record<EntgraDatamodeValue, string> = {
  live: 'Streaming — updates continuously',
  daily: 'Daily rollup',
  monthly: 'Monthly rollup',
  yearly: 'Yearly rollup',
  range: 'Custom range',
};

function useUncontrolled<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void): [T, (v: T) => void] {
  const [inner, setInner] = useState(defaultValue);
  const current = value !== undefined ? value : inner;
  const set = (v: T) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
  };
  return [current, set];
}

/**
 * The Live/Daily/Monthly/Yearly/Range mode toggle every dashboard header
 * needs. Live pulses to signal streaming data; the other modes are static
 * snapshots. Range reveals two native date inputs.
 */
export function EntgraDatamodeSelector({
  value,
  defaultValue,
  onChange,
  modes = DEFAULT_MODES,
  caption,
  captions,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  className,
  style,
}: EntgraDatamodeSelectorProps) {
  const [mode, setMode] = useUncontrolled<EntgraDatamodeValue>(value, defaultValue ?? modes[0]?.value ?? 'live', onChange);
  const [start, setStart] = useUncontrolled(startDate, '', onStartDateChange);
  const [end, setEnd] = useUncontrolled(endDate, '', onEndDateChange);

  const effectiveCaption = caption ?? captions?.[mode] ?? DEFAULT_CAPTIONS[mode];

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.row}>
        <div className={styles.segmentGroup}>
          {modes.map((m) => (
            <button
              key={m.value}
              type="button"
              className={cx(styles.segmentBtn, m.value === mode && styles.segmentBtnActive)}
              onClick={() => setMode(m.value)}
            >
              {m.value === 'live' && <span className={styles.liveDot} />}
              {m.label}
            </button>
          ))}
        </div>

        {mode === 'range' && (
          <div className={styles.rangeRow}>
            <input type="date" className={styles.dateInput} value={start} onChange={(e) => setStart(e.currentTarget.value)} />
            <span className={styles.rangeSep}>to</span>
            <input type="date" className={styles.dateInput} value={end} onChange={(e) => setEnd(e.currentTarget.value)} />
          </div>
        )}

        {effectiveCaption && <span className={styles.caption}>{effectiveCaption}</span>}
      </div>
    </div>
  );
}

export default EntgraDatamodeSelector;
