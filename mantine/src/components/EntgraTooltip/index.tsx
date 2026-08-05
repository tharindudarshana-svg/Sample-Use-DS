import React from 'react';
import { Tooltip } from '@mantine/core';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraTooltipProps } from './types';

/**
 * Dark pill tooltip that clarifies icon-only controls. Built on Mantine's
 * `Tooltip` — hover or focus the anchored element to reveal it.
 */
export function EntgraTooltip({
  label,
  children,
  position = 'top',
  disabled = false,
  multiline = false,
  openDelay = 0,
  closeDelay = 0,
  className,
  style,
}: EntgraTooltipProps) {
  return (
    <Tooltip
      label={label}
      position={position}
      disabled={disabled}
      multiline={multiline}
      w={multiline ? 220 : undefined}
      openDelay={openDelay}
      closeDelay={closeDelay}
      withArrow
      arrowSize={5}
      transitionProps={{ transition: 'fade', duration: 120 }}
      classNames={{ tooltip: cx(styles.box, className), arrow: styles.arrow }}
      styles={{ tooltip: style }}
    >
      {children}
    </Tooltip>
  );
}

export default EntgraTooltip;
