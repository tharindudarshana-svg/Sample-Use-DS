import React from 'react';
import { Progress, RingProgress, Loader } from '@mantine/core';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraProgressBarProps, EntgraProgressRingProps, EntgraSpinnerProps, EntgraProgressTone } from './types';

const TONE_VAR: Record<EntgraProgressTone, string> = {
  accent: 'var(--entgra-accent)',
  warning: 'var(--entgra-warning)',
  success: 'var(--entgra-success)',
  neutral: 'var(--entgra-ash-300)',
};

/** Linear bar for determinate tasks (complaint resolution, monthly quota, upload progress). */
export function EntgraProgressBar({
  value = 0,
  label,
  tone = 'accent',
  showValue = true,
  indeterminate = false,
  className,
  style,
}: EntgraProgressBarProps) {
  const color = indeterminate ? 'var(--entgra-ash-300)' : TONE_VAR[tone];
  return (
    <div className={className} style={style}>
      {(label || showValue) && (
        <div className={styles.barHeader}>
          {label && <span className={styles.barLabel}>{label}</span>}
          {showValue && <span className={styles.barValue} style={{ color: indeterminate ? 'var(--entgra-ash-400)' : color }}>{indeterminate ? '…' : `${value}%`}</span>}
        </div>
      )}
      <Progress value={indeterminate ? 38 : value} color={color} size={8} radius="xl" className={styles.track} />
    </div>
  );
}

/** Compact ring for dashboard summaries — progress-to-goal in one glance. */
export function EntgraProgressRing({ value, size = 104, thickness = 10, label, caption, className, style }: EntgraProgressRingProps) {
  return (
    <RingProgress
      size={size}
      thickness={thickness}
      sections={[{ value, color: 'var(--entgra-accent)' }]}
      rootColor="var(--entgra-ash-100)"
      className={className}
      style={style}
      label={
        <div className={styles.ringCenter}>
          <span className={styles.ringValue}>{label ?? `${value}%`}</span>
          {caption && <span className={styles.ringCaption}>{caption}</span>}
        </div>
      }
    />
  );
}

/** Indeterminate wait indicator. */
export function EntgraSpinner({ size = 36, color = 'var(--entgra-accent)', className, style }: EntgraSpinnerProps) {
  return <Loader type="oval" size={size} color={color} className={className} style={style} />;
}

export default EntgraProgressBar;
