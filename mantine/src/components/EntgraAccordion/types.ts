import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraAccordionItem {
  id: string;
  question: ReactNode;
  content: ReactNode;
}

export interface EntgraAccordionProps extends EntgraPassthroughProps {
  items: EntgraAccordionItem[];
  /** Allow more than one row open at a time. @default false */
  multiple?: boolean;
  openIds?: string[];
  defaultOpenIds?: string[];
  onOpenChange?: (ids: string[]) => void;
}
