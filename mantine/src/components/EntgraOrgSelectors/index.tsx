import React, { useState } from 'react';
import { Menu } from '@mantine/core';
import { IconChevronDown, IconCheck } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraCompanySelectorProps, EntgraCurrencySelectorProps } from './types';

/** Multi-entity switcher for organisations that run several companies. */
export function EntgraCompanySelector({
  companies,
  value,
  defaultValue,
  onChange,
  label = 'Active company',
  className,
  style,
}: EntgraCompanySelectorProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? companies[0]?.id);
  const active = isControlled ? value : internalValue;
  const activeCompany = companies.find((c) => c.id === active) ?? companies[0];
  const [opened, setOpened] = useState(false);

  const select = (id: string) => {
    if (!isControlled) setInternalValue(id);
    onChange?.(id);
  };

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.cardLabel}>{label}</div>
      <Menu opened={opened} onChange={setOpened} width={280} shadow="md" position="bottom-start">
        <Menu.Target>
          <button type="button" className={cx(styles.trigger, opened && styles.triggerOpen)}>
            <span className={styles.triggerLeft}>
              <span className={styles.tile}>
                {activeCompany?.logoSrc ? (
                  <img src={activeCompany.logoSrc} alt="" className={styles.tileImg} />
                ) : (
                  activeCompany?.initials ?? activeCompany?.name?.slice(0, 2).toUpperCase()
                )}
              </span>
              <span className={styles.triggerText}>
                <div className={styles.triggerName}>{activeCompany?.name}</div>
                {activeCompany?.subtitle && <div className={styles.triggerSub}>{activeCompany.subtitle}</div>}
              </span>
            </span>
            <IconChevronDown size={16} className={cx(styles.chevron, opened && styles.chevronOpen)} />
          </button>
        </Menu.Target>
        <Menu.Dropdown className={styles.dropdown}>
          {companies.map((c) => (
            <Menu.Item key={c.id} onClick={() => select(c.id)} className={cx(styles.option, c.id === active && styles.optionActive)}>
              <span className={styles.tile}>
                {c.logoSrc ? <img src={c.logoSrc} alt="" className={styles.tileImg} /> : (c.initials ?? c.name.slice(0, 2).toUpperCase())}
              </span>
              <span className={styles.triggerText}>
                <div className={styles.triggerName}>{c.name}</div>
                {c.subtitle && <div className={styles.triggerSub}>{c.subtitle}</div>}
              </span>
              {c.id === active && <IconCheck size={15} stroke={3} className={styles.check} />}
            </Menu.Item>
          ))}
        </Menu.Dropdown>
      </Menu>
    </div>
  );
}

/** Currency picker that shows a live/example exchange rate next to each option. */
export function EntgraCurrencySelector({
  currencies,
  value,
  defaultValue,
  onChange,
  label = 'Currency',
  className,
  style,
}: EntgraCurrencySelectorProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? currencies[0]?.code);
  const active = isControlled ? value : internalValue;
  const activeCurrency = currencies.find((c) => c.code === active) ?? currencies[0];
  const [opened, setOpened] = useState(false);

  const select = (code: string) => {
    if (!isControlled) setInternalValue(code);
    onChange?.(code);
  };

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.cardLabel}>{label}</div>
      <Menu opened={opened} onChange={setOpened} width={300} shadow="md" position="bottom-start">
        <Menu.Target>
          <button type="button" className={cx(styles.trigger, opened && styles.triggerOpen)}>
            <span className={styles.triggerLeft}>
              <span className={cx(styles.tile, styles.tileNeutral)}>{activeCurrency?.symbol ?? activeCurrency?.code}</span>
              <span className={styles.triggerText}>
                <div className={styles.triggerName}>
                  {activeCurrency?.code} — {activeCurrency?.name}
                </div>
                {activeCurrency?.rate && <div className={styles.triggerSub}>{activeCurrency.rate}</div>}
              </span>
            </span>
            <IconChevronDown size={16} className={cx(styles.chevron, opened && styles.chevronOpen)} />
          </button>
        </Menu.Target>
        <Menu.Dropdown className={styles.dropdown}>
          {currencies.map((c) => (
            <Menu.Item
              key={c.code}
              onClick={() => select(c.code)}
              className={cx(styles.option, c.code === active && styles.optionActive)}
            >
              <span className={cx(styles.tile, styles.tileNeutral)}>{c.symbol ?? c.code}</span>
              <span className={styles.triggerText}>
                <div className={styles.triggerName}>
                  {c.code} — {c.name}
                </div>
                {c.rate && <div className={styles.triggerSub}>{c.rate}</div>}
              </span>
              {c.code === active && <IconCheck size={15} stroke={3} className={styles.check} />}
            </Menu.Item>
          ))}
        </Menu.Dropdown>
      </Menu>
    </div>
  );
}

export default EntgraCompanySelector;
