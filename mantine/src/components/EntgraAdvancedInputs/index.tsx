import React, { useEffect, useRef, useState } from 'react';
import { Slider } from '@mantine/core';
import { IconMinus, IconPlus, IconSearch, IconStar, IconUpload, IconFile, IconX } from '@tabler/icons-react';
import { EntgraChip } from '../EntgraChip';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type {
  EntgraCurrencyInputProps,
  EntgraNumberStepperProps,
  EntgraLookupInputProps,
  EntgraLookupOption,
  EntgraTagInputProps,
  EntgraRatingInputProps,
  EntgraSliderInputProps,
  EntgraFileUploadProps,
} from './types';

function formatCurrencyText(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function parseCurrencyText(s: string) {
  const n = parseFloat(s.replace(/[^0-9.-]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

/** Formatted amount with a currency symbol/code affix. Right-aligned, tabular numerals, commits on blur. */
export function EntgraCurrencyInput({
  label,
  helperText,
  error,
  value,
  defaultValue = 0,
  onChange,
  currency = 'LKR',
  currencyPosition = 'left',
  placeholder,
  disabled,
  name,
  id,
  className,
  style,
}: EntgraCurrencyInputProps) {
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState(defaultValue);
  const current = isControlled ? value : innerValue;
  const [focused, setFocused] = useState(false);
  const [text, setText] = useState(() => formatCurrencyText(current));

  useEffect(() => {
    if (!focused) setText(formatCurrencyText(current));
  }, [current, focused]);

  const commit = (raw: string) => {
    const parsed = parseCurrencyText(raw);
    if (!isControlled) setInnerValue(parsed);
    onChange?.(parsed);
    setText(formatCurrencyText(parsed));
  };

  return (
    <div className={cx(styles.fieldBlock, className)} style={style}>
      {label && (
        <label className={cx(styles.label, error && styles.labelError)} htmlFor={id}>
          {label}
        </label>
      )}
      <div
        className={cx(
          styles.affixBox,
          focused && styles.affixBoxFocus,
          error && styles.affixBoxError,
          disabled && styles.affixBoxDisabled,
        )}
      >
        {currencyPosition === 'left' && <span className={cx(styles.affix, styles.affixLeft)}>{currency}</span>}
        <input
          id={id}
          name={name}
          className={styles.currencyInput}
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={() => {
            setFocused(true);
            setText(String(current));
          }}
          onChange={(e) => setText(e.currentTarget.value)}
          onBlur={() => {
            setFocused(false);
            commit(text);
          }}
        />
        {currencyPosition === 'right' && <span className={cx(styles.affix, styles.affixRight)}>{currency}</span>}
      </div>
      {(helperText || error) && <div className={cx(styles.helper, error && styles.helperError)}>{error || helperText}</div>}
    </div>
  );
}

/** Number input flanked by decrement/increment buttons. Clamps to `min`/`max`. */
export function EntgraNumberStepper({
  label,
  helperText,
  error,
  value,
  defaultValue = 0,
  onChange,
  min,
  max,
  step = 1,
  disabled,
  name,
  id,
  className,
  style,
}: EntgraNumberStepperProps) {
  const [innerValue, setInnerValue] = useState(defaultValue);
  const current = value ?? innerValue;

  const setValue = (n: number) => {
    let next = n;
    if (min !== undefined) next = Math.max(min, next);
    if (max !== undefined) next = Math.min(max, next);
    if (value === undefined) setInnerValue(next);
    onChange?.(next);
  };

  const decDisabled = disabled || (min !== undefined && current <= min);
  const incDisabled = disabled || (max !== undefined && current >= max);

  return (
    <div className={cx(styles.fieldBlock, className)} style={style}>
      {label && (
        <label className={cx(styles.label, error && styles.labelError)} htmlFor={id}>
          {label}
        </label>
      )}
      <div className={cx(styles.stepperBox, error && styles.affixBoxError, disabled && styles.affixBoxDisabled)}>
        <button type="button" className={styles.stepperBtn} onClick={() => setValue(current - step)} disabled={decDisabled} aria-label="Decrease">
          <IconMinus size={14} />
        </button>
        <input
          id={id}
          name={name}
          className={styles.stepperInput}
          value={current}
          disabled={disabled}
          onChange={(e) => {
            const n = Number(e.currentTarget.value);
            if (!Number.isNaN(n)) setValue(n);
          }}
        />
        <button type="button" className={styles.stepperBtn} onClick={() => setValue(current + step)} disabled={incDisabled} aria-label="Increase">
          <IconPlus size={14} />
        </button>
      </div>
      {(helperText || error) && <div className={cx(styles.helper, error && styles.helperError)}>{error || helperText}</div>}
    </div>
  );
}

/** Async typeahead — debounces `onSearch`, shows a loading state, and drops down matching results. */
export function EntgraLookupInput({
  label,
  helperText,
  error,
  value,
  defaultValue = '',
  onChange,
  onSelect,
  onSearch,
  debounceMs = 300,
  placeholder,
  minQueryLength = 2,
  noResultsText = 'No results',
  disabled,
  icon: Icon = IconSearch,
  className,
  style,
}: EntgraLookupInputProps) {
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState(defaultValue);
  const query = isControlled ? value : innerValue;
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [options, setOptions] = useState<EntgraLookupOption[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const requestId = useRef(0);
  const onSearchRef = useRef(onSearch);
  onSearchRef.current = onSearch;

  const setQuery = (v: string) => {
    if (!isControlled) setInnerValue(v);
    onChange?.(v);
  };

  useEffect(() => {
    if (query.trim().length < minQueryLength) {
      setOptions([]);
      setLoading(false);
      return;
    }
    const id = ++requestId.current;
    setLoading(true);
    const timer = setTimeout(() => {
      onSearchRef
        .current(query)
        .then((results) => {
          if (requestId.current === id) {
            setOptions(results);
            setLoading(false);
          }
        })
        .catch(() => {
          if (requestId.current === id) {
            setOptions([]);
            setLoading(false);
          }
        });
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [query, debounceMs, minQueryLength]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const select = (opt: EntgraLookupOption) => {
    setQuery(typeof opt.label === 'string' ? opt.label : opt.value);
    onSelect?.(opt);
    setOpen(false);
  };

  const showDropdown = open && query.trim().length >= minQueryLength;

  return (
    <div className={cx(styles.fieldBlock, className)} style={style} ref={containerRef}>
      {label && <label className={cx(styles.label, error && styles.labelError)}>{label}</label>}
      <div className={styles.lookupWrap}>
        <Icon size={15} className={styles.lookupIcon} />
        <input
          className={cx(styles.lookupInput, showDropdown && styles.lookupInputOpen, error && styles.affixBoxError)}
          value={query}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => {
            setQuery(e.currentTarget.value);
            setOpen(true);
          }}
          onFocus={() => query.trim().length >= minQueryLength && setOpen(true)}
        />
        {showDropdown && (
          <div className={styles.lookupDropdown}>
            {loading && <div className={styles.lookupStatus}>Searching…</div>}
            {!loading && options.length === 0 && <div className={styles.lookupStatus}>{noResultsText}</div>}
            {!loading &&
              options.map((opt) => (
                <div key={opt.value} className={styles.lookupOption} onClick={() => select(opt)}>
                  <span className={styles.lookupOptionLabel}>{opt.label}</span>
                  {opt.meta && <span className={styles.lookupOptionMeta}> · {opt.meta}</span>}
                </div>
              ))}
          </div>
        )}
      </div>
      {(helperText || error) && <div className={cx(styles.helper, error && styles.helperError)}>{error || helperText}</div>}
    </div>
  );
}

/** Free-entry tag/chip field. Type + Enter (or comma) to add, Backspace on an empty draft removes the last tag. */
export function EntgraTagInput({
  label,
  helperText,
  error,
  value,
  defaultValue = [],
  onChange,
  placeholder = 'Add tag…',
  disabled,
  maxTags,
  className,
  style,
}: EntgraTagInputProps) {
  const isControlled = value !== undefined;
  const [innerTags, setInnerTags] = useState<string[]>(defaultValue);
  const tags = isControlled ? value : innerTags;
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const setTags = (next: string[]) => {
    if (!isControlled) setInnerTags(next);
    onChange?.(next);
  };

  const atLimit = maxTags !== undefined && tags.length >= maxTags;

  const addTag = () => {
    const t = draft.trim();
    setDraft('');
    if (!t || atLimit || tags.includes(t)) return;
    setTags([...tags, t]);
  };

  const removeTag = (idx: number) => setTags(tags.filter((_, i) => i !== idx));

  return (
    <div className={cx(styles.fieldBlock, className)} style={style}>
      {label && <label className={cx(styles.label, error && styles.labelError)}>{label}</label>}
      <div
        className={cx(styles.tagWrap, error && styles.affixBoxError, disabled && styles.affixBoxDisabled)}
        onClick={() => inputRef.current?.focus()}
      >
        {tags.map((tag, i) => (
          <EntgraChip key={`${tag}-${i}`} tone="neutral" onRemove={disabled ? undefined : () => removeTag(i)}>
            {tag}
          </EntgraChip>
        ))}
        <input
          ref={inputRef}
          className={styles.tagInput}
          placeholder={tags.length === 0 ? placeholder : undefined}
          value={draft}
          disabled={disabled || atLimit}
          onChange={(e) => setDraft(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              addTag();
            } else if (e.key === 'Backspace' && draft === '' && tags.length > 0) {
              removeTag(tags.length - 1);
            }
          }}
          onBlur={addTag}
        />
      </div>
      {(helperText || error) && <div className={cx(styles.helper, error && styles.helperError)}>{error || helperText}</div>}
    </div>
  );
}

/** Star rating — click to set, hover previews the value before committing. */
export function EntgraRatingInput({
  label,
  helperText,
  value,
  defaultValue = 0,
  onChange,
  count = 5,
  disabled,
  readOnly,
  className,
  style,
}: EntgraRatingInputProps) {
  const [innerValue, setInnerValue] = useState(defaultValue);
  const current = value ?? innerValue;
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const interactive = !disabled && !readOnly;
  const display = hoverValue ?? current;

  const setValue = (n: number) => {
    if (value === undefined) setInnerValue(n);
    onChange?.(n);
  };

  return (
    <div className={cx(styles.fieldBlock, className)} style={style}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={cx(styles.ratingRow, !interactive && styles.ratingRowStatic)} onMouseLeave={() => setHoverValue(null)}>
        {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
          <IconStar
            key={n}
            size={26}
            stroke={1.5}
            fill={n <= display ? 'currentColor' : 'none'}
            className={cx(styles.star, n <= display && styles.starActive)}
            onMouseEnter={() => interactive && setHoverValue(n)}
            onClick={() => interactive && setValue(n)}
          />
        ))}
      </div>
      {helperText && <div className={styles.helper}>{helperText}</div>}
    </div>
  );
}

/** Range slider built on Mantine's `Slider`, restyled to the accent color. */
export function EntgraSliderInput({
  label,
  helperText,
  value,
  defaultValue = 0,
  onChange,
  onChangeEnd,
  min = 0,
  max = 100,
  step = 1,
  formatValue,
  disabled,
  className,
  style,
}: EntgraSliderInputProps) {
  const [innerValue, setInnerValue] = useState(defaultValue);
  const current = value ?? innerValue;

  const handleChange = (n: number) => {
    if (value === undefined) setInnerValue(n);
    onChange?.(n);
  };

  return (
    <div className={cx(styles.fieldBlock, className)} style={style}>
      {label && (
        <label className={styles.label}>
          {label}
          {formatValue ? ` (${formatValue(current)})` : ''}
        </label>
      )}
      <Slider
        value={current}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        label={null}
        onChange={handleChange}
        onChangeEnd={onChangeEnd}
        className={styles.slider}
        classNames={{ track: styles.sliderTrack, bar: styles.sliderBar, thumb: styles.sliderThumb }}
      />
      {helperText && <div className={styles.helper}>{helperText}</div>}
    </div>
  );
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function fileTone(name: string): 'danger' | 'info' | 'neutral' {
  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  if (ext === 'pdf') return 'danger';
  if (['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp'].includes(ext)) return 'info';
  return 'neutral';
}

/** Dropzone + file list with per-row remove. Reports the whole file set via `onFilesChange`. */
export function EntgraFileUpload({
  label,
  helperText = 'Up to 10 MB per file',
  value,
  defaultValue = [],
  onFilesChange,
  accept,
  multiple = true,
  maxSizeMb,
  disabled,
  className,
  style,
}: EntgraFileUploadProps) {
  const isControlled = value !== undefined;
  const [innerFiles, setInnerFiles] = useState<File[]>(defaultValue);
  const current = isControlled ? value : innerFiles;
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const setFiles = (next: File[]) => {
    if (!isControlled) setInnerFiles(next);
    onFilesChange?.(next);
  };

  const addFiles = (list: FileList | null) => {
    if (!list || disabled) return;
    let incoming = Array.from(list);
    if (maxSizeMb !== undefined) incoming = incoming.filter((f) => f.size <= maxSizeMb * 1024 * 1024);
    setFiles(multiple ? [...current, ...incoming] : incoming.slice(0, 1));
  };

  const removeFile = (idx: number) => setFiles(current.filter((_, i) => i !== idx));

  return (
    <div className={cx(styles.fieldBlock, className)} style={style}>
      {label && <label className={styles.label}>{label}</label>}
      <div
        className={cx(styles.dropzone, dragOver && styles.dropzoneActive, disabled && styles.affixBoxDisabled)}
        onClick={() => !disabled && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          addFiles(e.dataTransfer.files);
        }}
      >
        <div className={styles.dropzoneIcon}>
          <IconUpload size={19} />
        </div>
        <div className={styles.dropzoneText}>
          <span className={styles.dropzoneLink}>Click to upload</span> or drag &amp; drop
        </div>
        {helperText && <div className={styles.dropzoneHint}>{helperText}</div>}
        <input
          ref={inputRef}
          type="file"
          className={styles.hiddenInput}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            addFiles(e.currentTarget.files);
            e.currentTarget.value = '';
          }}
        />
      </div>
      {current.length > 0 && (
        <div className={styles.fileList}>
          {current.map((f, i) => (
            <div key={`${f.name}-${i}`} className={styles.fileRow}>
              <div className={cx(styles.fileIcon, styles[`fileIcon_${fileTone(f.name)}`])}>
                <IconFile size={15} />
              </div>
              <div className={styles.fileInfo}>
                <div className={styles.fileName}>{f.name}</div>
                <div className={styles.fileSize}>{formatBytes(f.size)}</div>
              </div>
              <button type="button" className={styles.fileRemove} onClick={() => removeFile(i)} aria-label={`Remove ${f.name}`}>
                <IconX size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
