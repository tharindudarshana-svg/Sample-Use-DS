import React, { useState } from 'react';
import { IconSearch, IconChevronDown, IconCheck } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraFilterFieldProps } from './types';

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
 * Every way a user narrows a dataset, as a single documented component with
 * a `type` per atom: search, select, multiselect, daterange, numberrange,
 * togglegroup. Compose the exact atoms a toolbar needs with `bare` to skip
 * the demo card wrapper.
 */
export function EntgraFilterField(props: EntgraFilterFieldProps) {
  const { type, title, description, bare = false, className, style } = props;
  const body = <FieldBody {...props} />;

  if (bare) {
    return (
      <div className={className} style={style}>
        {body}
      </div>
    );
  }

  return (
    <div className={cx(styles.card, className)} style={style}>
      {title && <div className={styles.title}>{title}</div>}
      {description && <div className={styles.desc}>{description}</div>}
      {body}
    </div>
  );
}

function FieldBody(props: EntgraFilterFieldProps) {
  switch (props.type) {
    case 'search':
      return <SearchField {...props} />;
    case 'select':
      return <SelectField {...props} />;
    case 'multiselect':
      return <MultiSelectField {...props} />;
    case 'daterange':
      return <DateRangeField {...props} />;
    case 'numberrange':
      return <NumberRangeField {...props} />;
    case 'togglegroup':
      return <ToggleGroupField {...props} />;
    default:
      return null;
  }
}

function SearchField({ value, onChange, placeholder = 'Search…' }: EntgraFilterFieldProps) {
  const [v, setV] = useUncontrolled(value, '', onChange);
  return (
    <div className={styles.inputWrap}>
      <IconSearch size={15} className={styles.icon} />
      <input
        className={cx(styles.input, styles.inputWithLeftIcon)}
        placeholder={placeholder}
        value={v}
        onChange={(e) => setV(e.currentTarget.value)}
      />
    </div>
  );
}

function SelectField({ value, onChange, options = [] }: EntgraFilterFieldProps) {
  const [v, setV] = useUncontrolled(value, options[0] ? String(options[0].value) : '', onChange);
  return (
    <div className={styles.inputWrap}>
      <select className={cx(styles.input, styles.select)} value={v} onChange={(e) => setV(e.currentTarget.value)}>
        {options.map((o) => (
          <option key={String(o.value)} value={String(o.value)} disabled={o.disabled}>
            {String(o.label)}
          </option>
        ))}
      </select>
      <IconChevronDown size={15} className={styles.chevron} />
    </div>
  );
}

function MultiSelectField({ selected, onSelectedChange, options = [] }: EntgraFilterFieldProps) {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useUncontrolled<string[]>(selected, [], onSelectedChange);

  const label = sel.length === 0 ? 'Any' : sel.length === 1 ? options.find((o) => String(o.value) === sel[0])?.label : `${sel.length} selected`;

  const toggleValue = (val: string) => {
    setSel(sel.includes(val) ? sel.filter((s) => s !== val) : [...sel, val]);
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className={styles.multiTrigger} onClick={() => setOpen((o) => !o)}>
        <span>{label}</span>
        <IconChevronDown size={15} className={cx(open && styles.multiCaretOpen)} />
      </div>
      {open && (
        <div className={styles.multiPanel}>
          {options.map((o) => {
            const checked = sel.includes(String(o.value));
            return (
              <div key={String(o.value)} className={styles.multiRow} onClick={() => toggleValue(String(o.value))}>
                <span className={cx(styles.box, checked && styles.boxChecked)}>
                  {checked && <IconCheck size={11} color="#fff" stroke={3.5} />}
                </span>
                <span style={{ fontSize: 13, color: 'var(--entgra-ash-700)' }}>{o.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DateRangeField({
  presets = [],
  activePreset,
  onPresetChange,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: EntgraFilterFieldProps) {
  const [preset, setPreset] = useUncontrolled(activePreset, presets[0] ? String(presets[0].value) : '', onPresetChange);
  const [start, setStart] = useUncontrolled(startDate, '', onStartDateChange);
  const [end, setEnd] = useUncontrolled(endDate, '', onEndDateChange);
  return (
    <div>
      <div className={styles.presetRow}>
        {presets.map((p) => (
          <button
            key={String(p.value)}
            type="button"
            className={cx(styles.presetBtn, preset === p.value && styles.presetBtnActive)}
            onClick={() => setPreset(String(p.value))}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className={styles.rangeRow}>
        <input type="date" className={cx(styles.input, styles.rangeInput)} value={start} onChange={(e) => setStart(e.currentTarget.value)} />
        <span className={styles.rangeSep}>to</span>
        <input type="date" className={cx(styles.input, styles.rangeInput)} value={end} onChange={(e) => setEnd(e.currentTarget.value)} />
      </div>
    </div>
  );
}

function NumberRangeField({ min, max, onMinChange, onMaxChange }: EntgraFilterFieldProps) {
  const [mn, setMn] = useUncontrolled(min, '', onMinChange);
  const [mx, setMx] = useUncontrolled(max, '', onMaxChange);
  return (
    <div className={styles.rangeRow}>
      <input className={cx(styles.input, styles.rangeInput)} placeholder="Min" value={mn} onChange={(e) => setMn(e.currentTarget.value)} />
      <span className={styles.rangeSep}>—</span>
      <input className={cx(styles.input, styles.rangeInput)} placeholder="Max" value={mx} onChange={(e) => setMx(e.currentTarget.value)} />
    </div>
  );
}

function ToggleGroupField({ segments = [], activeSegment, onSegmentChange }: EntgraFilterFieldProps) {
  const [active, setActive] = useUncontrolled(activeSegment, segments[0] ? String(segments[0].value) : '', onSegmentChange);
  return (
    <div className={styles.segmentGroup}>
      {segments.map((s) => (
        <button
          key={String(s.value)}
          type="button"
          className={cx(styles.segmentBtn, active === s.value && styles.segmentBtnActive)}
          onClick={() => setActive(String(s.value))}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}

export default EntgraFilterField;
