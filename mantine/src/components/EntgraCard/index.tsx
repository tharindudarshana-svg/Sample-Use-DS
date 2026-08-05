import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraCardProps } from './types';

/**
 * The base surface for grouped content — a header row, a body, and an
 * optional footer of actions, on a 1px border with a whisper of shadow.
 * Reach for this under any dashboard panel, table, or chart shell.
 */
export function EntgraCard({ title, subtitle, actions, footer, children, padded = true, className, style }: EntgraCardProps) {
  const hasHeader = title !== undefined || subtitle !== undefined || actions !== undefined;
  return (
    <div className={cx(styles.card, className)} style={style}>
      {hasHeader && (
        <div className={styles.header}>
          {(title !== undefined || subtitle !== undefined) && (
            <div>
              {title !== undefined && <div className={styles.title}>{title}</div>}
              {subtitle !== undefined && <div className={styles.subtitle}>{subtitle}</div>}
            </div>
          )}
          {actions !== undefined && <div className={styles.actions}>{actions}</div>}
        </div>
      )}
      {children !== undefined && <div className={cx(styles.body, padded && styles.bodyPadded)}>{children}</div>}
      {footer !== undefined && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}

export default EntgraCard;
