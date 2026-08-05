import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraMasterDetailProps<T = any> extends EntgraPassthroughProps {
  /** Rows shown in the left (master) pane. */
  items: T[];
  /** Renders one row; receives whether it's the currently-selected row. */
  renderListItem: (item: T, state: { selected: boolean }) => ReactNode;
  /** Id of the selected item. Selection is otherwise fully controlled by the consumer. */
  selectedId?: string | number | null;
  onSelect?: (id: string | number, item: T) => void;
  /** Extracts a row's id. @default (item) => item.id */
  getId?: (item: T) => string | number;
  /** Right (detail) pane content, computed from the selected item. Wins over `children` when given. */
  renderDetail?: (selectedItem: T | undefined) => ReactNode;
  /** Static right-pane content, used when `renderDetail` isn't given. */
  children?: ReactNode;
  /** Shown in the detail pane when nothing is selected and no `renderDetail`/`children` covers it. */
  emptyDetailLabel?: ReactNode;
  /** Shows a search input above the list. @default false */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Controlled search value; falls back to internal state when omitted. */
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  /** When given alongside `searchable`, the list filters itself by substring match on this text. */
  getItemSearchText?: (item: T) => string;
  /** Label for the small back button shown on narrow viewports once a row is selected. @default 'Back' */
  backLabel?: string;
  /** Width of the master pane in px on wide viewports. @default 280 */
  listWidth?: number;
}
