import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';
import type { EntgraPriorityLevel } from '../EntgraPriorityAndRibbons/types';

export interface EntgraKanbanAssignee {
  initials: string;
  src?: string;
}

export interface EntgraKanbanCard<T = any> {
  id: string | number;
  title: ReactNode;
  meta?: ReactNode;
  /** Priority indicator, rendered with `EntgraPriorityFlag`. Omit for no flag. */
  priority?: EntgraPriorityLevel;
  assignee?: EntgraKanbanAssignee;
  /** 0–100. Renders a slim progress bar under the meta line. */
  progress?: number;
  /** Marks the card visually complete — struck-through title, dimmed, check glyph. @default false */
  done?: boolean;
  /** Arbitrary payload handed back on move/select callbacks. */
  data?: T;
}

export interface EntgraKanbanColumn<T = any> {
  id: string | number;
  title: ReactNode;
  cards: EntgraKanbanCard<T>[];
  /** Header dot color (a CSS color/var). Cycles through a default ramp when omitted. */
  dotColor?: string;
}

export interface EntgraKanbanBoardProps<T = any> extends EntgraPassthroughProps {
  columns: EntgraKanbanColumn<T>[];
  /** Fires when the user picks a destination column from a card's move menu. */
  onMoveCard?: (cardId: string | number, fromColumnId: string | number, toColumnId: string | number) => void;
  onCardSelect?: (card: EntgraKanbanCard<T>, column: EntgraKanbanColumn<T>) => void;
  /** Overrides the default card body entirely. */
  renderCard?: (card: EntgraKanbanCard<T>, column: EntgraKanbanColumn<T>) => ReactNode;
}
