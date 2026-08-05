import React from 'react';
import { Modal } from '@mantine/core';
import { IconX } from '@tabler/icons-react';
import { EntgraButton } from '../EntgraButton';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraModalProps } from './types';

/**
 * A focused dialog for confirmations and short forms — dimmed backdrop,
 * level-4 elevation, a clear title, and the primary action on the right.
 * Built on Mantine's `Modal`.
 */
export function EntgraModal({
  opened,
  onClose,
  title,
  subtitle,
  children,
  primaryAction,
  secondaryAction,
  footer,
  size = 460,
  closeOnClickOutside = true,
  closeOnEscape = true,
  className,
  style,
}: EntgraModalProps) {
  const showFooter = footer !== undefined || primaryAction || secondaryAction !== null;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      withCloseButton={false}
      closeOnClickOutside={closeOnClickOutside}
      closeOnEscape={closeOnEscape}
      centered
      size={size}
      radius={20}
      shadow="none"
      transitionProps={{ transition: 'pop', duration: 200 }}
      classNames={{ overlay: styles.overlay, content: cx(styles.content, className), body: styles.bodyRoot }}
      style={style}
    >
      {(title !== undefined || subtitle !== undefined) && (
        <div className={styles.header}>
          <div>
            {title !== undefined && <div className={styles.title}>{title}</div>}
            {subtitle !== undefined && <div className={styles.subtitle}>{subtitle}</div>}
          </div>
          <button type="button" aria-label="close" className={styles.close} onClick={onClose}>
            <IconX size={14} />
          </button>
        </div>
      )}

      {children !== undefined && <div className={styles.body}>{children}</div>}

      {showFooter && (
        <div className={styles.footer}>
          {footer ?? (
            <>
              {secondaryAction !== null && (
                <EntgraButton
                  variant={secondaryAction?.variant ?? 'secondary'}
                  onClick={secondaryAction?.onClick ?? onClose}
                  disabled={secondaryAction?.disabled}
                  loading={secondaryAction?.loading}
                >
                  {secondaryAction?.label ?? 'Cancel'}
                </EntgraButton>
              )}
              {primaryAction && (
                <EntgraButton
                  variant={primaryAction.variant ?? 'primary'}
                  onClick={primaryAction.onClick}
                  disabled={primaryAction.disabled}
                  loading={primaryAction.loading}
                >
                  {primaryAction.label}
                </EntgraButton>
              )}
            </>
          )}
        </div>
      )}
    </Modal>
  );
}

export default EntgraModal;
