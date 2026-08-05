import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraPriorityLevel = 'low' | 'medium' | 'high' | 'urgent';

export interface EntgraPriorityFlagProps extends EntgraPassthroughProps {
  /** @default 'medium' */
  level?: EntgraPriorityLevel;
  /** Overrides the default label derived from `level` (e.g. "High"). */
  label?: ReactNode;
  /** @default 'md' */
  size?: 'sm' | 'md';
}

export type EntgraRibbonTone = 'new' | 'overdue' | 'success' | 'danger' | 'warning' | 'info' | 'accent';

export interface EntgraRibbonProps extends EntgraPassthroughProps {
  /** The card (or any block content) the ribbon is pinned onto. */
  children: ReactNode;
  /** Ribbon copy, e.g. "New" / "Overdue". */
  label: ReactNode;
  /** @default 'new' */
  tone?: EntgraRibbonTone;
}
