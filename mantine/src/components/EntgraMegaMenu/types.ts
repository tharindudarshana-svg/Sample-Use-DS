import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraMegaMenuLink {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface EntgraMegaMenuColumn {
  id: string;
  label: string;
  links: EntgraMegaMenuLink[];
}

export interface EntgraMegaMenuHelpPanel {
  title: string;
  body: ReactNode;
  linkLabel: string;
  onLinkClick?: () => void;
  href?: string;
}

export interface EntgraMegaMenuProps extends EntgraPassthroughProps {
  columns: EntgraMegaMenuColumn[];
  /** Optional highlighted panel at the end of the columns (e.g. "Need a hand?"). */
  helpPanel?: EntgraMegaMenuHelpPanel;
  onLinkClick?: (link: EntgraMegaMenuLink, column: EntgraMegaMenuColumn) => void;

  /** Renders the panel inline with no popover wrapper. @default false */
  disablePopover?: boolean;
  /** Custom trigger element. Defaults to a ghost button showing `triggerLabel`. Ignored when `disablePopover`. */
  trigger?: ReactNode;
  /** @default 'Products' */
  triggerLabel?: string;

  opened?: boolean;
  defaultOpened?: boolean;
  onOpenChange?: (opened: boolean) => void;
}
