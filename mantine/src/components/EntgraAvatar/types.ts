import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraAvatarSize = 'xs' | 'sm' | 'md' | 'lg';
export type EntgraPresence = 'online' | 'offline' | 'none';

export interface EntgraAvatarProps extends EntgraPassthroughProps {
  /** 1-2 letter initials, used when `src` is absent or fails to load. */
  initials?: string;
  src?: string;
  alt?: string;
  /** @default 'md' */
  size?: EntgraAvatarSize;
  /** Fill with the accent color instead of the neutral ash fill. @default false */
  accent?: boolean;
  /** @default 'none' */
  presence?: EntgraPresence;
}

export interface EntgraAvatarGroupItem {
  initials: string;
  src?: string;
  alt?: string;
}

export interface EntgraAvatarGroupProps extends EntgraPassthroughProps {
  items: EntgraAvatarGroupItem[];
  /** Avatars beyond this count collapse into a "+N" tile. @default 4 */
  max?: number;
  /** @default 'md' */
  size?: EntgraAvatarSize;
}
