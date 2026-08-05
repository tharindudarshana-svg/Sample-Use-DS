import React from 'react';
import { IconArrowUpRight, IconArrowDownRight } from '@tabler/icons-react';
import { EntgraTooltip } from '../EntgraTooltip';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraKpiTileProps, EntgraKpiGridProps } from './types';

const RATIO_TONE_VAR: Record<NonNullable<EntgraKpiTileProps['ratioTone']>, string> = {
  danger: 'var(--entgra-danger)',
  warning: 'var(--entgra-warning)',
  success: 'var(--entgra-success)',
  accent: 'var(--entgra-accent)',
};

function Sparkline({ data, tone }: { data: number[]; tone: 'positive' | 'negative' | 'neutral' }) {
  if (data.length < 2) return null;
  const w = 56;
  const h = 22;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const step = w / (data.length - 1);
  const points = data.map((v, i) => `${i * step},${h - ((v - min) / span) * h}`).join(' ');
  const color = tone === 'positive' ? 'var(--entgra-success)' : tone === 'negative' ? 'var(--entgra-danger)' : 'var(--entgra-accent)';
  return (
    <svg className={styles.sparkline} viewBox={`0 0 ${w} ${h}`} width={w} height={h} preserveAspectRatio="none" aria-hidden="true">
      <polyline points={points} fill="none" stroke={color} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Dashboard KPI metric tile: a soft icon square, an optional top-right
 * indicator (trend pill / ratio bar / percentage / date range / none), one
 * large number, and a caption that can carry a "View →" link.
 */
export function EntgraKpiTile({
  label,
  value,
  unit,
  delta,
  deltaTone = 'neutral',
  icon: Icon,
  accent = 'blue',
  helpText,
  index = 0,
  badgeVariant,
  ratioLabel,
  ratioPercent = 0,
  ratioTone = 'danger',
  dateRangeFrom,
  dateRangeTo,
  dateRangeFromLabel = 'From',
  dateRangeToLabel = 'To',
  viewHref,
  viewLabel = 'View →',
  onViewClick,
  sparklineData,
  className,
  style,
}: EntgraKpiTileProps) {
  const variant: 'trend' | 'ratio' | 'percentage' | 'dateRange' | 'none' = badgeVariant ?? (delta !== undefined ? 'trend' : 'none');

  const tile = (
    <div
      className={cx(styles.tile, className)}
      style={{ ...style, animationDelay: `${index * 40}ms` }}
      tabIndex={helpText ? 0 : undefined}
    >
      <div className={styles.head}>
        <div className={cx(styles.iconSq, styles[`accent-${accent}`])}>{Icon && <Icon size={16} />}</div>

        {variant === 'trend' && delta !== undefined && (
          <span className={cx(styles.trendPill, styles[`tone-${deltaTone}`])}>
            {deltaTone === 'positive' && <IconArrowUpRight size={12} stroke={2.6} />}
            {deltaTone === 'negative' && <IconArrowDownRight size={12} stroke={2.6} />}
            {delta}
          </span>
        )}

        {variant === 'ratio' && (
          <div className={styles.ratio}>
            <div className={styles.ratioLabel}>{ratioLabel}</div>
            <div className={styles.ratioTrack}>
              <div
                className={styles.ratioFill}
                style={{ width: `${Math.max(0, Math.min(100, ratioPercent))}%`, background: RATIO_TONE_VAR[ratioTone] }}
              />
            </div>
          </div>
        )}

        {variant === 'percentage' && <span className={styles.plainPercent}>{delta}</span>}

        {variant === 'dateRange' && (
          <div className={styles.dateRange}>
            {dateRangeFromLabel} {dateRangeFrom}
            <br />
            {dateRangeToLabel}&nbsp;&nbsp;&nbsp;{dateRangeTo}
          </div>
        )}
      </div>

      <div className={styles.valueRow}>
        <div className={styles.value}>
          {value}
          {unit && <span className={styles.unit}>{unit}</span>}
        </div>
        {sparklineData && sparklineData.length > 1 && <Sparkline data={sparklineData} tone={deltaTone} />}
      </div>

      <div className={styles.caption}>
        <span className={styles.label}>{label}</span>
        {(viewHref || onViewClick) && (
          <a
            href={viewHref ?? '#'}
            className={styles.viewLink}
            onClick={(e) => {
              if (onViewClick) {
                if (!viewHref) e.preventDefault();
                onViewClick();
              }
            }}
          >
            {viewLabel}
          </a>
        )}
      </div>
    </div>
  );

  if (!helpText) return tile;
  return (
    <EntgraTooltip label={helpText} position="top">
      {tile}
    </EntgraTooltip>
  );
}

/** Responsive auto-fit grid (or single-column stack) wrapper for `EntgraKpiTile`s. */
export function EntgraKpiGrid({ children, layout = 'grid', stretch = false, className }: EntgraKpiGridProps) {
  return (
    <div className={cx(styles.grid, layout === 'column' && styles.gridColumn, stretch && styles.gridStretch, className)}>
      {children}
    </div>
  );
}

export default EntgraKpiTile;
