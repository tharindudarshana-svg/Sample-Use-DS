import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraBulletChartProps, EntgraBulletMeasure, EntgraBulletTone } from './types';

const TONE_VAR: Record<EntgraBulletTone, string> = {
  accent: 'var(--entgra-accent)',
  success: 'var(--entgra-success)',
  warning: 'var(--entgra-warning)',
  danger: 'var(--entgra-danger)',
};

function Bullet({ label, value, target, max, valueLabel, targetLabel, tone = 'accent', bands = [60, 85, 100] }: EntgraBulletMeasure) {
  const scaleMax = max ?? Math.max(value, target, 1);
  const fillPct = Math.max(0, Math.min(100, (value / scaleMax) * 100));
  const targetPct = Math.max(0, Math.min(100, (target / scaleMax) * 100));
  const [b1, b2, b3] = bands;

  return (
    <div>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        <span className={styles.figures}>
          {valueLabel ?? value.toLocaleString()} / <strong className={styles.target}>{targetLabel ?? `${target.toLocaleString()} target`}</strong>
        </span>
      </div>
      <div
        className={styles.track}
        style={{
          background: `linear-gradient(90deg, var(--entgra-ash-50) 0 ${b1}%, var(--entgra-ash-100) ${b1}% ${b2}%, var(--entgra-ash-200) ${b2}% ${b3}%)`,
        }}
      >
        <div className={styles.fill} style={{ width: `${fillPct}%`, background: TONE_VAR[tone] }} />
        <div className={styles.targetMarker} style={{ left: `${targetPct}%` }} />
      </div>
    </div>
  );
}

/**
 * Actual-vs-target in one compact horizontal bar — a measure bar, a target
 * marker, and qualitative poor/satisfactory/good bands behind it. The
 * honest alternative to `EntgraGaugeChart` when space is tight.
 */
export function EntgraBulletChart({ measures, className, style }: EntgraBulletChartProps) {
  return (
    <div className={cx(styles.card, className)} style={style}>
      {measures.map((m, i) => (
        <Bullet key={m.id ?? i} {...m} />
      ))}
    </div>
  );
}

export default EntgraBulletChart;
