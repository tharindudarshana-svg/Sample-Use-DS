import React from 'react';
import { Checkbox, Radio, Switch } from '@mantine/core';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraCheckboxProps, EntgraRadioGroupProps, EntgraSwitchProps } from './types';

/** Multi-select control. Checked state fills with the accent color. */
export function EntgraCheckbox({
  label,
  checked,
  defaultChecked,
  onChange,
  indeterminate,
  disabled,
  name,
  value,
  className,
  style,
}: EntgraCheckboxProps) {
  return (
    <Checkbox
      label={label}
      checked={checked}
      defaultChecked={defaultChecked}
      indeterminate={indeterminate}
      disabled={disabled}
      name={name}
      value={value}
      className={cx(styles.checkboxRoot, className)}
      style={style}
      classNames={{ input: styles.checkboxInput, label: styles.checkboxLabel }}
      onChange={(e) => onChange?.(e.currentTarget.checked)}
    />
  );
}

/** One-of-many control. */
export function EntgraRadioGroup({
  options,
  value,
  defaultValue,
  onChange,
  name,
  disabled,
  direction = 'column',
  className,
  style,
}: EntgraRadioGroupProps) {
  return (
    <Radio.Group value={value} defaultValue={defaultValue} onChange={onChange} name={name} className={className} style={style}>
      <div className={direction === 'row' ? styles.radioGroupRow : styles.radioGroupColumn}>
        {options.map((opt) => (
          <Radio
            key={opt.value}
            value={opt.value}
            label={opt.label}
            disabled={disabled || opt.disabled}
            classNames={{ radio: styles.radioInput, icon: styles.radioIcon, label: styles.radioLabel }}
          />
        ))}
      </div>
    </Radio.Group>
  );
}

/** Instant on/off setting. */
export function EntgraSwitch({
  label,
  description,
  checked,
  defaultChecked,
  onChange,
  disabled,
  name,
  className,
  style,
}: EntgraSwitchProps) {
  return (
    <Switch
      label={label}
      description={description}
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      name={name}
      className={className}
      style={style}
      labelPosition="left"
      classNames={{ track: styles.switchTrack, label: styles.switchLabel, body: styles.switchBody }}
      onChange={(e) => onChange?.(e.currentTarget.checked)}
    />
  );
}

