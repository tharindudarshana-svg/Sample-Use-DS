import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraBreadcrumbItem {
  label: ReactNode;
  /** Rendered as an `<a>` when provided; the last item never links even if it has an `href`. */
  href?: string;
  onClick?: () => void;
}

export interface EntgraBreadCrumbProps extends EntgraPassthroughProps {
  items: EntgraBreadcrumbItem[];
  /** @default '/' */
  separator?: ReactNode;
}

export interface EntgraActionBreadCrumbProps extends EntgraBreadCrumbProps {
  /** Right-aligned action row (buttons) — the page-header actions pattern. */
  actions?: ReactNode;
}
