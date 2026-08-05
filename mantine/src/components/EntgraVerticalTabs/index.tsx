import React, { useState } from 'react';
import { Tabs } from '@mantine/core';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraVerticalTabsProps } from './types';

/**
 * Side-mounted tabs for settings and record sub-views where labels are long
 * or numerous. Built on Mantine's `Tabs` with `orientation="vertical"` for
 * keyboard nav and a11y, styled to the Ash visuals.
 */
export function EntgraVerticalTabs({ items, value, defaultValue, onChange, className, style }: EntgraVerticalTabsProps) {
  const [innerValue, setInnerValue] = useState<string | undefined>(defaultValue ?? items[0]?.value);
  const current = value ?? innerValue;

  const handleChange = (next: string | null) => {
    if (!next) return;
    if (value === undefined) setInnerValue(next);
    onChange?.(next);
  };

  const activeItem = items.find((i) => i.value === current);

  return (
    <Tabs
      orientation="vertical"
      value={current}
      onChange={handleChange}
      className={cx(styles.wrapper, className)}
      style={style}
      classNames={{ root: styles.tabsRoot, list: styles.list, tab: styles.tab, panel: styles.panelWrap }}
    >
      <Tabs.List>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Tabs.Tab key={item.value} value={item.value} disabled={item.disabled} leftSection={Icon ? <Icon size={15} /> : undefined}>
              {item.label}
            </Tabs.Tab>
          );
        })}
      </Tabs.List>

      {items.map((item) => (
        <Tabs.Panel key={item.value} value={item.value} className={styles.panel}>
          {item === activeItem && (item.title || item.content) && (
            <>
              {item.title && <div className={styles.panelTitle}>{item.title ?? item.label}</div>}
              {item.content && <div className={styles.panelBody}>{item.content}</div>}
            </>
          )}
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}

export default EntgraVerticalTabs;
