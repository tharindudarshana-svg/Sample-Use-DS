import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraOption, EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraFormFieldType = 'text' | 'password' | 'search' | 'textarea' | 'select';

export interface EntgraFormFieldProps extends EntgraPassthroughProps {
  /** @default 'text' */
  type?: EntgraFormFieldType;
  label?: ReactNode;
  helperText?: ReactNode;
  /** Presence of a truthy value switches the field into its error state (red border/ring, red helper text). */
  error?: ReactNode;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  /** Options for `type="select"`. */
  options?: EntgraOption[];
  /** Rows for `type="textarea"`. @default 3 */
  rows?: number;
  /** Leading icon — used automatically for `type="search"`, optional otherwise. */
  icon?: EntgraIconType;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
}
