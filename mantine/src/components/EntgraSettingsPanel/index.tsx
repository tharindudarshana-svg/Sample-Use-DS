import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraSettingsPanelProps } from './types';

/**
 * The configuration surface: a settings nav on the left, grouped rows of
 * controls on the right — each row a label, a description, and a control
 * slot you own entirely (switch, select, input, whatever fits).
 */
export function EntgraSettingsPanel({
  navItems,
  activeNavItem,
  onNavChange,
  sections,
  className,
  style,
}: EntgraSettingsPanelProps) {
  const active = activeNavItem ?? navItems[0]?.id;

  return (
    <div className={cx(styles.panel, className)} style={style}>
      <nav className={styles.nav}>
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={cx(styles.navItem, item.id === active && styles.navItemActive)}
            aria-current={item.id === active || undefined}
            onClick={() => onNavChange?.(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className={styles.content}>
        {sections.map((section, si) => (
          <React.Fragment key={section.title ?? si}>
            {section.title && <div className={styles.sectionTitle}>{section.title}</div>}
            {section.rows.map((row, ri) => (
              <div className={styles.row} key={ri}>
                <div className={styles.rowText}>
                  <div className={styles.rowLabel}>{row.label}</div>
                  {row.description && <div className={styles.rowDescription}>{row.description}</div>}
                </div>
                <div className={styles.rowControl}>{row.control}</div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default EntgraSettingsPanel;
