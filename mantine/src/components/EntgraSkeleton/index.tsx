import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type {
  EntgraSkeletonLineProps,
  EntgraSkeletonBlockProps,
  EntgraSkeletonCircleProps,
  EntgraSkeletonRowProps,
  EntgraSkeletonCardProps,
} from './types';

/** A single shimmering text-line placeholder. */
export function EntgraSkeletonLine({ width = '100%', height = 11, radius, className, style }: EntgraSkeletonLineProps) {
  return (
    <span
      className={cx(styles.shimmer, styles.line, className)}
      style={{ width, height, borderRadius: radius, ...style }}
    />
  );
}

/** A generic rectangular shimmer placeholder — thumbnails, chart areas, form fields. */
export function EntgraSkeletonBlock({ width = '100%', height = 40, radius, className, style }: EntgraSkeletonBlockProps) {
  return (
    <span
      className={cx(styles.shimmer, styles.block, className)}
      style={{ width, height, borderRadius: radius, ...style }}
    />
  );
}

/** A shimmering circle placeholder — avatars, icon tiles. */
export function EntgraSkeletonCircle({ size = 40, className, style }: EntgraSkeletonCircleProps) {
  return <span className={cx(styles.shimmer, styles.circle, className)} style={{ width: size, height: size, ...style }} />;
}

/** Composed avatar + N text-line placeholder — mirrors a list row while it loads. */
export function EntgraSkeletonRow({ avatarSize = 46, lines = 2, className, style }: EntgraSkeletonRowProps) {
  const widths = ['60%', '40%', '85%'];
  return (
    <div className={cx(styles.row, className)} style={style}>
      <EntgraSkeletonCircle size={avatarSize} />
      <div className={styles.rowLines}>
        {Array.from({ length: lines }, (_, i) => (
          <EntgraSkeletonLine
            key={i}
            className={styles.rowLine}
            width={widths[i] ?? '50%'}
            height={i === 0 ? 12 : 10}
          />
        ))}
      </div>
    </div>
  );
}

/** Composed card placeholder — an avatar row plus full-width body lines, mirroring a real content card while it loads. */
export function EntgraSkeletonCard({ showAvatarRow = true, rows = 3, className, style }: EntgraSkeletonCardProps) {
  const rowWidths = ['100%', '92%', '70%'];
  return (
    <div className={cx(styles.card, className)} style={style}>
      {showAvatarRow && <EntgraSkeletonRow className={styles.cardAvatarRow} />}
      {Array.from({ length: rows }, (_, i) => (
        <EntgraSkeletonLine key={i} className={styles.cardBodyLine} width={rowWidths[i] ?? '80%'} height={11} />
      ))}
    </div>
  );
}

export default EntgraSkeletonCard;
