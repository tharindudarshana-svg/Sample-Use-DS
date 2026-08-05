import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraDetailViewRow {
  label: ReactNode;
  value: ReactNode;
  /** Renders `value` in the monospace token — use for account numbers, IDs, hex codes. @default false */
  mono?: boolean;
  /** How many grid columns this row spans (for long values like an address). @default 1 */
  span?: number;
}

export interface EntgraDetailViewSection {
  title: ReactNode;
  rows: EntgraDetailViewRow[];
}

export interface EntgraDetailViewProps extends EntgraPassthroughProps {
  sections: EntgraDetailViewSection[];
}
