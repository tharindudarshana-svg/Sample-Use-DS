import React, { forwardRef } from 'react';
import { TextInput, PasswordInput, Textarea, Select } from '@mantine/core';
import { IconSearch, IconChevronDown } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraFormFieldProps } from './types';

/**
 * Label above the field, helper or error below — the base field pattern used
 * across every Ash form. Focus draws an accent ring; errors switch the
 * border and helper to danger. Every field keeps a 44px minimum hit height.
 */
export const EntgraFormField = forwardRef<HTMLInputElement, EntgraFormFieldProps>(function EntgraFormField(
  {
    type = 'text',
    label,
    helperText,
    error,
    placeholder,
    value,
    defaultValue,
    onChange,
    onBlur,
    options = [],
    rows = 3,
    icon: Icon,
    disabled = false,
    required = false,
    name,
    id,
    className,
    style,
  },
  ref,
) {
  const classNames = {
    label: cx(styles.label, Boolean(error) && styles.labelError),
    input: cx(styles.input, Boolean(error) && styles.inputError),
    description: styles.helper,
    error: cx(styles.helper, styles.helperError),
    section: styles.section,
  };
  const shared = {
    label,
    description: !error ? helperText : undefined,
    error,
    placeholder,
    disabled,
    required,
    name,
    id,
    classNames,
    className,
    style,
    onBlur,
  } as const;

  if (type === 'textarea') {
    return (
      <Textarea
        {...shared}
        rows={rows}
        value={value}
        defaultValue={defaultValue}
        onChange={(e) => onChange?.(e.currentTarget.value)}
      />
    );
  }

  if (type === 'select') {
    return (
      <Select
        {...shared}
        data={options.map((o) => ({ value: String(o.value), label: String(o.label), disabled: o.disabled }))}
        value={value ?? null}
        defaultValue={defaultValue}
        onChange={(v) => onChange?.(v ?? '')}
        rightSection={<IconChevronDown size={16} color="var(--entgra-ash-400)" />}
        allowDeselect={false}
        comboboxProps={{ shadow: 'md' }}
      />
    );
  }

  if (type === 'password') {
    return (
      <PasswordInput
        {...shared}
        value={value}
        defaultValue={defaultValue}
        onChange={(e) => onChange?.(e.currentTarget.value)}
        ref={ref as any}
      />
    );
  }

  return (
    <TextInput
      {...shared}
      type={type === 'search' ? 'search' : 'text'}
      value={value}
      defaultValue={defaultValue}
      onChange={(e) => onChange?.(e.currentTarget.value)}
      leftSection={type === 'search' ? <IconSearch size={16} color="var(--entgra-ash-400)" /> : Icon ? <Icon size={16} /> : undefined}
      ref={ref}
    />
  );
});

export default EntgraFormField;
