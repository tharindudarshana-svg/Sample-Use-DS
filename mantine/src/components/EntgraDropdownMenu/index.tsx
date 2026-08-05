import React from 'react';
import { Menu } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraDropdownMenuProps, EntgraMenuEntry } from './types';

function isDivider(entry: EntgraMenuEntry): entry is { divider: true } {
  return (entry as { divider?: boolean }).divider === true;
}

/**
 * Action menu for row-level and page-level actions — built on Mantine's
 * `Menu`. Defaults to a bordered "Actions" trigger with a chevron; pass a
 * custom `trigger` (e.g. an `EntgraIconButton`) for row actions in a table.
 */
export function EntgraDropdownMenu({
  items,
  onSelect,
  trigger,
  triggerLabel = 'Actions',
  icon: Icon,
  position = 'bottom-start',
  opened,
  onOpenChange,
  width = 210,
  className,
  style,
  'aria-label': ariaLabel,
}: EntgraDropdownMenuProps) {
  return (
    <Menu
      opened={opened}
      onChange={onOpenChange}
      position={position}
      offset={8}
      radius={14}
      withinPortal
      transitionProps={{ transition: 'pop-top-left', duration: 140 }}
      classNames={{ dropdown: styles.dropdown, item: styles.item, divider: styles.divider, itemLabel: styles.itemLabel }}
    >
      <Menu.Target>
        {trigger ?? (
          <button type="button" className={cx(styles.trigger, className)} style={style} aria-label={ariaLabel}>
            {Icon && <Icon size={15} />}
            <span>{triggerLabel}</span>
            <IconChevronDown size={15} className={styles.chevron} />
          </button>
        )}
      </Menu.Target>
      <Menu.Dropdown style={{ width }}>
        {items.map((entry, i) =>
          isDivider(entry) ? (
            <Menu.Divider key={`div-${i}`} />
          ) : (
            <Menu.Item
              key={entry.value}
              disabled={entry.disabled}
              className={entry.danger ? styles.itemDanger : undefined}
              leftSection={entry.icon ? <entry.icon size={15} /> : undefined}
              onClick={() => onSelect?.(entry.value)}
            >
              {entry.label}
            </Menu.Item>
          ),
        )}
      </Menu.Dropdown>
    </Menu>
  );
}

export default EntgraDropdownMenu;
