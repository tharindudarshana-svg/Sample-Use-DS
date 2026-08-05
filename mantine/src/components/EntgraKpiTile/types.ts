import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraKpiDeltaTone = 'positive' | 'negative' | 'neutral';
export type EntgraKpiAccent = 'blue' | 'green' | 'amber' | 'cyan' | 'purple' | 'orange' | 'red';

/**
 * Which top-right indicator the tile shows. Pick one per metric — the Ash
 * design's own guidance is to never combine two in the same card.
 * - `'trend'` — an arrow + delta pill (colored by `deltaTone`).
 * - `'ratio'` — a small right-aligned "N / total" label with a mini progress bar underneath.
 * - `'percentage'` — a plain, uncolored percentage/text value (no pill, no arrow).
 * - `'dateRange'` — a two-line "From … / To …" reporting window.
 * - `'none'` — nothing; just the icon square.
 * Omit entirely and the tile infers `'trend'` when `delta` is set, else `'none'` (matches the original behavior).
 */
export type EntgraKpiBadgeVariant = 'trend' | 'ratio' | 'percentage' | 'dateRange' | 'none';

export type EntgraKpiRatioTone = 'danger' | 'warning' | 'success' | 'accent';

export interface EntgraKpiTileProps extends EntgraPassthroughProps {
  label: ReactNode;
  value: ReactNode;
  /** Unit suffix shown after value (e.g. MW, MWh). */
  unit?: ReactNode;
  /** Change indicator (e.g. +3.2%). Drives the `'trend'` badge variant. */
  delta?: ReactNode;
  /** Styles delta text; negative applies red tone. @default 'neutral' */
  deltaTone?: EntgraKpiDeltaTone;
  /** Optional leading icon in the tile header. */
  icon?: EntgraIconType;
  /**
   * Color theme for the icon square. `'blue'` (the default) renders the
   * Ash-neutral ash-gray square with a thin border — per the source's own
   * guidance to keep the icon square neutral unless one KPI needs to stand
   * out. Pick one of the other six to tint it.
   * @default 'blue'
   */
  accent?: EntgraKpiAccent;
  /** Short description; also shown in tooltip on hover/focus. */
  helpText?: ReactNode;
  /** Stagger index for entrance animation delay. @default 0 */
  index?: number;

  /** @see EntgraKpiBadgeVariant */
  badgeVariant?: EntgraKpiBadgeVariant;
  /** `badgeVariant="ratio"` — e.g. "54 / 215 Delivered". */
  ratioLabel?: ReactNode;
  /** `badgeVariant="ratio"` — 0-100 fill of the mini progress bar. */
  ratioPercent?: number;
  /** `badgeVariant="ratio"` bar color. @default 'danger' */
  ratioTone?: EntgraKpiRatioTone;
  /** `badgeVariant="dateRange"` start value. */
  dateRangeFrom?: ReactNode;
  /** `badgeVariant="dateRange"` end value. */
  dateRangeTo?: ReactNode;
  /** `badgeVariant="dateRange"` label prefix for the first line. @default 'From' */
  dateRangeFromLabel?: string;
  /** `badgeVariant="dateRange"` label prefix for the second line. @default 'To' */
  dateRangeToLabel?: string;

  /** Link shown in the caption row instead of (alongside) the plain label. */
  viewHref?: string;
  /** @default 'View →' */
  viewLabel?: ReactNode;
  /** Use instead of `viewHref` for SPA navigation / imperative handling. */
  onViewClick?: () => void;

  /** Small inline trend line rendered next to the value. Pairs the headline number + delta with a lightweight shape — not a full chart. */
  sparklineData?: number[];
}

export interface EntgraKpiGridProps {
  children: ReactNode;
  /** @default 'grid' */
  layout?: 'grid' | 'column';
  /** Equal-height tiles. @default false */
  stretch?: boolean;
  className?: string;
}
