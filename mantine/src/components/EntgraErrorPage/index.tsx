import React from 'react';
import { EntgraButton } from '../EntgraButton';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraErrorPageProps } from './types';

/**
 * Full-page state for not-found and access-denied — a large muted code (or
 * a tone icon badge), a plain-language explanation, and a clear way back.
 * One flexible component: pass `code` for a 404-style page, or `icon` +
 * `tone="danger"` for a 403-style page.
 */
export function EntgraErrorPage({
  code,
  icon: Icon,
  tone = 'neutral',
  title,
  description,
  actionLabel,
  onAction,
  actionVariant = 'primary',
  className,
  style,
}: EntgraErrorPageProps) {
  return (
    <div className={cx(styles.wrap, className)} style={style}>
      <div className={styles.card}>
        {Icon ? (
          <div className={cx(styles.iconBadge, styles[`tone_${tone}`])}>
            <Icon size={28} stroke={2} />
          </div>
        ) : code !== undefined ? (
          <div className={styles.code}>{code}</div>
        ) : null}
        <div className={styles.title}>{title}</div>
        {description && <p className={styles.description}>{description}</p>}
        {actionLabel && (
          <EntgraButton variant={actionVariant} onClick={onAction}>
            {actionLabel}
          </EntgraButton>
        )}
      </div>
    </div>
  );
}
