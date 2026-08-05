import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraBadgeProps } from './types';

/**
 * Soft-filled pill for record state in tables and cards; the leading dot
 * reinforces meaning without relying on color alone. Use `solid` sparingly
 * for one standout attribute, `outline` for neutral labels, and `counter`
 * for numeric badges riding on nav icons/tabs.
 */
export function EntgraBadge({ children, variant = 'soft', tone = 'neutral', dot = true, className, style }: EntgraBadgeProps) {
  return (
    <span className={cx(styles.badge, styles[variant], styles[tone], className)} style={style}>
      {variant === 'soft' && dot && <span className={styles.dot} />}
      {children}
    </span>
  );
}

export default EntgraBadge;
