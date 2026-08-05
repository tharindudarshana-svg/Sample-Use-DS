import React, { useState } from 'react';
import { Select } from '@mantine/core';
import { IconArrowRight, IconChevronDown } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraImportExportDialogProps } from './types';

const DEFAULT_FORMATS = [
  { value: 'csv', label: 'CSV', description: 'Comma-separated values' },
  { value: 'xlsx', label: 'Excel (.xlsx)', description: 'Formatted workbook' },
  { value: 'pdf', label: 'PDF', description: 'Print-ready report' },
];

/**
 * The CSV/Excel bridge: `mode="import"` renders the column-mapping step
 * (source header → system field, one Select per row); `mode="export"`
 * renders a format picker. Content only — wrap in `Modal`/`Drawer` for a
 * true dialog, or drop it straight into a page.
 */
export function EntgraImportExportDialog({
  mode,
  fileName,
  rowCount,
  mappings = [],
  fieldOptions = [],
  onMappingChange,
  onCancel,
  onImport,
  mapColumnsTitle = 'Map columns',
  cancelLabel = 'Cancel',
  importLabel,
  skipOptionLabel = '— Skip —',
  exportTitle = 'Export',
  exportFormats = DEFAULT_FORMATS,
  exportFormat,
  defaultExportFormat = exportFormats[0]?.value,
  onExportFormatChange,
  onExport,
  downloadLabel = 'Download',
  className,
  style,
}: EntgraImportExportDialogProps) {
  const isFormatControlled = exportFormat !== undefined;
  const [internalFormat, setInternalFormat] = useState(defaultExportFormat);
  const activeFormat = isFormatControlled ? exportFormat : internalFormat;

  const setFormat = (value: string) => {
    if (!isFormatControlled) setInternalFormat(value);
    onExportFormatChange?.(value);
  };

  if (mode === 'import') {
    const selectData = [
      { value: '', label: skipOptionLabel },
      ...fieldOptions.map((o) => ({ value: String(o.value), label: String(o.label), disabled: o.disabled })),
    ];

    return (
      <div className={cx(styles.card, className)} style={style}>
        <div className={styles.title}>{mapColumnsTitle}</div>
        {(fileName || rowCount !== undefined) && (
          <div className={styles.subtitle}>
            {fileName}
            {fileName && rowCount !== undefined ? ' · ' : ''}
            {rowCount !== undefined && `${rowCount.toLocaleString()} rows`}
          </div>
        )}
        <div className={styles.rows}>
          {mappings.map((m, i) => (
            <div className={styles.mapRow} key={`${m.sourceHeader}-${i}`}>
              <div className={styles.sourceHeader} title={m.sourceHeader}>
                &ldquo;{m.sourceHeader}&rdquo;
              </div>
              <IconArrowRight size={16} className={styles.arrow} />
              <Select
                className={styles.targetSelect}
                data={selectData}
                value={m.targetField ?? ''}
                onChange={(v) => onMappingChange?.(i, v ?? '')}
                allowDeselect={false}
                rightSection={<IconChevronDown size={13} color="var(--entgra-ash-400)" />}
                comboboxProps={{ shadow: 'md' }}
              />
            </div>
          ))}
        </div>
        <div className={styles.footer}>
          <button type="button" className={styles.btnGhost} onClick={onCancel}>
            {cancelLabel}
          </button>
          <button type="button" className={styles.btnPrimary} onClick={onImport}>
            {importLabel ?? (rowCount !== undefined ? `Import ${rowCount.toLocaleString()} rows` : 'Import')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.title} style={{ marginBottom: 18 }}>
        {exportTitle}
      </div>
      <div className={styles.formats}>
        {exportFormats.map((f) => {
          const active = f.value === activeFormat;
          return (
            <label key={f.value} className={cx(styles.formatOption, active && styles.formatOptionActive)}>
              <input
                type="radio"
                name="entgra-export-format"
                value={f.value}
                checked={active}
                onChange={() => setFormat(f.value)}
                style={{ display: 'none' }}
              />
              <span className={cx(styles.radioDot, active && styles.radioDotActive)}>
                {active && <span className={styles.radioDotFill} />}
              </span>
              <div>
                <div className={styles.formatLabel}>{f.label}</div>
                {f.description && <div className={styles.formatDescription}>{f.description}</div>}
              </div>
            </label>
          );
        })}
      </div>
      <button type="button" className={cx(styles.btnPrimary, styles.btnFull)} onClick={onExport}>
        {downloadLabel}
      </button>
    </div>
  );
}

export default EntgraImportExportDialog;
