import React, { useState } from 'react';
import { IconSearch, IconBookmark } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import { playEntgraSound } from '../../utils/sound';
import styles from './styles.module.css';
import type { EntgraAdvanceSearchProps } from './types';

/**
 * Global search surface — search input, scope pills, a live result list with
 * type badges, recent searches, and a collapsible field/operator/value
 * advanced row. Distinct from `EntgraAdvancedFilterBuilder`: this is
 * search-first (results as you type), the builder is filter-first
 * (structured conditions).
 */
export function EntgraAdvanceSearch({
  query,
  onQueryChange,
  placeholder = 'Search accounts, invoices, meters, revenue officers…',
  onEnter,
  scopes,
  activeScope,
  onScopeChange,
  results,
  resultsLabel = 'Results',
  recentSearches = [],
  advancedOpen,
  onAdvancedToggle,
  advancedFieldOptions = [],
  advancedOperatorOptions = [],
  onAdvancedApply,
  className,
  style,
}: EntgraAdvanceSearchProps) {
  const [innerQuery, setInnerQuery] = useState('');
  const [innerScope, setInnerScope] = useState(scopes[0] ? String(scopes[0].value) : '');
  const [innerAdvOpen, setInnerAdvOpen] = useState(false);
  const [advField, setAdvField] = useState(advancedFieldOptions[0] ? String(advancedFieldOptions[0].value) : '');
  const [advOp, setAdvOp] = useState(advancedOperatorOptions[0] ? String(advancedOperatorOptions[0].value) : '');
  const [advValue, setAdvValue] = useState('');

  const q = query ?? innerQuery;
  const scope = activeScope ?? innerScope;
  const advOpen = advancedOpen ?? innerAdvOpen;

  const setQuery = (v: string) => {
    if (query === undefined) setInnerQuery(v);
    onQueryChange?.(v);
  };
  const setScope = (v: string) => {
    if (activeScope === undefined) setInnerScope(v);
    onScopeChange?.(v);
  };
  const toggleAdvanced = () => {
    const next = !advOpen;
    if (advancedOpen === undefined) setInnerAdvOpen(next);
    onAdvancedToggle?.(next);
  };

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.searchWrap}>
        <IconSearch size={18} className={styles.searchIcon} />
        <input
          className={styles.searchInput}
          placeholder={placeholder}
          value={q}
          onChange={(e) => setQuery(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              playEntgraSound('click');
              onEnter?.();
            }
          }}
        />
      </div>

      <div className={styles.scopeRow}>
        {scopes.map((s) => (
          <button
            key={String(s.value)}
            type="button"
            className={cx(styles.scopeBtn, scope === s.value && styles.scopeBtnActive)}
            onClick={() => setScope(String(s.value))}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className={styles.resultsHead}>
        <span className={styles.resultsLabel}>{resultsLabel}</span>
        <span className={styles.hint}>
          Press <kbd className={styles.kbd}>↵</kbd> to open the first result
        </span>
      </div>

      <div className={styles.resultsList}>
        {results.map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.id} className={styles.resultRow} onClick={r.onOpen}>
              <div className={styles.resultIcon}>{Icon ? <Icon size={16} /> : null}</div>
              <div className={styles.resultBody}>
                <div className={styles.resultTitle}>{r.title}</div>
                {r.meta && <div className={styles.resultMeta}>{r.meta}</div>}
              </div>
              <span className={styles.resultType}>{r.type}</span>
            </div>
          );
        })}
      </div>

      <div className={styles.divider} />

      <div className={styles.footer}>
        <div className={styles.recent}>
          Recent:{' '}
          {recentSearches.map((r, i) => (
            <React.Fragment key={r.label}>
              {i > 0 && ', '}
              <button type="button" className={styles.recentLink} onClick={r.onClick}>
                {r.label}
              </button>
            </React.Fragment>
          ))}
        </div>
        {advancedFieldOptions.length > 0 && (
          <button type="button" className={styles.advancedToggle} onClick={toggleAdvanced}>
            <IconBookmark size={14} />
            {advOpen ? 'Hide advanced' : 'Advanced'}
          </button>
        )}
      </div>

      {advOpen && advancedFieldOptions.length > 0 && (
        <div className={styles.advancedRow}>
          <div className={styles.advancedFields}>
            <div className={styles.selectWrap}>
              <select className={styles.select} value={advField} onChange={(e) => setAdvField(e.currentTarget.value)}>
                {advancedFieldOptions.map((f) => (
                  <option key={String(f.value)} value={String(f.value)}>
                    {String(f.label)}
                  </option>
                ))}
              </select>
            </div>
            <div className={cx(styles.selectWrap, styles.op)}>
              <select className={styles.select} value={advOp} onChange={(e) => setAdvOp(e.currentTarget.value)}>
                {advancedOperatorOptions.map((o) => (
                  <option key={String(o.value)} value={String(o.value)}>
                    {String(o.label)}
                  </option>
                ))}
              </select>
            </div>
            <input
              className={styles.valueInput}
              placeholder="Value"
              value={advValue}
              onChange={(e) => {
                setAdvValue(e.currentTarget.value);
                onAdvancedApply?.({ field: advField, operator: advOp, value: e.currentTarget.value });
              }}
            />
          </div>
          <div className={styles.advancedNote}>
            Narrow results with field-level conditions — the same builder used by the Unified advance filter.
          </div>
        </div>
      )}
    </div>
  );
}

export default EntgraAdvanceSearch;
