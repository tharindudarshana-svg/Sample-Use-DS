import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraComment {
  id?: string | number;
  author: string;
  /** Avatar image; falls back to `initials` on a neutral (or accent, see `accent`) fill. */
  avatarSrc?: string;
  initials?: string;
  /** Fills the avatar with the accent color instead of neutral — use for the current user or a highlighted participant. @default false */
  accent?: boolean;
  timestamp: string;
  body: string;
}

export interface EntgraCommentThreadProps extends EntgraPassthroughProps {
  comments: EntgraComment[];
  /** Avatar shown next to the composer. */
  currentUser?: { initials?: string; avatarSrc?: string };
  placeholder?: string;
  submitLabel?: string;
  /** Controlled composer text. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Fires with the trimmed comment body on submit; the composer clears itself when uncontrolled. */
  onSubmit?: (value: string) => void;
  emptyMessage?: string;
}
