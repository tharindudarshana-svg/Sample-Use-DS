import type { ReactNode, CSSProperties } from 'react';

/**
 * Loosely matches `@tabler/icons-react` icon components without hard-pinning
 * a version. Deliberately a bare call-signature type, not `ComponentType`/
 * `ElementType` — those interfaces carry an optional `propTypes` field whose
 * structural check trips on Tabler's `forwardRef` icons (their `stroke` prop
 * is typed `number | string`, narrower target types then fail the
 * `WeakValidationMap` comparison even though the props themselves are
 * perfectly compatible). A plain function type has no `propTypes` to
 * compare, sidestepping the false positive, and is still valid as a JSX tag.
 */
export type EntgraIconType = (props: {
  size?: number | string;
  stroke?: number;
  color?: string;
  className?: string;
}) => ReactNode;

export type EntgraSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type EntgraTone = 'neutral' | 'positive' | 'negative' | 'info' | 'warning';

/** Props every Entgra* component should accept for host-app style overrides. */
export interface EntgraPassthroughProps {
  className?: string;
  style?: CSSProperties;
}

export type EntgraOption<TValue = string> = {
  value: TValue;
  label: ReactNode;
  disabled?: boolean;
};
