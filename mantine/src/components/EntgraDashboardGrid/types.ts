import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraDashboardWidgetMenuItem {
  label: string;
  icon?: EntgraIconType;
  onClick?: () => void;
  /** Renders in the danger color and gets a divider above it. */
  danger?: boolean;
}

export interface EntgraDashboardWidgetProps extends EntgraPassthroughProps {
  title: ReactNode;
  /** Content slot — a KPI number, a mini chart, a list, anything. */
  children?: ReactNode;
  /** Overflow menu items. Omit to hide the "…" trigger entirely. */
  menuItems?: EntgraDashboardWidgetMenuItem[];
  /** Shows the drag-handle affordance (grab cursor). @default true */
  draggable?: boolean;
  onMenuOpenChange?: (open: boolean) => void;
}

export interface EntgraDashboardGridProps extends EntgraPassthroughProps {
  children?: ReactNode;
  /** Minimum column width before the grid wraps to fewer columns. @default 200 */
  minColumnWidth?: number;
  /** @default 20 */
  gap?: number;
  /** Shows the dashed "Add widget" affordance below the grid when passed. */
  onAddWidget?: () => void;
  addWidgetLabel?: string;
}
