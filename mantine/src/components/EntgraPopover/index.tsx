import React, { useState } from 'react';
import { Popover } from '@mantine/core';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraPopoverProps } from './types';

/**
 * Richer than a tooltip — a small anchored surface holding text, actions, or
 * a mini form. Use for info cards, quick previews, and confirm-in-place.
 * Built on Mantine's `Popover`.
 */
export function EntgraPopover({
  target,
  children,
  opened,
  onChange,
  position = 'bottom-start',
  width = 260,
  closeOnClickOutside = true,
  className,
  style,
}: EntgraPopoverProps) {
  const isControlled = opened !== undefined;
  const [innerOpened, setInnerOpened] = useState(false);
  const current = isControlled ? opened : innerOpened;

  const setOpened = (next: boolean) => {
    if (!isControlled) setInnerOpened(next);
    onChange?.(next);
  };

  return (
    <Popover
      opened={current}
      onChange={setOpened}
      position={position}
      width={width}
      shadow="md"
      closeOnClickOutside={closeOnClickOutside}
      withinPortal
      transitionProps={{ transition: 'pop-top-left', duration: 140 }}
      classNames={{ dropdown: cx(styles.dropdown, className) }}
      styles={{ dropdown: style }}
    >
      <Popover.Target>
        <span className={styles.targetWrap} onClick={() => setOpened(!current)}>
          {target}
        </span>
      </Popover.Target>
      <Popover.Dropdown>{children}</Popover.Dropdown>
    </Popover>
  );
}
