import React, { useState } from 'react';
import { Tabs, SegmentedControl } from '@mantine/core';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraTabsProps, EntgraSegmentedControlProps, EntgraSegmentedControlItem } from './types';

/**
 * Underline tabs for switching page-level views (Overview / Activity /
 * Settings). The active tab carries an accent underline and darker label;
 * the rest stay muted until hovered. For filtering a single dataset
 * (Daily / Monthly / Yearly) use `EntgraSegmentedControl` instead.
 */
export function EntgraTabs({ items, value, defaultValue, onChange, className, style }: EntgraTabsProps) {
  const [internal, setInternal] = useState<string | undefined>(defaultValue ?? items[0]?.value);
  const current = value ?? internal;

  const handleChange = (next: string | null) => {
    if (!next) return;
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <Tabs
      value={current}
      onChange={handleChange}
      variant="unstyled"
      className={cx(styles.tabsRoot, className)}
      style={style}
      classNames={{ list: styles.list, tab: styles.tab, panel: styles.panel }}
    >
      <Tabs.List>
        {items.map((t) => (
          <Tabs.Tab key={t.value} value={t.value} disabled={t.disabled}>
            {t.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {items.map((t) =>
        t.content !== undefined ? (
          <Tabs.Panel key={t.value} value={t.value}>
            {t.content}
          </Tabs.Panel>
        ) : null,
      )}
    </Tabs>
  );
}

/** Compact pill switcher for filtering one dataset (Daily / Monthly / Yearly). */
export function EntgraSegmentedControl({
  data,
  value,
  defaultValue,
  onChange,
  fullWidth = false,
  className,
  style,
}: EntgraSegmentedControlProps) {
  const options: EntgraSegmentedControlItem[] = data.map((d) => (typeof d === 'string' ? { value: d, label: d } : d));
  const [internal, setInternal] = useState<string | undefined>(defaultValue ?? options[0]?.value);
  const current = value ?? internal;

  const handleChange = (next: string) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <SegmentedControl
      data={options.map((o) => ({ value: o.value, label: o.label }))}
      value={current}
      onChange={handleChange}
      fullWidth={fullWidth}
      className={cx(styles.segmented, className)}
      style={style}
      classNames={{ root: styles.segRoot, indicator: styles.segIndicator, label: styles.segLabel }}
    />
  );
}

export default EntgraTabs;
