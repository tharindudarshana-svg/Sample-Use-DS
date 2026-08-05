import React, { useState } from 'react';
import { Popover } from '@mantine/core';
import { IconLayoutGrid } from '@tabler/icons-react';
import { EntgraIconButton } from '../EntgraButton';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraModuleSwitcherProps, EntgraModuleSwitcherModule } from './types';

/**
 * The app launcher grid opened from the header of a multi-product suite.
 * Each tile routes into a separate app and can carry its own accent color.
 * Renders inside a `Popover` by default (`disablePopover` to embed inline).
 */
export function EntgraModuleSwitcher({
  modules,
  activeModuleId,
  onModuleClick,
  title = 'Switch module',
  manageLabel = 'Manage apps',
  onManageClick,
  disablePopover = false,
  trigger,
  triggerLabel = 'Switch module',
  opened,
  defaultOpened = false,
  onOpenChange,
  className,
  style,
}: EntgraModuleSwitcherProps) {
  const [innerOpened, setInnerOpened] = useState(defaultOpened);
  const isOpened = opened ?? innerOpened;
  const setOpened = (next: boolean) => {
    if (opened === undefined) setInnerOpened(next);
    onOpenChange?.(next);
  };

  const handleModuleClick = (mod: EntgraModuleSwitcherModule) => {
    mod.onClick?.();
    onModuleClick?.(mod);
    setOpened(false);
  };

  const panel = (
    <div className={cx(styles.panel, className)} style={style}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <button type="button" className={styles.manageLink} onClick={onManageClick}>
          {manageLabel}
        </button>
      </div>
      <div className={styles.grid}>
        {modules.map((mod) => {
          const Icon = mod.icon;
          const active = mod.id === activeModuleId;
          return (
            <button
              key={mod.id}
              type="button"
              className={cx(styles.tile, active && styles.tileActive)}
              style={mod.accentColor ? ({ '--entgra-module-accent': mod.accentColor } as React.CSSProperties) : undefined}
              onClick={() => handleModuleClick(mod)}
            >
              <span className={cx(styles.tileIcon, active && styles.tileIconActive)}>
                <Icon size={20} />
              </span>
              <span className={cx(styles.tileLabel, active && styles.tileLabelActive)}>{mod.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  if (disablePopover) return panel;

  return (
    <Popover
      opened={isOpened}
      onChange={setOpened}
      position="bottom-start"
      offset={8}
      withinPortal
      classNames={{ dropdown: styles.popoverDropdown }}
    >
      <Popover.Target>
        {trigger ?? (
          <EntgraIconButton icon={IconLayoutGrid} aria-label={triggerLabel} onClick={() => setOpened(!isOpened)} />
        )}
      </Popover.Target>
      <Popover.Dropdown>{panel}</Popover.Dropdown>
    </Popover>
  );
}

export default EntgraModuleSwitcher;
