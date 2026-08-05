import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraSkeletonLineProps extends EntgraPassthroughProps {
  width?: number | string;
  /** @default 11 */
  height?: number | string;
  radius?: number | string;
}

export interface EntgraSkeletonBlockProps extends EntgraPassthroughProps {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
}

export interface EntgraSkeletonCircleProps extends EntgraPassthroughProps {
  /** Diameter in px. @default 40 */
  size?: number;
}

export interface EntgraSkeletonRowProps extends EntgraPassthroughProps {
  /** @default 46 */
  avatarSize?: number;
  /** Number of text lines next to the avatar. @default 2 */
  lines?: number;
}

export interface EntgraSkeletonCardProps extends EntgraPassthroughProps {
  /** Shows an avatar + text row above the body lines. @default true */
  showAvatarRow?: boolean;
  /** Number of full-width body lines. @default 3 */
  rows?: number;
}
