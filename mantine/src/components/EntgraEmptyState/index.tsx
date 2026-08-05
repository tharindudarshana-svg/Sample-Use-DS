import React from 'react';
import { IconInbox } from '@tabler/icons-react';
import { EntgraButton } from '../EntgraButton';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraEmptyStateProps } from './types';

/**
 * The considered empty state every list should have — icon tile, heading,
 * description, and an optional action — instead of a bare spinner on a
 * blank page. Flexible enough to cover no-results, no-data-yet, and error
 * contexts via `tone` and a swappable `illustration` slot.
 */
export function EntgraEmptyState({
  icon: Icon = IconInbox,
  illustration,
  tone = 'neutral',
  title,
  description,
  actionLabel,
  actionIcon,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  size = 'md',
  className,
  style,
}: EntgraEmptyStateProps) {
  const tileClass =
    tone === 'danger' ? styles.tileDanger : tone === 'info' ? styles.tileInfo : styles.tileNeutral;
  const iconSize = size === 'lg' ? 30 : size === 'sm' ? 22 : 26;

  return (
    <div className={cx(styles.root, styles[size], className)} style={style}>
      {illustration ? (
        <div className={styles.illustration}>{illustration}</div>
      ) : (
        <div className={cx(styles.tile, tileClass)}>
          <Icon size={iconSize} stroke={1.8} />
        </div>
      )}
      <div className={styles.title}>{title}</div>
      {description && <p className={styles.description}>{description}</p>}
      {(actionLabel || secondaryActionLabel) && (
        <div className={styles.actions}>
          {secondaryActionLabel && (
            <EntgraButton variant="secondary" size="sm" onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </EntgraButton>
          )}
          {actionLabel && (
            <EntgraButton variant="primary" size="sm" icon={actionIcon} onClick={onAction}>
              {actionLabel}
            </EntgraButton>
          )}
        </div>
      )}
    </div>
  );
}

export default EntgraEmptyState;
