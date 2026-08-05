import React, { useMemo, useState } from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraNotificationInboxProps } from './types';

const DEFAULT_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
  { value: 'mentions', label: 'Mentions' },
];

/**
 * The dropdown behind a header bell icon — grouped notifications with unread
 * markers, quick filter pills, and a mark-all-read action. Exports the panel
 * content only; wire it into `Popover.Dropdown`/`Menu.Dropdown` (or your
 * `EntgraAppHeader` bell button) as the trigger.
 */
export function EntgraNotificationInbox({
  notifications,
  filters = DEFAULT_FILTERS,
  activeFilter,
  defaultActiveFilter = filters[0]?.value ?? 'all',
  onFilterChange,
  onMarkAllRead,
  onNotificationClick,
  title = 'Notifications',
  markAllLabel = 'Mark all read',
  emptyMessage = "You're all caught up.",
  className,
  style,
}: EntgraNotificationInboxProps) {
  const isControlled = activeFilter !== undefined;
  const [internalFilter, setInternalFilter] = useState(defaultActiveFilter);
  const filter = isControlled ? activeFilter! : internalFilter;

  const setFilter = (value: string) => {
    if (!isControlled) setInternalFilter(value);
    onFilterChange?.(value);
  };

  const visible = useMemo(() => {
    if (filter === 'all') return notifications;
    if (filter === 'unread') return notifications.filter((n) => !n.read);
    return notifications.filter((n) => n.type === filter);
  }, [notifications, filter]);

  const hasUnread = notifications.some((n) => !n.read);

  return (
    <div className={cx(styles.panel, className)} style={style}>
      <div className={styles.header}>
        <span className={styles.headerTitle}>{title}</span>
        <button type="button" className={styles.markAll} disabled={!hasUnread} onClick={onMarkAllRead}>
          {markAllLabel}
        </button>
      </div>

      <div className={styles.pills}>
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            className={cx(styles.pill, filter === f.value && styles.pillActive)}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className={styles.list}>
        {visible.length === 0 && <div className={styles.empty}>{emptyMessage}</div>}
        {visible.map((n) => (
          <button
            key={n.id}
            type="button"
            className={cx(styles.item, !n.read && styles.itemUnread)}
            onClick={() => onNotificationClick?.(n.id)}
          >
            <span className={cx(styles.dot, n.read && styles.dotRead)} />
            <span className={styles.itemBody}>
              <span className={cx(styles.message, n.read && styles.messageRead)}>{n.message}</span>
              <div className={styles.timestamp}>{n.timestamp}</div>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default EntgraNotificationInbox;
