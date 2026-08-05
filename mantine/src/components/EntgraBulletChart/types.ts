import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraBulletTone = 'accent' | 'success' | 'warning' | 'danger';

export interface EntgraBulletMeasure {
  id?: string;
  label: ReactNode;
  /** Actual measure value. */
  value: number;
  /** Target value — rendered as a vertical tick marker. */
  target: number;
  /** Scale ceiling. @default Math.max(value, target) */
  max?: number;
  /** Text shown for the measure, e.g. "8.24M". @default value.toLocaleString() */
  valueLabel?: ReactNode;
  /** Text shown for the target, e.g. "10M target". @default `${target.toLocaleString()} target` */
  targetLabel?: ReactNode;
  /** Measure bar color. @default 'accent' */
  tone?: EntgraBulletTone;
  /** Qualitative background band breakpoints, as percent of `max` (ascending, last should be 100). @default [60, 85, 100] */
  bands?: [number, number, number];
}

export interface EntgraBulletChartProps extends EntgraPassthroughProps {
  measures: EntgraBulletMeasure[];
}
