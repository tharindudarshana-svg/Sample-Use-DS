import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraGaugeChartProps, EntgraFunnelChartProps } from './types';

const ARC_RATIO = 96 / 180;
const MASK_RATIO = 132 / 180;

/**
 * Progress-to-goal as a half-circle arc, built from a conic-gradient (no
 * charting library). Pairs with `EntgraFunnelChart` for pipeline drop-off.
 */
export function EntgraGaugeChart({ title, value, valueLabel, caption, size = 180, className, style }: EntgraGaugeChartProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const stopPct = (clamped / 100) * 50;
  const maskSize = size * MASK_RATIO;
  const offset = (size - maskSize) / 2;
  const wrapHeight = size * ARC_RATIO;

  return (
    <div className={cx(styles.gaugeCard, className)} style={style}>
      {title && <div className={styles.title}>{title}</div>}
      <div className={styles.arcWrap} style={{ width: size, height: wrapHeight }}>
        <div
          className={styles.arc}
          style={{
            width: size,
            height: size,
            background: `conic-gradient(from 270deg, var(--entgra-accent) 0 ${stopPct}%, var(--entgra-ash-100) ${stopPct}% 50%, transparent 50%)`,
          }}
        />
        <div className={styles.mask} style={{ left: offset, top: offset, width: maskSize, height: maskSize }} />
        <div className={styles.readout}>
          <div className={styles.value}>{valueLabel ?? `${clamped}%`}</div>
          {caption && <div className={styles.caption}>{caption}</div>}
        </div>
      </div>
    </div>
  );
}

/** Drop-off across pipeline stages as tapering horizontal bars. */
export function EntgraFunnelChart({
  title,
  stages,
  valueFormatter = (v) => v.toLocaleString(),
  className,
  style,
}: EntgraFunnelChartProps) {
  const base = stages[0]?.value || 1;
  const n = stages.length;

  return (
    <div className={cx(styles.funnelCard, className)} style={style}>
      {title && <div className={styles.title}>{title}</div>}
      <div className={styles.stages}>
        {stages.map((stage, i) => {
          const widthPct = Math.max(8, Math.min(100, (stage.value / base) * 100));
          const opacity = n > 1 ? Math.max(0.15, 1 - i * (0.78 / (n - 1))) : 1;
          const tone = opacity >= 0.5 ? 'light' : 'dark';
          return (
            <div key={stage.label} className={styles.stage} style={{ width: `${widthPct}%` }}>
              <div className={styles.stageFill} style={{ opacity }} />
              <span className={styles.stageLabel} data-tone={tone}>
                {stage.label}
              </span>
              <span className={styles.stageValue} data-tone={tone}>
                {valueFormatter(stage.value)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default EntgraGaugeChart;
