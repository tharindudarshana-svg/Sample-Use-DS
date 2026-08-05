import React, { useState } from 'react';
import { IconChevronDown, IconPlus, IconTrash, IconBookmark } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraAdvancedFilterBuilderProps, EntgraFilterCondition, EntgraFilterMatch } from './types';

let seq = 0;
const nextId = () => `cond-${Date.now().toString(36)}-${seq++}`;

function emptyCondition(fieldOptions: { value: string | number }[], operatorOptions: { value: string | number }[]): EntgraFilterCondition {
  return {
    id: nextId(),
    field: String(fieldOptions[0]?.value ?? ''),
    operator: String(operatorOptions[0]?.value ?? ''),
    value: '',
  };
}

/**
 * The condition-builder card used standalone ("Unified advance filter") and
 * embedded inside `EntgraTableFilterBar`'s filter panel. ALL/ANY match
 * logic, add/remove field · operator · value rows, Clear all / Apply.
 */
export function EntgraAdvancedFilterBuilder({
  fieldOptions,
  operatorOptions,
  conditions,
  defaultConditions,
  onConditionsChange,
  match,
  defaultMatch = 'all',
  onMatchChange,
  onApply,
  onClear,
  showSaveFilter = false,
  onSaveFilter,
  headerVariant = 'standalone',
  className,
  style,
}: EntgraAdvancedFilterBuilderProps) {
  const [innerConds, setInnerConds] = useState<EntgraFilterCondition[]>(
    defaultConditions && defaultConditions.length > 0 ? defaultConditions : [emptyCondition(fieldOptions, operatorOptions)],
  );
  const [innerMatch, setInnerMatch] = useState<EntgraFilterMatch>(defaultMatch);

  const conds = conditions ?? innerConds;
  const currentMatch = match ?? innerMatch;

  const setConds = (next: EntgraFilterCondition[]) => {
    if (conditions === undefined) setInnerConds(next);
    onConditionsChange?.(next);
  };
  const setMatch = (m: EntgraFilterMatch) => {
    if (match === undefined) setInnerMatch(m);
    onMatchChange?.(m);
  };

  const updateCond = (id: string, patch: Partial<EntgraFilterCondition>) =>
    setConds(conds.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  const removeCond = (id: string) => setConds(conds.filter((c) => c.id !== id));
  const addCond = () => setConds([...conds, emptyCondition(fieldOptions, operatorOptions)]);
  const clearAll = () => {
    setConds([emptyCondition(fieldOptions, operatorOptions)]);
    setMatch('all');
    onClear?.();
  };
  const apply = () => onApply?.({ match: currentMatch, conditions: conds });

  const matchToggle = (
    <span className={styles.matchToggle}>
      <button type="button" className={cx(styles.matchBtn, currentMatch === 'all' && styles.matchBtnActive)} onClick={() => setMatch('all')}>
        {headerVariant === 'panel' ? 'ALL' : 'all'}
      </button>
      <button type="button" className={cx(styles.matchBtn, currentMatch === 'any' && styles.matchBtnActive)} onClick={() => setMatch('any')}>
        {headerVariant === 'panel' ? 'ANY' : 'any'}
      </button>
    </span>
  );

  return (
    <div className={cx(styles.card, headerVariant === 'panel' && styles.panel, className)} style={style}>
      <div className={styles.header}>
        <span className={styles.headerText}>
          Show records where
          {matchToggle}
          {headerVariant === 'panel' ? 'of the conditions match' : 'of the following are true:'}
        </span>
      </div>

      <div className={styles.body}>
        <div className={styles.condList}>
          {conds.map((c) => (
            <div key={c.id} className={styles.condRow}>
              <div className={styles.selectWrap}>
                <select className={styles.select} value={c.field} onChange={(e) => updateCond(c.id, { field: e.currentTarget.value })}>
                  {fieldOptions.map((f) => (
                    <option key={String(f.value)} value={String(f.value)}>
                      {String(f.label)}
                    </option>
                  ))}
                </select>
                <IconChevronDown size={14} className={styles.chevron} />
              </div>
              <div className={cx(styles.selectWrap, styles.op)}>
                <select className={styles.select} value={c.operator} onChange={(e) => updateCond(c.id, { operator: e.currentTarget.value })}>
                  {operatorOptions.map((o) => (
                    <option key={String(o.value)} value={String(o.value)}>
                      {String(o.label)}
                    </option>
                  ))}
                </select>
                <IconChevronDown size={14} className={styles.chevron} />
              </div>
              <input
                className={styles.valueInput}
                placeholder="Value"
                value={c.value}
                onChange={(e) => updateCond(c.id, { value: e.currentTarget.value })}
              />
              <button type="button" aria-label="remove condition" className={styles.removeBtn} onClick={() => removeCond(c.id)}>
                <IconTrash size={15} />
              </button>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <button type="button" className={styles.addCondBtn} onClick={addCond}>
            <IconPlus size={14} stroke={2.4} />
            Add condition
          </button>
          <div className={styles.footerActions}>
            {showSaveFilter && (
              <button type="button" className={styles.secondaryBtn} onClick={onSaveFilter}>
                <IconBookmark size={14} />
                Save filter
              </button>
            )}
            <button type="button" className={styles.secondaryBtn} onClick={clearAll}>
              Clear all
            </button>
            <button type="button" className={styles.applyBtn} onClick={apply}>
              Apply filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EntgraAdvancedFilterBuilder;
