import React, { useState } from 'react';
import { IconCheck, IconChevronDown } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraFacetedSidebarProps, EntgraFacetSelection } from './types';

/**
 * A narrow sidebar of expandable facet groups (checkboxes with result
 * counts) for narrowing a dataset — sits beside a table/list, alongside
 * `EntgraOrganizeBar` above it.
 */
export function EntgraFacetedSidebar({
  title = 'Facets',
  groups,
  selected,
  defaultSelected = {},
  onSelectedChange,
  defaultExpandedGroups,
  width = 230,
  className,
  style,
}: EntgraFacetedSidebarProps) {
  const [innerSelected, setInnerSelected] = useState<EntgraFacetSelection>(defaultSelected);
  const [expanded, setExpanded] = useState<Set<string>>(
    new Set(defaultExpandedGroups ?? groups.map((g) => g.key)),
  );

  const effective = selected ?? innerSelected;

  const toggleOption = (groupKey: string, value: string) => {
    const current = effective[groupKey] ?? [];
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    const nextSelection = { ...effective, [groupKey]: next };
    if (selected === undefined) setInnerSelected(nextSelection);
    onSelectedChange?.(nextSelection);
  };

  const toggleGroup = (groupKey: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(groupKey)) next.delete(groupKey);
      else next.add(groupKey);
      return next;
    });
  };

  return (
    <div className={cx(styles.sidebar, className)} style={{ width, ...style }}>
      <div className={styles.title}>{title}</div>
      {groups.map((group, i) => {
        const isOpen = expanded.has(group.key);
        return (
          <div key={group.key} className={cx(styles.group, i === groups.length - 1 && styles.groupLast)}>
            <button type="button" className={styles.groupHeader} onClick={() => toggleGroup(group.key)}>
              <span>{group.label}</span>
              <IconChevronDown size={13} className={cx(styles.groupChevron, isOpen && styles.groupChevronOpen)} />
            </button>
            {isOpen && (
              <div className={styles.options}>
                {group.options.map((option) => {
                  const checked = (effective[group.key] ?? []).includes(option.value);
                  return (
                    <label key={option.value} className={styles.option}>
                      <span className={styles.optionMain}>
                        <span
                          className={cx(styles.box, checked && styles.boxChecked)}
                          onClick={() => toggleOption(group.key, option.value)}
                        >
                          {checked && <IconCheck size={10} color="#fff" stroke={3.5} />}
                        </span>
                        <span onClick={() => toggleOption(group.key, option.value)}>{option.label}</span>
                      </span>
                      {option.count !== undefined && <span className={styles.count}>{option.count}</span>}
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default EntgraFacetedSidebar;
