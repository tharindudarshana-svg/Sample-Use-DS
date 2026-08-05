import React, { useMemo, useState } from 'react';
import { IconArrowLeft, IconSearch } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraMasterDetailProps } from './types';

/**
 * List-on-the-left, record-on-the-right shell — the backbone of
 * records-heavy screens. Selecting a row keeps list context while swapping
 * the detail pane. Below `720px` it collapses to a single pane with a back
 * button instead of squeezing both columns.
 */
export function EntgraMasterDetail<T = any>({
  items,
  renderListItem,
  selectedId = null,
  onSelect,
  getId = (item: any) => item.id,
  renderDetail,
  children,
  emptyDetailLabel = 'Select a record to see its details.',
  searchable = false,
  searchPlaceholder = 'Search',
  searchValue,
  onSearchChange,
  getItemSearchText,
  backLabel = 'Back',
  listWidth = 280,
  className,
  style,
}: EntgraMasterDetailProps<T>) {
  const [innerQuery, setInnerQuery] = useState('');
  const [mobileView, setMobileView] = useState<'list' | 'detail'>('list');

  const query = searchValue ?? innerQuery;
  const setQuery = (v: string) => {
    if (searchValue === undefined) setInnerQuery(v);
    onSearchChange?.(v);
  };

  const visibleItems = useMemo(() => {
    if (!getItemSearchText || !query.trim()) return items;
    const q = query.trim().toLowerCase();
    return items.filter((item) => getItemSearchText(item).toLowerCase().includes(q));
  }, [items, query, getItemSearchText]);

  const selectedItem = items.find((item) => getId(item) === selectedId);

  const handleSelect = (item: T) => {
    onSelect?.(getId(item), item);
    setMobileView('detail');
  };

  const detailContent = renderDetail ? renderDetail(selectedItem) : children ?? <div className={styles.empty}>{emptyDetailLabel}</div>;

  return (
    <div className={cx(styles.shell, className)} style={style} data-mobile-view={mobileView}>
      <div className={styles.listPane} style={{ width: listWidth }}>
        {searchable && (
          <div className={styles.searchWrap}>
            <div className={styles.searchField}>
              <IconSearch size={14} className={styles.searchIcon} />
              <input
                className={styles.searchInput}
                placeholder={searchPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.currentTarget.value)}
              />
            </div>
          </div>
        )}
        <div className={styles.rows}>
          {visibleItems.map((item) => {
            const id = getId(item);
            const selected = id === selectedId;
            return (
              <div
                key={id}
                role="button"
                tabIndex={0}
                onClick={() => handleSelect(item)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect(item)}
                className={cx(styles.row, selected && styles.rowSelected)}
              >
                {renderListItem(item, { selected })}
              </div>
            );
          })}
        </div>
      </div>
      <div className={styles.detailPane}>
        <button type="button" className={styles.backBtn} onClick={() => setMobileView('list')}>
          <IconArrowLeft size={15} />
          {backLabel}
        </button>
        {detailContent}
      </div>
    </div>
  );
}

export default EntgraMasterDetail;
