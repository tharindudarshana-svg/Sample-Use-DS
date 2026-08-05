import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraHeatmapCell {
  x: string;
  y: string;
  value: number;
}

export interface EntgraHeatmapProps extends EntgraPassthroughProps {
  title?: ReactNode;
  /** Sparse cell list — missing (x, y) pairs render as empty. */
  data: EntgraHeatmapCell[];
  xLabels: string[];
  yLabels: string[];
  legendLowLabel?: string;
  legendHighLabel?: string;
  /** Used for each cell's `title` (native tooltip). @default (v) => String(v) */
  valueFormatter?: (value: number) => string;
}
