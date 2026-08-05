import React from 'react';
import { IconArrowUpRight, IconChevronRight, IconExternalLink } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraLinkProps } from './types';

const GLYPHS = {
  arrow: IconArrowUpRight,
  chevron: IconChevronRight,
  external: IconExternalLink,
};

/**
 * Every link shape an ERP screen needs, gated behind one `variant`. `inline`
 * is a plain accent-colored text link for use mid-sentence. `reference`,
 * `contact`, `action`, and `tile` all carry a glyph or icon so users know
 * before they click that the link takes them somewhere — a related record,
 * an external destination, or a list view.
 */
export function EntgraLink({
  children,
  href = '#',
  variant = 'inline',
  glyph = 'arrow',
  icon: Icon,
  title,
  description,
  target,
  rel,
  onClick,
  className,
  style,
}: EntgraLinkProps) {
  if (variant === 'tile') {
    const TileIcon = Icon ?? IconArrowUpRight;
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={cx(styles.tile, className)} style={style}>
        <span className={styles.tileIcon}>
          <TileIcon size={18} />
        </span>
        <span>
          <span className={styles.tileTitle}>{title}</span>
          <span className={styles.tileDesc}>{description}</span>
        </span>
      </a>
    );
  }

  if (variant === 'contact') {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={cx(styles.link, styles.contact, className)} style={style}>
        {Icon && <Icon size={15} className={styles.contactIcon} />}
        {children}
      </a>
    );
  }

  if (variant === 'reference') {
    const Glyph = GLYPHS[glyph];
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={cx(styles.link, styles.reference, className)} style={style}>
        {children}
        <Glyph size={14} className={styles.referenceGlyph} />
      </a>
    );
  }

  if (variant === 'action') {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={cx(styles.link, styles.action, className)} style={style}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} target={target} rel={rel} onClick={onClick} className={cx(styles.link, styles.inline, className)} style={style}>
      {children}
    </a>
  );
}

export default EntgraLink;
