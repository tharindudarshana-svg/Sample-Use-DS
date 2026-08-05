import React from 'react';
import { Breadcrumbs } from '@mantine/core';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraBreadCrumbProps, EntgraActionBreadCrumbProps } from './types';

/**
 * The plain breadcrumb trail — ash-tinted links with the current page in
 * bold ash-900. Built on Mantine's `Breadcrumbs`. The last item is always
 * rendered as the current-page label, never a link, even if it has an `href`.
 */
export function EntgraBreadCrumb({ items, separator = '/', className, style }: EntgraBreadCrumbProps) {
  return (
    <Breadcrumbs
      separator={separator}
      classNames={{ root: cx(styles.root, className), separator: styles.separator }}
      style={style}
    >
      {items.map((item, i) => {
        const isCurrent = i === items.length - 1;
        if (isCurrent) {
          return (
            <span key={i} className={styles.itemCurrent}>
              {item.label}
            </span>
          );
        }
        return (
          <a
            key={i}
            href={item.href ?? '#'}
            className={styles.item}
            onClick={(e) => {
              if (item.onClick) {
                e.preventDefault();
                item.onClick();
              } else if (!item.href) {
                e.preventDefault();
              }
            }}
          >
            {item.label}
          </a>
        );
      })}
    </Breadcrumbs>
  );
}

/**
 * A breadcrumb trail paired with a right-aligned actions row — the
 * page-header pattern (breadcrumb up top, page-scoped buttons at the
 * trailing edge). Wraps on narrow viewports.
 */
export function EntgraActionBreadCrumb({ items, separator, actions, className, style }: EntgraActionBreadCrumbProps) {
  return (
    <div className={cx(styles.row, className)} style={style}>
      <EntgraBreadCrumb items={items} separator={separator} />
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}

export default EntgraBreadCrumb;
