import type { ReactNode, MouseEventHandler, AnchorHTMLAttributes } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraLinkVariant = 'inline' | 'reference' | 'contact' | 'action' | 'tile';
/** Which glyph a `reference` link shows to signal "you'll leave this context". @default 'arrow' */
export type EntgraLinkGlyph = 'arrow' | 'chevron' | 'external';

export interface EntgraLinkProps extends EntgraPassthroughProps {
  /** Link text (ignored by `variant="tile"`, which uses `title`/`description` instead). */
  children?: ReactNode;
  href?: string;
  /** @default 'inline' */
  variant?: EntgraLinkVariant;
  /** Glyph shown on `reference` links. @default 'arrow' */
  glyph?: EntgraLinkGlyph;
  /** Leading icon for `contact`/`tile` variants (e.g. mail/phone/pin from `@tabler/icons-react`). */
  icon?: EntgraIconType;
  /** `tile` variant: bold title line. */
  title?: ReactNode;
  /** `tile` variant: muted caption line under the title. */
  description?: ReactNode;
  target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'];
  rel?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}
