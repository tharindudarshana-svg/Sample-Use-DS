import React, { useState } from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraAvatarProps, EntgraAvatarGroupProps } from './types';

/** Initials on a neutral fill by default; presence dot for collaboration surfaces. */
export function EntgraAvatar({ initials, src, alt, size = 'md', accent = false, presence = 'none', className, style }: EntgraAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImg = src && !imgFailed;

  const avatar = (
    <span className={cx(styles.avatar, styles[size], accent && !showImg && styles.accent, className)} style={style}>
      {showImg ? <img className={styles.img} src={src} alt={alt ?? initials ?? ''} onError={() => setImgFailed(true)} /> : initials}
    </span>
  );

  if (presence === 'none') return avatar;

  return (
    <span className={styles.presenceWrap}>
      {avatar}
      <span className={cx(styles.presenceDot, presence === 'online' ? styles.presenceOnline : styles.presenceOffline)} />
    </span>
  );
}

/** Stacked, overlapping avatar cluster for collaboration surfaces (assignees, watchers). */
export function EntgraAvatarGroup({ items, max = 4, size = 'md', className, style }: EntgraAvatarGroupProps) {
  const visible = items.slice(0, max);
  const overflow = items.length - visible.length;

  return (
    <span className={cx(styles.group, className)} style={style}>
      {visible.map((item, i) => (
        <span key={i} className={styles.groupItem}>
          <EntgraAvatar initials={item.initials} src={item.src} alt={item.alt} size={size} />
        </span>
      ))}
      {overflow > 0 && (
        <span className={styles.groupItem}>
          <span className={cx(styles.avatar, styles[size], styles.groupOverflow)}>+{overflow}</span>
        </span>
      )}
    </span>
  );
}

export default EntgraAvatar;
