import React, { useState } from 'react';
import { Pagination as MantinePagination, Select } from '@mantine/core';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
// Mantine's Pagination ships its own prev/next chevron glyphs; only the
// simple prev/next variant below needs explicit tabler icons.
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraPaginationProps, EntgraSimplePaginationProps, EntgraLoadMoreProps } from './types';

/**
 * Numbered pager with a page-size selector, for data tables. Built on
 * Mantine's `Pagination` (numbers + prev/next) and `Select` (page size).
 */
export function EntgraPagination({
  totalPages,
  page,
  defaultPage = 1,
  onPageChange,
  pageSize,
  defaultPageSize,
  onPageSizeChange,
  pageSizeOptions = [10, 25, 50],
  pageSizeLabel = 'Rows per page',
  hidePageSize = false,
  siblings = 1,
  boundaries = 1,
  className,
  style,
}: EntgraPaginationProps) {
  const [innerPage, setInnerPage] = useState(defaultPage);
  const [innerPageSize, setInnerPageSize] = useState(defaultPageSize ?? pageSizeOptions[0]);

  const currentPage = page ?? innerPage;
  const currentPageSize = pageSize ?? innerPageSize;

  const handlePageChange = (next: number) => {
    if (page === undefined) setInnerPage(next);
    onPageChange?.(next);
  };

  const handlePageSizeChange = (value: string | null) => {
    if (!value) return;
    const next = Number(value);
    if (pageSize === undefined) setInnerPageSize(next);
    onPageSizeChange?.(next);
  };

  return (
    <div className={cx(styles.row, className)} style={style}>
      {!hidePageSize && (
        <div className={styles.pageSize}>
          <span className={styles.pageSizeLabel}>{pageSizeLabel}</span>
          <Select
            data={pageSizeOptions.map((n) => String(n))}
            value={String(currentPageSize)}
            onChange={handlePageSizeChange}
            allowDeselect={false}
            w={78}
            comboboxProps={{ withinPortal: true }}
            classNames={{ input: styles.selectInput }}
          />
        </div>
      )}
      <MantinePagination
        total={totalPages}
        value={currentPage}
        onChange={handlePageChange}
        siblings={siblings}
        boundaries={boundaries}
        withEdges={false}
        classNames={{ root: styles.paginationRoot, control: styles.control, dots: styles.dots }}
      />
    </div>
  );
}

/** A lighter previous/next pair for detail records. */
export function EntgraSimplePagination({
  onPrevious,
  onNext,
  disablePrevious,
  disableNext,
  page,
  totalPages,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  className,
  style,
}: EntgraSimplePaginationProps) {
  const prevDisabled = disablePrevious ?? (page !== undefined ? page <= 1 : false);
  const nextDisabled = disableNext ?? (page !== undefined && totalPages !== undefined ? page >= totalPages : false);

  return (
    <div className={cx(styles.simpleRow, className)} style={style}>
      <button type="button" className={styles.simpleBtn} onClick={onPrevious} disabled={prevDisabled}>
        <IconChevronLeft size={14} stroke={2.2} />
        {previousLabel}
      </button>
      <button type="button" className={styles.simpleBtn} onClick={onNext} disabled={nextDisabled}>
        {nextLabel}
        <IconChevronRight size={14} stroke={2.2} />
      </button>
    </div>
  );
}

/** A "load more" button for feeds. */
export function EntgraLoadMore({ onClick, loading = false, disabled = false, count, label, className, style }: EntgraLoadMoreProps) {
  const text = label ?? (count !== undefined ? `Load ${count} more` : 'Load more');
  return (
    <button type="button" className={cx(styles.loadMoreBtn, className)} style={style} onClick={onClick} disabled={disabled || loading} data-loading={loading || undefined}>
      {loading ? 'Loading…' : text}
    </button>
  );
}

export default EntgraPagination;
