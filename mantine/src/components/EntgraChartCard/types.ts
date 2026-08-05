import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraChartLineSeries {
  name?: ReactNode;
  data: number[];
  /** Renders this series in accent color with a soft area fill and an end-point marker. Use on exactly one series. @default false */
  highlight?: boolean;
}

export type EntgraChartCardType = 'bar' | 'line';

export interface EntgraChartCardProps extends EntgraPassthroughProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  /** @default 'bar' */
  type?: EntgraChartCardType;
  /** x-axis category labels. */
  labels?: string[];
  /** `type="bar"` — a single series of values, one per label. */
  data?: number[];
  /** `type="bar"` — index of the bar rendered in accent color. @default data.length - 1 */
  highlightIndex?: number;
  /** `type="line"` — one or more series; supporting series step down the ash ramp. */
  series?: EntgraChartLineSeries[];
  /** Plot height in px. @default 170 for bar, 200 for line */
  height?: number;
  /** Shows a color-keyed legend above the chart. Only applies to `type="line"` series with a `name`. @default true */
  legend?: boolean;
}
