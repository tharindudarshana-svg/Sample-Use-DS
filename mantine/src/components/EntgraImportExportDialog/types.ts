import type { EntgraOption, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraImportColumnMapping {
  /** The header as it appears in the uploaded file, e.g. `"Acc No"`. */
  sourceHeader: string;
  /** Currently mapped system field value, or `''`/`null` for "— Skip —". */
  targetField: string | null;
}

export interface EntgraExportFormatOption {
  value: string;
  label: string;
  description?: string;
}

export interface EntgraImportExportDialogProps extends EntgraPassthroughProps {
  mode: 'import' | 'export';

  // --- import ---
  /** Name of the uploaded file, e.g. `"accounts-jan.csv"`. */
  fileName?: string;
  rowCount?: number;
  mappings?: EntgraImportColumnMapping[];
  /** System fields offered in each row's dropdown. A leading "— Skip —" option is added automatically. */
  fieldOptions?: EntgraOption[];
  onMappingChange?: (index: number, targetField: string) => void;
  onCancel?: () => void;
  onImport?: () => void;
  mapColumnsTitle?: string;
  cancelLabel?: string;
  /** @default `Import {rowCount} rows` */
  importLabel?: string;
  skipOptionLabel?: string;

  // --- export ---
  exportTitle?: string;
  exportFormats?: EntgraExportFormatOption[];
  exportFormat?: string;
  defaultExportFormat?: string;
  onExportFormatChange?: (value: string) => void;
  onExport?: () => void;
  downloadLabel?: string;
}
