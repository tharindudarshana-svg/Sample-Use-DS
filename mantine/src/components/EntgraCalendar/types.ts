import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraCalendarEvent {
  id: string | number;
  label: ReactNode;
}

export interface EntgraCalendarProps extends EntgraPassthroughProps {
  /** Any date within the displayed month. Uncontrolled default: today. */
  month?: Date;
  onMonthChange?: (month: Date) => void;
  /** Events keyed by ISO date (`YYYY-MM-DD`). */
  events?: Record<string, EntgraCalendarEvent[]>;
  /** Selected day, ISO date. */
  selectedDate?: string | null;
  onSelectDay?: (date: string, dayEvents: EntgraCalendarEvent[]) => void;
  /** `'dot'` for a plain accent dot, `'chip'` for a labeled pill. @default 'chip' */
  eventDisplay?: 'dot' | 'chip';
  /** @default 'Today' */
  todayLabel?: string;
}
