import React, { useState } from 'react';
import { Menu } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';
import { EntgraButton } from '../EntgraButton';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraSplitButtonProps, EntgraButtonGroupProps, EntgraFabProps, EntgraFabPosition } from './types';

/** A default (primary) action plus a caret that opens a menu of alternative actions. */
export function EntgraSplitButton({ label, onClick, actions, size = 'md', disabled, loading, className, style }: EntgraSplitButtonProps) {
  return (
    <div className={cx(styles.splitButton, className)} style={style}>
      <EntgraButton
        variant="primary"
        size={size}
        onClick={onClick}
        disabled={disabled}
        loading={loading}
        style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
      >
        {label}
      </EntgraButton>
      <Menu shadow="md" width={200} position="bottom-end" withinPortal>
        <Menu.Target>
          <button type="button" className={cx(styles.splitCaret, styles[size])} disabled={disabled} aria-label="More actions">
            <IconChevronDown size={14} stroke={2.4} />
          </button>
        </Menu.Target>
        <Menu.Dropdown>
          {actions.map((action, i) => {
            const Icon = action.icon;
            return (
              <Menu.Item
                key={action.key ?? i}
                leftSection={Icon ? <Icon size={15} /> : undefined}
                disabled={action.disabled}
                onClick={action.onClick}
              >
                {action.label}
              </Menu.Item>
            );
          })}
        </Menu.Dropdown>
      </Menu>
    </div>
  );
}

/** Segmented, connected button group for view switches — one option active at a time. */
export function EntgraButtonGroup({ options, value, defaultValue, onChange, size = 'md', className, style }: EntgraButtonGroupProps) {
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState(defaultValue ?? options[0]?.value);
  const current = isControlled ? value : innerValue;

  const select = (v: string) => {
    if (!isControlled) setInnerValue(v);
    onChange?.(v);
  };

  return (
    <div className={cx(styles.buttonGroup, className)} style={style} role="group">
      {options.map((opt) => {
        const Icon = opt.icon;
        const active = opt.value === current;
        return (
          <button
            key={opt.value}
            type="button"
            className={cx(styles.groupBtn, styles[size], active && styles.groupBtnActive)}
            disabled={opt.disabled}
            aria-pressed={active}
            onClick={() => select(opt.value)}
          >
            {Icon && <Icon size={14} />}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

const FAB_POSITION_CLASS: Record<Exclude<EntgraFabPosition, 'static'>, string> = {
  'bottom-right': styles.fabPosBottomRight,
  'bottom-left': styles.fabPosBottomLeft,
  'top-right': styles.fabPosTopRight,
  'top-left': styles.fabPosTopLeft,
};

/** Floating action button — a fixed-position circular accent button, optionally with a label that expands on hover. */
export function EntgraFab({
  icon: Icon,
  label,
  onClick,
  'aria-label': ariaLabel,
  disabled,
  position = 'bottom-right',
  className,
  style,
}: EntgraFabProps) {
  return (
    <button
      type="button"
      className={cx(
        styles.fab,
        Boolean(label) && styles.fabExpandable,
        position !== 'static' && styles.fabFixed,
        position !== 'static' && FAB_POSITION_CLASS[position],
        className,
      )}
      style={style}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel ?? (typeof label === 'string' ? label : 'Action')}
    >
      <Icon size={22} stroke={2.4} className={styles.fabIcon} />
      {label && <span className={styles.fabLabel}>{label}</span>}
    </button>
  );
}
