import React, { useState } from 'react';
import {
  IconSearch,
  IconArrowsSort,
  IconChevronDown,
  IconFilter,
  IconDeviceFloppy,
  IconDownload,
  IconCheck,
  IconTrash,
  IconBookmark,
  IconFileText,
} from '@tabler/icons-react';
import { EntgraChip } from '../EntgraChip';
import { EntgraAdvancedFilterBuilder } from '../EntgraAdvancedFilterBuilder';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraTableFilterBarProps, EntgraFilterCondition, EntgraFilterMatch } from './types';

/**
 * The unified advanced filter bar that mounts on top of any table or chart:
 * search, sort, filter (with an ALL/ANY condition builder), saved views, and
 * export — plus applied-conditions and saved-filter chip rows. Renders
 * `children` (your table/chart) below itself.
 */
export function EntgraTableFilterBar({
  title,
  activeCount,
  searchValue,
  onSearchChange,
  onSearchSubmit,
  searchPlaceholder = 'Search…',
  sortOptions,
  sortValue,
  onSortChange,
  fieldOptions,
  operatorOptions,
  conditions,
  defaultConditions,
  onConditionsChange,
  match,
  defaultMatch = 'all',
  onMatchChange,
  onApplyFilters,
  onClearFilters,
  savedViews = [],
  onApplyView,
  onDeleteView,
  onSaveView,
  savedChips = [],
  onRemoveSavedChip,
  exportColumns = [],
  rowCount,
  onExport,
  children,
  className,
  style,
}: EntgraTableFilterBarProps) {
  const [search, setSearch] = useState(searchValue ?? '');
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [viewsOpen, setViewsOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportColsOpen, setExportColsOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<'csv' | 'pdf'>('csv');
  const [selectedCols, setSelectedCols] = useState<string[]>(exportColumns);
  const [viewNameDraft, setViewNameDraft] = useState('');
  const [conds, setConds] = useState<EntgraFilterCondition[]>(defaultConditions ?? []);
  const [currentMatch, setCurrentMatch] = useState<EntgraFilterMatch>(defaultMatch);

  const effectiveConds = conditions ?? conds;
  const effectiveSearch = searchValue ?? search;
  const count = activeCount ?? effectiveConds.length;
  const isActive = count > 0;

  const updateSearch = (v: string) => {
    if (searchValue === undefined) setSearch(v);
    onSearchChange?.(v);
  };

  const removeCondition = (id: string) => {
    const next = effectiveConds.filter((c) => c.id !== id);
    if (conditions === undefined) setConds(next);
    onConditionsChange?.(next);
  };

  const clearAll = () => {
    if (conditions === undefined) setConds([]);
    onClearFilters?.();
  };

  const toggleCol = (col: string) => {
    setSelectedCols((prev) => (prev.includes(col) ? prev.filter((c) => c !== col) : [...prev, col]));
  };
  const allSelected = selectedCols.length === exportColumns.length;

  const filterBtnClass = cx(
    styles.toolbarBtn,
    filterOpen && styles.toolbarBtnOpen,
    !filterOpen && isActive && styles.toolbarBtnActive,
  );

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.toolbar}>
        <div className={styles.titleGroup}>
          <div className={styles.title}>{title}</div>
          {isActive && <span className={styles.activeBadge}>{count} active</span>}
        </div>

        <div className={styles.controls}>
          <div className={styles.searchPill}>
            <div className={styles.searchInputWrap}>
              <IconSearch size={15} className={styles.searchIcon} />
              <input
                className={styles.searchInput}
                placeholder={searchPlaceholder}
                value={effectiveSearch}
                onChange={(e) => updateSearch(e.currentTarget.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSearchSubmit?.(effectiveSearch)}
              />
            </div>
            <button type="button" className={styles.searchBtn} onClick={() => onSearchSubmit?.(effectiveSearch)}>
              <IconSearch size={14} />
              Search
            </button>
          </div>

          {/* Sort */}
          <div className={styles.dropdownAnchor}>
            <button type="button" className={styles.toolbarBtn} onClick={() => setSortOpen((o) => !o)}>
              <IconArrowsSort size={15} />
              <span>{sortOptions.find((s) => s.value === sortValue)?.label ?? 'Sort'}</span>
              <IconChevronDown size={13} />
            </button>
            {sortOpen && (
              <div className={cx(styles.dropdownPanel, styles.left)} style={{ width: 200 }}>
                {sortOptions.map((s) => (
                  <div
                    key={s.value}
                    className={cx(styles.sortOption, s.value === sortValue && styles.sortOptionActive)}
                    onClick={() => {
                      onSortChange?.(s.value);
                      setSortOpen(false);
                    }}
                  >
                    {s.label}
                    {s.value === sortValue && <IconCheck size={14} stroke={2.6} />}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Filter */}
          <button type="button" className={filterBtnClass} onClick={() => setFilterOpen((o) => !o)}>
            <IconFilter size={15} />
            <span>Filter</span>
            {isActive && !filterOpen && <span className={styles.activeDot} />}
          </button>

          {/* Views */}
          <div className={styles.dropdownAnchor}>
            <button type="button" className={styles.toolbarBtn} onClick={() => setViewsOpen((o) => !o)}>
              <IconDeviceFloppy size={15} />
              <span>Views</span>
              {savedViews.length > 0 && <span className={styles.countBadge}>{savedViews.length}</span>}
              <IconChevronDown size={13} />
            </button>
            {viewsOpen && (
              <div className={cx(styles.dropdownPanel, styles.right, styles.viewsPanel)}>
                <div className={styles.viewsCaption}>Saved views</div>
                {savedViews.map((v) => (
                  <div key={v.id} className={styles.viewRow}>
                    <div className={styles.viewMain} onClick={() => onApplyView?.(v.id)}>
                      <div className={styles.viewName}>{v.name}</div>
                      {v.meta && <div className={styles.viewMeta}>{v.meta}</div>}
                    </div>
                    <button type="button" aria-label="delete view" className={styles.viewDelete} onClick={() => onDeleteView?.(v.id)}>
                      <IconTrash size={14} />
                    </button>
                  </div>
                ))}
                <div className={styles.viewsDivider} />
                <div className={styles.viewSaveRow}>
                  <input
                    className={styles.viewNameInput}
                    placeholder="Name this view…"
                    value={viewNameDraft}
                    onChange={(e) => setViewNameDraft(e.currentTarget.value)}
                  />
                  <button
                    type="button"
                    className={styles.viewSaveBtn}
                    onClick={() => {
                      if (!viewNameDraft.trim()) return;
                      onSaveView?.(viewNameDraft.trim());
                      setViewNameDraft('');
                    }}
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Export */}
          <div className={styles.dropdownAnchor}>
            <button type="button" className={styles.toolbarBtn} onClick={() => setExportOpen((o) => !o)}>
              <IconDownload size={15} />
              <span>Export</span>
              <IconChevronDown size={13} />
            </button>
            {exportOpen && (
              <div className={cx(styles.dropdownPanel, styles.right, styles.exportPanel)}>
                <div className={styles.exportHead}>
                  <span className={styles.exportTitle}>Export data</span>
                  <button type="button" aria-label="close" className={styles.exportClose} onClick={() => setExportOpen(false)}>
                    ✕
                  </button>
                </div>
                <div className={styles.exportSectionLabel}>Format</div>
                <div className={styles.exportFormats}>
                  <div
                    className={cx(styles.exportFormatCard, exportFormat === 'csv' && styles.exportFormatCardActive)}
                    onClick={() => setExportFormat('csv')}
                  >
                    <IconFileText size={26} />
                    <span className={styles.exportFormatName}>CSV</span>
                    <span className={styles.exportFormatDesc}>Spreadsheet-ready</span>
                  </div>
                  <div
                    className={cx(styles.exportFormatCard, exportFormat === 'pdf' && styles.exportFormatCardActive)}
                    onClick={() => setExportFormat('pdf')}
                  >
                    <IconFileText size={26} />
                    <span className={styles.exportFormatName}>PDF</span>
                    <span className={styles.exportFormatDesc}>Print-ready</span>
                  </div>
                </div>

                {exportColumns.length > 0 && (
                  <>
                    <div
                      className={cx(styles.exportColsHeader, exportColsOpen && styles.exportColsHeaderOpen)}
                      onClick={() => setExportColsOpen((o) => !o)}
                    >
                      <span style={{ flex: 1 }}>
                        {allSelected ? 'All columns included' : `${selectedCols.length} of ${exportColumns.length} columns`}
                      </span>
                      <IconChevronDown size={13} className={cx(styles.exportColsChevron, exportColsOpen && styles.exportColsChevronOpen)} />
                    </div>
                    {exportColsOpen && (
                      <div className={styles.exportColsBody}>
                        <div className={styles.exportColsToggleAll}>
                          <button
                            type="button"
                            className={styles.exportColsToggleAllBtn}
                            onClick={() => setSelectedCols(allSelected ? [] : exportColumns)}
                          >
                            {allSelected ? 'Deselect all' : 'Select all'}
                          </button>
                        </div>
                        <div className={styles.exportColsList}>
                          {exportColumns.map((col) => {
                            const checked = selectedCols.includes(col);
                            return (
                              <div key={col} className={styles.exportColRow} onClick={() => toggleCol(col)}>
                                <span className={cx(styles.box, checked && styles.boxChecked)}>
                                  {checked && <IconCheck size={11} color="#fff" stroke={3.5} />}
                                </span>
                                <span className={styles.exportColLabel}>{col}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {rowCount !== undefined && <div className={styles.exportRowCount}>{rowCount} rows</div>}
                <button
                  type="button"
                  className={styles.exportDownloadBtn}
                  onClick={() => onExport?.({ format: exportFormat, columns: selectedCols })}
                >
                  <IconDownload size={14} />
                  Download {exportFormat.toUpperCase()}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {savedChips.length > 0 && (
        <div className={styles.chipsRow}>
          <span className={styles.chipsRowLabel}>Saved:</span>
          {savedChips.map((c) => (
            <EntgraChip key={c.id} tone="neutral" icon={IconBookmark} onRemove={() => onRemoveSavedChip?.(c.id)}>
              {c.label}
            </EntgraChip>
          ))}
        </div>
      )}

      {filterOpen && (
        <div className={styles.filterPanel}>
          <EntgraAdvancedFilterBuilder
            fieldOptions={fieldOptions}
            operatorOptions={operatorOptions}
            conditions={effectiveConds}
            match={match ?? currentMatch}
            headerVariant="panel"
            showSaveFilter
            onSaveFilter={() => setViewsOpen(true)}
            onConditionsChange={(next) => {
              if (conditions === undefined) setConds(next);
              onConditionsChange?.(next);
            }}
            onMatchChange={(m) => {
              if (match === undefined) setCurrentMatch(m);
              onMatchChange?.(m);
            }}
            onApply={onApplyFilters}
            onClear={clearAll}
          />
        </div>
      )}

      {isActive && (
        <div className={styles.chipsRow}>
          {effectiveConds.map((c) => (
            <EntgraChip key={c.id} tone="neutral" onRemove={() => removeCondition(c.id)}>
              {c.field} {c.operator} {c.value}
            </EntgraChip>
          ))}
          <button type="button" className={styles.clearAllLink} onClick={clearAll}>
            Clear all
          </button>
        </div>
      )}

      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
}

export default EntgraTableFilterBar;
