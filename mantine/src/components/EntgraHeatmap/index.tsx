import React, { useMemo } from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraHeatmapProps } from './types';

const LEGEND_STEPS = [0.12, 0.4, 0.7, 1];

function sparseIndices(n: number, maxLabels = 5): Set<number> {
  if (n <= maxLabels) return new Set(Array.from({ length: n }, (_, i) => i));
  const idx = new Set<number>();
  for (let i = 0; i < maxLabels; i++) {
    idx.add(Math.round((i / (maxLabels - 1)) * (n - 1)));
  }
  return idx;
}

/**
 * Intensity across two dimensions (e.g. hour x weekday). Accent opacity
 * carries magnitude; a 4-step legend anchors the scale.
 */
export function EntgraHeatmap({
  title,
  data,
  xLabels,
  yLabels,
  legendLowLabel = 'Low',
  legendHighLabel = 'High',
  valueFormatter = (v) => String(v),
  className,
  style,
}: EntgraHeatmapProps) {
  const lookup = useMemo(() => {
    const map = new Map<string, number>();
    data.forEach((cell) => map.set(`${cell.x}|${cell.y}`, cell.value));
    return map;
  }, [data]);

  const { min, max } = useMemo(() => {
    if (data.length === 0) return { min: 0, max: 1 };
    const values = data.map((d) => d.value);
    return { min: Math.min(...values), max: Math.max(...values) };
  }, [data]);

  const opacityFor = (value: number | undefined) => {
    if (value === undefined) return 0;
    if (max === min) return 1;
    return 0.12 + ((value - min) / (max - min)) * 0.88;
  };

  const shownX = sparseIndices(xLabels.length);

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.head}>
        {title && <div className={styles.title}>{title}</div>}
        <div className={styles.legend}>
          {legendLowLabel}
          {LEGEND_STEPS.map((op) => (
            <span key={op} className={styles.legendSwatch} style={{ opacity: op }} />
          ))}
          {legendHighLabel}
        </div>
      </div>

      <div className={styles.grid}>
        {yLabels.map((y) => (
          <div key={y} className={styles.row}>
            <span className={styles.yLabel}>{y}</span>
            {xLabels.map((x) => {
              const value = lookup.get(`${x}|${y}`);
              return (
                <div
                  key={x}
                  className={styles.cell}
                  title={value !== undefined ? `${y} · ${x}: ${valueFormatter(value)}` : undefined}
                >
                  <div className={styles.cellFill} style={{ opacity: opacityFor(value) }} />
                </div>
              );
            })}
          </div>
        ))}
        <div className={styles.axisRow}>
          {xLabels.map((x, i) => (
            <span key={x} className={styles.axisLabel}>
              {shownX.has(i) ? x : ''}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EntgraHeatmap;
