import React, { useRef, useState } from 'react';
import { Menu } from '@mantine/core';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraContextMenuProps, EntgraContextMenuEntry } from './types';

/**
 * Right-click (and optionally click) actions menu for rows and canvas
 * items. Wraps its children, listens for `onContextMenu`, and positions a
 * Mantine `Menu` at the cursor via a zero-size virtual target.
 */
export function EntgraContextMenu({
  children,
  items,
  openOn = ['contextMenu'],
  opened: openedProp,
  onOpenChange,
  className,
  style,
}: EntgraContextMenuProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [innerOpened, setInnerOpened] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const isOpened = openedProp ?? innerOpened;

  const setOpened = (next: boolean) => {
    if (openedProp === undefined) setInnerOpened(next);
    onOpenChange?.(next);
  };

  const openAt = (clientX: number, clientY: number) => {
    const rect = wrapperRef.current?.getBoundingClientRect();
    setCoords({ x: clientX - (rect?.left ?? 0), y: clientY - (rect?.top ?? 0) });
    setOpened(true);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    if (!openOn.includes('contextMenu')) return;
    e.preventDefault();
    openAt(e.clientX, e.clientY);
  };

  const handleClick = (e: React.MouseEvent) => {
    if (!openOn.includes('click')) return;
    openAt(e.clientX, e.clientY);
  };

  const handleSelect = (item: Extract<EntgraContextMenuEntry, { id: string }>) => {
    if (item.disabled) return;
    item.onSelect?.();
    setOpened(false);
  };

  return (
    <div ref={wrapperRef} className={cx(styles.wrapper, className)} style={style} onContextMenu={handleContextMenu} onClick={handleClick}>
      {children}
      <Menu
        opened={isOpened}
        onClose={() => setOpened(false)}
        position="bottom-start"
        offset={0}
        shadow="md"
        withinPortal
        classNames={{ dropdown: styles.dropdown, item: styles.item, itemLabel: styles.itemLabel, divider: styles.divider }}
      >
        <Menu.Target>
          <span className={styles.virtualTarget} style={{ left: coords.x, top: coords.y }} />
        </Menu.Target>
        <Menu.Dropdown>
          {items.map((entry, index) =>
            'type' in entry ? (
              <Menu.Divider key={`divider-${index}`} />
            ) : (
              <Menu.Item
                key={entry.id}
                disabled={entry.disabled}
                leftSection={entry.icon ? <entry.icon size={15} /> : undefined}
                rightSection={entry.shortcut ? <span className={styles.shortcut}>{entry.shortcut}</span> : undefined}
                className={cx(entry.destructive && styles.destructiveItem)}
                onClick={() => handleSelect(entry)}
              >
                {entry.label}
              </Menu.Item>
            ),
          )}
        </Menu.Dropdown>
      </Menu>
    </div>
  );
}

export default EntgraContextMenu;
