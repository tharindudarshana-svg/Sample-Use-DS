import React, { useState } from 'react';
import { IconPlus, IconChevronDown, IconArrowsSort } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraOrganizeBarProps, EntgraSortDirection } from './types';

const DEFAULT_VIEWS = [
  { value: 'all', label: 'All bills' },
  { value: 'overdue', label: 'Overdue only' },
  { value: 'region', label: 'My region' },
];
const DEFAULT_SORT_OPTIONS = [
  { value: 'billDate', label: 'Bill date' },
  { value: 'amount', label: 'Amount' },
  { value: 'status', label: 'Status' },
];
const DEFAULT_GROUP_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: 'tariff', label: 'Tariff' },
  { value: 'csc', label: 'CSC' },
];

function useUncontrolled<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void): [T, (v: T) => void] {
  const [inner, setInner] = useState(defaultValue);
  const current = value !== undefined ? value : inner;
  const set = (v: T) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
  };
  return [current, set];
}

/**
 * The organization layer above a dataset — a saved-view switcher, a sort
 * control, and a grouping control, stacked as two toolbar rows. Sits above a
 * table/list; pair with `EntgraFacetedSidebar` for narrowing and
 * `EntgraTableFilterBar` for search/filter/export (a different, filter-
 * focused toolbar — this one is view/sort/group only).
 */
export function EntgraOrganizeBar({
  savedViews = DEFAULT_VIEWS,
  activeView,
  defaultActiveView,
  onViewChange,
  onSaveView,
  savedViewsLabel = 'Saved views',
  saveViewLabel = 'Save view',
  sortOptions = DEFAULT_SORT_OPTIONS,
  sortValue,
  defaultSortValue,
  onSortChange,
  sortDirection,
  defaultSortDirection = 'desc',
  onSortDirectionChange,
  sortLabel = 'Sort',
  groupOptions = DEFAULT_GROUP_OPTIONS,
  groupValue,
  defaultGroupValue,
  onGroupChange,
  groupLabel = 'Group by',
  className,
  style,
}: EntgraOrganizeBarProps) {
  const [view, setView] = useUncontrolled(activeView, defaultActiveView ?? savedViews[0]?.value ?? '', onViewChange);
  const [sort, setSort] = useUncontrolled(sortValue, defaultSortValue ?? sortOptions[0]?.value ?? '', onSortChange);
  const [direction, setDirection] = useUncontrolled<EntgraSortDirection>(sortDirection, defaultSortDirection, onSortDirectionChange);
  const [group, setGroup] = useUncontrolled(groupValue, defaultGroupValue ?? groupOptions[0]?.value ?? '', onGroupChange);

  return (
    <div className={cx(styles.stack, className)} style={style}>
      <div className={styles.bar}>
        <span className={styles.eyebrow}>{savedViewsLabel}</span>
        {savedViews.map((v) => (
          <button
            key={String(v.value)}
            type="button"
            className={cx(styles.viewPill, v.value === view && styles.viewPillActive)}
            onClick={() => setView(String(v.value))}
          >
            {v.label}
          </button>
        ))}
        {onSaveView && (
          <button type="button" className={styles.savePill} onClick={onSaveView}>
            <IconPlus size={12} stroke={2.4} />
            {saveViewLabel}
          </button>
        )}
      </div>

      <div className={styles.bar}>
        <div className={styles.control}>
          <span className={styles.label}>{sortLabel}</span>
          <div className={styles.selectWrap}>
            <select className={styles.select} value={sort} onChange={(e) => setSort(e.currentTarget.value)}>
              {sortOptions.map((o) => (
                <option key={String(o.value)} value={String(o.value)}>
                  {String(o.label)}
                </option>
              ))}
            </select>
            <IconChevronDown size={12} className={styles.chevron} />
          </div>
          <button
            type="button"
            className={styles.dirBtn}
            aria-label={direction === 'desc' ? 'Sort descending' : 'Sort ascending'}
            onClick={() => setDirection(direction === 'desc' ? 'asc' : 'desc')}
          >
            <IconArrowsSort size={14} className={direction === 'asc' ? styles.dirFlipped : undefined} />
          </button>
        </div>

        <div className={styles.divider} />

        <div className={styles.control}>
          <span className={styles.label}>{groupLabel}</span>
          <div className={styles.selectWrap}>
            <select className={styles.select} value={group} onChange={(e) => setGroup(e.currentTarget.value)}>
              {groupOptions.map((o) => (
                <option key={String(o.value)} value={String(o.value)}>
                  {String(o.label)}
                </option>
              ))}
            </select>
            <IconChevronDown size={12} className={styles.chevron} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default EntgraOrganizeBar;
