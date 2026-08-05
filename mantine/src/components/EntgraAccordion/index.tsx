import React, { useState } from 'react';
import { IconChevronDown } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraAccordionProps } from './types';

/**
 * Progressive disclosure for FAQs and settings groups. One row open at a
 * time by default — pass `multiple` to allow several open together. Click
 * a row's header to expand/collapse it.
 */
export function EntgraAccordion({
  items,
  multiple = false,
  openIds,
  defaultOpenIds = [],
  onOpenChange,
  className,
  style,
}: EntgraAccordionProps) {
  const [openState, setOpenState] = useState<string[]>(defaultOpenIds);
  const effectiveOpen = openIds ?? openState;

  const setOpen = (ids: string[]) => {
    if (openIds === undefined) setOpenState(ids);
    onOpenChange?.(ids);
  };

  const toggle = (id: string) => {
    const isOpen = effectiveOpen.includes(id);
    if (multiple) {
      setOpen(isOpen ? effectiveOpen.filter((x) => x !== id) : [...effectiveOpen, id]);
    } else {
      setOpen(isOpen ? [] : [id]);
    }
  };

  return (
    <div className={cx(styles.root, className)} style={style}>
      {items.map((item) => {
        const isOpen = effectiveOpen.includes(item.id);
        return (
          <div key={item.id} className={styles.item}>
            <div
              className={styles.header}
              onClick={() => toggle(item.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggle(item.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
            >
              <span className={styles.question}>{item.question}</span>
              <IconChevronDown size={18} stroke={2.2} className={cx(styles.chevron, isOpen && styles.chevronOpen)} />
            </div>
            <div className={cx(styles.body, isOpen && styles.bodyOpen)}>
              <div className={styles.bodyInner}>
                <div className={styles.content}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default EntgraAccordion;
