import React from 'react';
import { Modal } from '@mantine/core';
import { IconInfoCircle, IconAlertTriangle } from '@tabler/icons-react';
import { EntgraButton } from '../EntgraButton';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraConfirmDialogProps, EntgraConfirmDialogTone } from './types';
import type { EntgraButtonVariant } from '../EntgraButton/types';

const TONE_ICON: Record<EntgraConfirmDialogTone, typeof IconInfoCircle> = {
  info: IconInfoCircle,
  warning: IconAlertTriangle,
  danger: IconAlertTriangle,
};

const TONE_VARIANT: Record<EntgraConfirmDialogTone, EntgraButtonVariant> = {
  info: 'primary',
  warning: 'primary',
  danger: 'destructive',
};

/**
 * A compact, focused prompt before a consequential or destructive action.
 * The icon sets the tone; the confirm button carries the matching intent
 * color (`destructive` for `tone="danger"`). Small `Modal` under the hood.
 */
export function EntgraConfirmDialog({
  opened,
  onClose,
  onConfirm,
  title,
  description,
  tone = 'danger',
  icon,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  loading = false,
  className,
  style,
}: EntgraConfirmDialogProps) {
  const Icon = icon ?? TONE_ICON[tone];

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size="sm"
      centered
      withCloseButton={false}
      classNames={{ content: cx(styles.content, className), body: styles.body, overlay: styles.overlay }}
      style={style}
    >
      <div className={cx(styles.iconBadge, styles[`icon_${tone}`])}>
        <Icon size={22} stroke={2} />
      </div>
      <div className={styles.title}>{title}</div>
      {description && <p className={styles.description}>{description}</p>}
      <div className={styles.actions}>
        <EntgraButton variant="secondary" onClick={onClose} disabled={loading}>
          {cancelLabel}
        </EntgraButton>
        <EntgraButton variant={TONE_VARIANT[tone]} onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </EntgraButton>
      </div>
    </Modal>
  );
}
