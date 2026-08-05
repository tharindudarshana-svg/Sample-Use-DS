import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraCheckboxProps extends EntgraPassthroughProps {
  label?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  indeterminate?: boolean;
  disabled?: boolean;
  name?: string;
  value?: string;
}

export interface EntgraRadioOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface EntgraRadioGroupProps extends EntgraPassthroughProps {
  options: EntgraRadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
  /** @default 'column' */
  direction?: 'row' | 'column';
}

export interface EntgraSwitchProps extends EntgraPassthroughProps {
  label?: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  name?: string;
}
