import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraCurrencyInputProps extends EntgraPassthroughProps {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Symbol or ISO code shown as an affix. @default 'LKR' */
  currency?: string;
  /** @default 'left' */
  currencyPosition?: 'left' | 'right';
  placeholder?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
}

export interface EntgraNumberStepperProps extends EntgraPassthroughProps {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  /** Amount added/subtracted per click. @default 1 */
  step?: number;
  disabled?: boolean;
  name?: string;
  id?: string;
}

export interface EntgraLookupOption {
  value: string;
  label: ReactNode;
  meta?: ReactNode;
}

export interface EntgraLookupInputProps extends EntgraPassthroughProps {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Fires when a result row is picked. */
  onSelect?: (option: EntgraLookupOption) => void;
  /** Called with the current query after the debounce window elapses. */
  onSearch: (query: string) => Promise<EntgraLookupOption[]>;
  /** @default 300 */
  debounceMs?: number;
  placeholder?: string;
  /** Query length before a search fires. @default 2 */
  minQueryLength?: number;
  noResultsText?: ReactNode;
  disabled?: boolean;
  icon?: EntgraIconType;
}

export interface EntgraTagInputProps extends EntgraPassthroughProps {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Stops accepting new tags once reached. */
  maxTags?: number;
}

export interface EntgraRatingInputProps extends EntgraPassthroughProps {
  label?: ReactNode;
  helperText?: ReactNode;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Number of stars. @default 5 */
  count?: number;
  disabled?: boolean;
  readOnly?: boolean;
}

export interface EntgraSliderInputProps extends EntgraPassthroughProps {
  label?: ReactNode;
  helperText?: ReactNode;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Fires once on release, e.g. to submit a value that changes as the user drags. */
  onChangeEnd?: (value: number) => void;
  /** @default 0 */
  min?: number;
  /** @default 100 */
  max?: number;
  /** @default 1 */
  step?: number;
  /** Formats the value echoed next to the label, e.g. `(v) => \`${v} A\`` . */
  formatValue?: (value: number) => string;
  disabled?: boolean;
}

export interface EntgraFileUploadProps extends EntgraPassthroughProps {
  label?: ReactNode;
  /** Shown as the small hint line inside the dropzone (e.g. "PDF, PNG or JPG · up to 10 MB"). */
  helperText?: ReactNode;
  value?: File[];
  defaultValue?: File[];
  onFilesChange?: (files: File[]) => void;
  accept?: string;
  /** @default true */
  multiple?: boolean;
  maxSizeMb?: number;
  disabled?: boolean;
}
