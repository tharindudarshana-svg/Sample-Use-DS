import React, { useState } from 'react';
import { Popover } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraMegaMenuProps, EntgraMegaMenuLink, EntgraMegaMenuColumn } from './types';

/**
 * A wide dropdown grouping many destinations into labelled columns, for
 * products with navigation too deep for a simple menu. Renders inside a
 * `Popover` by default (`disablePopover` to embed inline, e.g. under a
 * header nav item you already position).
 */
export function EntgraMegaMenu({
  columns,
  helpPanel,
  onLinkClick,
  disablePopover = false,
  trigger,
  triggerLabel = 'Products',
  opened,
  defaultOpened = false,
  onOpenChange,
  className,
  style,
}: EntgraMegaMenuProps) {
  const [innerOpened, setInnerOpened] = useState(defaultOpened);
  const isOpened = opened ?? innerOpened;
  const setOpened = (next: boolean) => {
    if (opened === undefined) setInnerOpened(next);
    onOpenChange?.(next);
  };

  const handleLinkClick = (link: EntgraMegaMenuLink, column: EntgraMegaMenuColumn) => {
    link.onClick?.();
    onLinkClick?.(link, column);
    setOpened(false);
  };

  const panel = (
    <div className={cx(styles.panel, className)} style={style}>
      {columns.map((col) => (
        <div key={col.id} className={styles.column}>
          <div className={styles.columnLabel}>{col.label}</div>
          {col.links.map((link) => (
            <a
              key={link.id}
              href={link.href ?? '#'}
              className={styles.link}
              onClick={(e) => {
                if (!link.href) e.preventDefault();
                handleLinkClick(link, col);
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      ))}
      {helpPanel && (
        <div className={styles.helpPanel}>
          <div className={styles.helpTitle}>{helpPanel.title}</div>
          <p className={styles.helpBody}>{helpPanel.body}</p>
          <a
            href={helpPanel.href ?? '#'}
            className={styles.helpLink}
            onClick={(e) => {
              if (!helpPanel.href) e.preventDefault();
              helpPanel.onLinkClick?.();
              setOpened(false);
            }}
          >
            {helpPanel.linkLabel} →
          </a>
        </div>
      )}
    </div>
  );

  if (disablePopover) return panel;

  return (
    <Popover
      opened={isOpened}
      onChange={setOpened}
      position="bottom-start"
      offset={8}
      withinPortal
      classNames={{ dropdown: styles.popoverDropdown }}
    >
      <Popover.Target>
        {trigger ?? (
          <button type="button" className={styles.defaultTrigger} onClick={() => setOpened(!isOpened)}>
            {triggerLabel}
            <IconChevronDown size={14} className={cx(styles.triggerChevron, isOpened && styles.triggerChevronOpen)} />
          </button>
        )}
      </Popover.Target>
      <Popover.Dropdown>{panel}</Popover.Dropdown>
    </Popover>
  );
}

export default EntgraMegaMenu;
