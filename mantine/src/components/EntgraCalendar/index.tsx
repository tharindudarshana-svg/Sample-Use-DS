import React, { useMemo, useState } from 'react';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraCalendarEvent, EntgraCalendarProps } from './types';

const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTH_LABELS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function toISODate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Monday-first weekday index (0 = Mon … 6 = Sun). */
function mondayIndex(jsDay: number): number {
  return (jsDay + 6) % 7;
}

interface DayCell {
  date: Date;
  iso: string;
  inMonth: boolean;
}

function buildMonthGrid(month: Date): DayCell[] {
  const year = month.getFullYear();
  const m = month.getMonth();
  const firstOfMonth = new Date(year, m, 1);
  const leadingBlanks = mondayIndex(firstOfMonth.getDay());
  const start = new Date(year, m, 1 - leadingBlanks);

  const totalDaysInMonth = new Date(year, m + 1, 0).getDate();
  const totalCells = Math.ceil((leadingBlanks + totalDaysInMonth) / 7) * 7;

  return Array.from({ length: totalCells }, (_, i) => {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    return { date, iso: toISODate(date), inMonth: date.getMonth() === m };
  });
}

/**
 * Month grid for scheduled work — meter reads, disconnection runs,
 * maintenance. Today is ringed; days carrying events show an accent dot or
 * labeled chip. Click a day to select it and read off its events.
 */
export function EntgraCalendar({
  month,
  onMonthChange,
  events = {},
  selectedDate,
  onSelectDay,
  eventDisplay = 'chip',
  todayLabel = 'Today',
  className,
  style,
}: EntgraCalendarProps) {
  const todayIso = toISODate(new Date());
  const [innerMonth, setInnerMonth] = useState<Date>(month ?? new Date());
  const [innerSelected, setInnerSelected] = useState<string | null>(null);

  const currentMonth = month ?? innerMonth;
  const selected = selectedDate !== undefined ? selectedDate : innerSelected;

  const setMonth = (next: Date) => {
    if (month === undefined) setInnerMonth(next);
    onMonthChange?.(next);
  };

  const cells = useMemo(() => buildMonthGrid(currentMonth), [currentMonth]);

  const goto = (delta: number) => setMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + delta, 1));
  const gotoToday = () => setMonth(new Date());

  const selectDay = (cell: DayCell) => {
    const dayEvents: EntgraCalendarEvent[] = events[cell.iso] ?? [];
    if (selectedDate === undefined) setInnerSelected(cell.iso);
    onSelectDay?.(cell.iso, dayEvents);
  };

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.header}>
        <div className={styles.title}>
          {MONTH_LABELS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </div>
        <div className={styles.nav}>
          <button type="button" aria-label="Previous month" className={styles.navBtn} onClick={() => goto(-1)}>
            <IconChevronLeft size={15} />
          </button>
          <button type="button" className={styles.todayBtn} onClick={gotoToday}>
            {todayLabel}
          </button>
          <button type="button" aria-label="Next month" className={styles.navBtn} onClick={() => goto(1)}>
            <IconChevronRight size={15} />
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className={styles.weekday}>
            {label}
          </div>
        ))}
        {cells.map((cell) => {
          const dayEvents = events[cell.iso] ?? [];
          const isToday = cell.iso === todayIso;
          const isSelected = cell.iso === selected;
          return (
            <div
              key={cell.iso}
              role="button"
              tabIndex={0}
              onClick={() => selectDay(cell)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && selectDay(cell)}
              className={cx(styles.day, !cell.inMonth && styles.dayOutside, isSelected && styles.daySelected)}
            >
              <span className={cx(styles.dayNum, isToday && styles.dayNumToday)}>{cell.date.getDate()}</span>
              {dayEvents.length > 0 &&
                (eventDisplay === 'dot' ? (
                  <span className={styles.eventDot} />
                ) : (
                  <span className={styles.eventChip}>{dayEvents.length > 1 ? `${dayEvents.length} events` : dayEvents[0].label}</span>
                ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default EntgraCalendar;
