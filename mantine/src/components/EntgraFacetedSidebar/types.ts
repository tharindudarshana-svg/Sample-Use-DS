import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraFacetOption {
  value: string;
  label: string;
  /** Result count shown to the right of the label. */
  count?: number;
}

export interface EntgraFacetGroup {
  key: string;
  label: string;
  options: EntgraFacetOption[];
}

/** Group key -> selected option values within that group. */
export type EntgraFacetSelection = Record<string, string[]>;

export interface EntgraFacetedSidebarProps extends EntgraPassthroughProps {
  /** Eyebrow heading above the groups. @default 'Facets' */
  title?: string;
  groups: EntgraFacetGroup[];
  selected?: EntgraFacetSelection;
  defaultSelected?: EntgraFacetSelection;
  onSelectedChange?: (selected: EntgraFacetSelection) => void;
  /** Group keys expanded by default (uncontrolled). @default all group keys */
  defaultExpandedGroups?: string[];
  /** Fixed sidebar width. @default 230 */
  width?: number;
}
