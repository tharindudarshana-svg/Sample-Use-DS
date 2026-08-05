import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraGaugeChartProps extends EntgraPassthroughProps {
  title?: ReactNode;
  /** 0-100. */
  value: number;
  /** Big number inside the arc. @default `${value}%` */
  valueLabel?: ReactNode;
  /** Small caption under the value, e.g. "of LKR 10M". */
  caption?: ReactNode;
  /** Arc diameter in px. @default 180 */
  size?: number;
}

export interface EntgraFunnelStage {
  label: string;
  value: number;
}

export interface EntgraFunnelChartProps extends EntgraPassthroughProps {
  title?: ReactNode;
  /** Ordered widest-to-narrowest — bar widths are relative to `stages[0].value`. */
  stages: EntgraFunnelStage[];
  /** @default (v) => v.toLocaleString() */
  valueFormatter?: (value: number) => string;
}
