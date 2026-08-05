import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraChartCardProps } from './types';

const SUPPORTING_ASH = ['var(--entgra-ash-300)', 'var(--entgra-ash-200)', 'var(--entgra-ash-400)'];
const VIEW_W = 720;
const GRIDLINES = 4;

function scalePoints(data: number[], w: number, h: number, min: number, max: number) {
  const span = max - min || 1;
  const padX = 20;
  const usableW = w - padX * 2;
  const step = data.length > 1 ? usableW / (data.length - 1) : 0;
  return data.map((v, i) => {
    const x = padX + i * step;
    const y = h - ((v - min) / span) * (h - 20) - 10;
    return { x, y };
  });
}

function BarChart({ labels = [], data = [], height = 170, highlightIndex }: EntgraChartCardProps) {
  const max = Math.max(...data, 1);
  const hi = highlightIndex ?? data.length - 1;
  return (
    <div className={styles.barRow} style={{ height }}>
      {data.map((v, i) => (
        <div key={i} className={styles.barCol}>
          <div
            className={cx(styles.bar, i === hi && styles.barHighlight)}
            style={{ height: `${Math.max(2, (v / max) * 100)}%` }}
          />
          <span className={cx(styles.barLabel, i === hi && styles.barLabelActive)}>{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

function LineChart({ series = [], height = 200, legend = true }: EntgraChartCardProps) {
  const allValues = series.flatMap((s) => s.data);
  const min = Math.min(...allValues, 0);
  const max = Math.max(...allValues, 1);
  const namedSeries = series.filter((s) => s.name);

  return (
    <>
      {legend && namedSeries.length > 0 && (
        <div className={styles.legend}>
          {namedSeries.map((s, i) => (
            <span key={i} className={styles.legendItem}>
              <span
                className={styles.legendSwatch}
                style={{ background: s.highlight ? 'var(--entgra-accent)' : SUPPORTING_ASH[i % SUPPORTING_ASH.length] }}
              />
              {s.name}
            </span>
          ))}
        </div>
      )}
      <svg viewBox={`0 0 ${VIEW_W} ${height}`} preserveAspectRatio="none" className={styles.svg} style={{ height }}>
        {Array.from({ length: GRIDLINES }).map((_, i) => {
          const y = ((i + 1) / (GRIDLINES + 1)) * height;
          return <line key={i} x1={0} y1={y} x2={VIEW_W} y2={y} className={styles.gridline} />;
        })}
        {series.map((s, si) => {
          const pts = scalePoints(s.data, VIEW_W, height, min, max);
          const pointsAttr = pts.map((p) => `${p.x},${p.y}`).join(' ');
          const color = s.highlight ? 'var(--entgra-accent)' : SUPPORTING_ASH[si % SUPPORTING_ASH.length];
          const last = pts[pts.length - 1];
          return (
            <g key={si}>
              {s.highlight && (
                <polygon
                  points={`${pointsAttr} ${last?.x ?? 0},${height} ${pts[0]?.x ?? 0},${height}`}
                  fill="var(--entgra-accent)"
                  opacity={0.06}
                />
              )}
              <polyline
                points={pointsAttr}
                fill="none"
                stroke={color}
                strokeWidth={s.highlight ? 3 : 2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {s.highlight && last && <circle cx={last.x} cy={last.y} r={5} fill="#fff" stroke="var(--entgra-accent)" strokeWidth={3} />}
            </g>
          );
        })}
      </svg>
    </>
  );
}

/**
 * Chart panel shell: accent-highlighted series, ash-ramp supporting series,
 * barely-there gridlines. A simple inline SVG line/bar chart primitive — not
 * a full charting engine — wrapped in `EntgraCard`-like chrome.
 */
export function EntgraChartCard({
  title,
  subtitle,
  type = 'bar',
  labels,
  data,
  highlightIndex,
  series,
  height,
  legend = true,
  className,
  style,
}: EntgraChartCardProps) {
  return (
    <div className={cx(styles.card, className)} style={style}>
      {(title || subtitle) && (
        <div className={styles.head}>
          {title && <div className={styles.title}>{title}</div>}
          {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
        </div>
      )}
      {type === 'bar' ? (
        <BarChart labels={labels} data={data} height={height ?? 170} highlightIndex={highlightIndex} />
      ) : (
        <LineChart series={series} height={height ?? 200} legend={legend} />
      )}
    </div>
  );
}

export default EntgraChartCard;
