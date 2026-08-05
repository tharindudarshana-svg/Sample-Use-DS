import React from 'react';
import { Drawer } from '@mantine/core';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraDrawerProps } from './types';

/**
 * Slide-out side panel for detail views and quick edits that keep the user
 * in context — lighter-weight than a full page, roomier than a modal. Built
 * on Mantine's `Drawer`.
 */
export function EntgraDrawer({ opened, onClose, title, children, position = 'right', size = 'md', footer, className, style }: EntgraDrawerProps) {
  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      title={title}
      position={position}
      size={size}
      padding={0}
      classNames={{
        content: cx(styles.content, className),
        header: styles.header,
        title: styles.title,
        body: styles.body,
        close: styles.close,
        overlay: styles.overlay,
      }}
      style={style}
    >
      <div className={styles.scrollArea}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </Drawer>
  );
}
