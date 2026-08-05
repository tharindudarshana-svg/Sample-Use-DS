import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraPaginationProps extends EntgraPassthroughProps {
  /** Total number of pages. */
  totalPages: number;

  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;

  pageSize?: number;
  defaultPageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;
  /** @default [10, 25, 50] */
  pageSizeOptions?: number[];
  /** @default 'Rows per page' */
  pageSizeLabel?: string;
  /** Hides the page-size selector. @default false */
  hidePageSize?: boolean;

  /** Number of page buttons kept next to the boundary pages. @default 1 */
  siblings?: number;
  /** Number of page buttons always shown at the start/end. @default 1 */
  boundaries?: number;
}

export interface EntgraSimplePaginationProps extends EntgraPassthroughProps {
  onPrevious?: () => void;
  onNext?: () => void;
  /** Disables the Previous button directly, regardless of `page`. */
  disablePrevious?: boolean;
  /** Disables the Next button directly, regardless of `page`/`totalPages`. */
  disableNext?: boolean;
  /** Optional — when given with `totalPages`, edge buttons disable automatically. */
  page?: number;
  totalPages?: number;
  /** @default 'Previous' */
  previousLabel?: string;
  /** @default 'Next' */
  nextLabel?: string;
}

export interface EntgraLoadMoreProps extends EntgraPassthroughProps {
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
  /** Item count folded into the default label ("Load 20 more"). Ignored if `label` is set. */
  count?: number;
  /** Full override for the button label. */
  label?: string;
}
