import React from 'react';
import { Menu } from '@mantine/core';
import { IconGripVertical, IconDotsVertical, IconPlus } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraDashboardWidgetProps, EntgraDashboardGridProps } from './types';

/**
 * A configurable dashboard tile — title, drag handle (visual grab-cursor
 * affordance; wire up a real DnD library at the app layer if reordering is
 * needed), an overflow menu, and a content slot. Compose inside
 * `EntgraDashboardGrid`.
 */
export function EntgraDashboardWidget({
  title,
  children,
  menuItems = [],
  draggable = true,
  onMenuOpenChange,
  className,
  style,
}: EntgraDashboardWidgetProps) {
  return (
    <div className={cx(styles.widget, className)} style={style}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          {draggable && <IconGripVertical size={14} className={styles.grip} />}
          <span className={styles.title}>{title}</span>
        </div>
        {menuItems.length > 0 && (
          <Menu position="bottom-end" width={180} onChange={onMenuOpenChange} withinPortal>
            <Menu.Target>
              <button type="button" className={styles.menuTrigger} aria-label="Widget options">
                <IconDotsVertical size={16} />
              </button>
            </Menu.Target>
            <Menu.Dropdown className={styles.menuDropdown}>
              {menuItems.map((item, i) => (
                <React.Fragment key={item.label}>
                  {item.danger && i > 0 && <Menu.Divider />}
                  <Menu.Item
                    className={styles.menuItem}
                    color={item.danger ? 'red' : undefined}
                    leftSection={item.icon ? <item.icon size={14} /> : undefined}
                    onClick={item.onClick}
                  >
                    {item.label}
                  </Menu.Item>
                </React.Fragment>
              ))}
            </Menu.Dropdown>
          </Menu>
        )}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}

/** Responsive auto-fit grid wrapper for `EntgraDashboardWidget` tiles. */
export function EntgraDashboardGrid({
  children,
  minColumnWidth = 200,
  gap = 20,
  onAddWidget,
  addWidgetLabel = 'Add widget',
  className,
  style,
}: EntgraDashboardGridProps) {
  return (
    <div className={className} style={style}>
      <div
        className={styles.grid}
        style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${minColumnWidth}px, 1fr))`, gap }}
      >
        {children}
      </div>
      {onAddWidget && (
        <button type="button" className={styles.addWidgetBtn} onClick={onAddWidget}>
          <IconPlus size={14} stroke={2.4} />
          {addWidgetLabel}
        </button>
      )}
    </div>
  );
}

export default EntgraDashboardGrid;
