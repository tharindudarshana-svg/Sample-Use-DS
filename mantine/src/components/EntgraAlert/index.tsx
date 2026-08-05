import React, { useState } from 'react';
import { IconInfoCircle, IconCircleCheck, IconAlertTriangle, IconX } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraIconType } from '../../utils/sharedTypes';
import type { EntgraAlertProps, EntgraAlertTone } from './types';

const TONE_ICON: Record<EntgraAlertTone, EntgraIconType> = {
  info: IconInfoCircle,
  success: IconCircleCheck,
  warning: IconAlertTriangle,
  danger: IconAlertTriangle,
};

/**
 * Inline banner for persistent, in-context messages (as opposed to
 * `EntgraToast`'s transient confirmations). Dismissible alerts hide
 * themselves once closed.
 */
export function EntgraAlert({ tone = 'info', title, children, icon, dismissible = false, onDismiss, className, style }: EntgraAlertProps) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const Icon = icon ?? TONE_ICON[tone];

  return (
    <div className={cx(styles.alert, styles[tone], className)} style={style} role="status">
      <Icon size={18} className={styles.icon} />
      <div className={styles.body}>
        {title && <div className={styles.title}>{title}</div>}
        {children && <div className={styles.desc}>{children}</div>}
      </div>
      {dismissible && (
        <button
          type="button"
          aria-label="dismiss"
          className={styles.dismiss}
          onClick={() => {
            setDismissed(true);
            onDismiss?.();
          }}
        >
          <IconX size={15} />
        </button>
      )}
    </div>
  );
}

export default EntgraAlert;
