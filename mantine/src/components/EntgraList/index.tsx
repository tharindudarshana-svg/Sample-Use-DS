import React, { useMemo } from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraListProps, EntgraListSection } from './types';

function groupItems<T>(items: T[], groupBy: (item: T) => string): EntgraListSection<T>[] {
  const order: string[] = [];
  const map = new Map<string, T[]>();
  items.forEach((item) => {
    const key = groupBy(item);
    if (!map.has(key)) {
      map.set(key, []);
      order.push(key);
    }
    map.get(key)!.push(item);
  });
  return order.map((key) => ({ id: key, header: key, items: map.get(key)! }));
}

/**
 * Thin list primitive for when a full table is overkill — settings rows,
 * pickers, notifications. Plain when given `items`, grouped with section
 * headers when given `sections` or `items` + `groupBy`.
 */
export function EntgraList<T = any>({
  items = [],
  sections,
  groupBy,
  renderItem,
  getId,
  onItemClick,
  className,
  style,
}: EntgraListProps<T>) {
  const resolvedSections = useMemo<EntgraListSection<T>[]>(() => {
    if (sections) return sections;
    if (groupBy) return groupItems(items, groupBy);
    return [{ items }];
  }, [sections, groupBy, items]);

  let runningIndex = 0;

  return (
    <div className={cx(styles.card, className)} style={style}>
      {resolvedSections.map((section, sIndex) => (
        <div key={section.id ?? sIndex}>
          {section.header && <div className={styles.sectionHeader}>{section.header}</div>}
          {section.items.map((item) => {
            const index = runningIndex++;
            const id = getId ? getId(item, index) : index;
            return (
              <div
                key={id}
                className={cx(styles.row, onItemClick && styles.rowClickable)}
                onClick={onItemClick ? () => onItemClick(item) : undefined}
              >
                {renderItem(item, index)}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default EntgraList;
