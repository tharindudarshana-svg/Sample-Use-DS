import React from 'react';
import { IconClock, IconRefresh } from '@tabler/icons-react';
import { EntgraIconButton } from '../EntgraButton';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraLiveIndicatorProps, EntgraDataFreshnessProps } from './types';

function formatRelative(updatedAt: Date | number): string {
  const ts = updatedAt instanceof Date ? updatedAt.getTime() : updatedAt;
  const diffSec = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'Updated just now';
  const diffMin = Math.round(diffSec / 60);
  if (diffMin < 60) return `Updated ${diffMin} min ago`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `Updated ${diffHr} hr ago`;
  const diffDay = Math.round(diffHr / 24);
  return `Updated ${diffDay}d ago`;
}

/** A small pulsing dot + "Live" label — reuses the shared `entgra-pulse` keyframe. */
export function EntgraLiveIndicator({ label = 'Live', active = true, className, style }: EntgraLiveIndicatorProps) {
  return (
    <span className={cx(styles.live, className)} style={style}>
      <span className={cx(styles.dot, active && styles.dotActive)} />
      {label}
    </span>
  );
}

/** A "Last updated Xm ago" stamp with a manual refresh icon button. */
export function EntgraDataFreshness({
  label,
  updatedAt,
  onRefresh,
  refreshing = false,
  refreshLabel = 'Refresh',
  showRefreshButton = true,
  className,
  style,
}: EntgraDataFreshnessProps) {
  const text = label ?? (updatedAt !== undefined ? formatRelative(updatedAt) : undefined);

  function RefreshIcon({ size }: { size?: number | string }) {
    return <IconRefresh size={size} className={refreshing ? styles.spinning : undefined} />;
  }

  return (
    <span className={cx(styles.freshness, className)} style={style}>
      <IconClock size={12} className={styles.clockIcon} />
      {text && <span>{text}</span>}
      {onRefresh && showRefreshButton && (
        <EntgraIconButton
          icon={RefreshIcon}
          aria-label={refreshLabel}
          size="sm"
          onClick={onRefresh}
          disabled={refreshing}
          className={styles.refreshBtn}
        />
      )}
    </span>
  );
}

export default EntgraLiveIndicator;
