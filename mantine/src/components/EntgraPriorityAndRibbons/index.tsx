import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraPriorityFlagProps, EntgraPriorityLevel, EntgraRibbonProps } from './types';

const DEFAULT_LABEL: Record<EntgraPriorityLevel, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
};

/** Small flag-on-a-pole glyph — the shape cue that lets priority read without relying on color. */
function FlagGlyph({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 2v20M4 3h13l-2 4 2 4H4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Ranks work items with a flag glyph + label, not color alone — low, medium,
 * high, urgent. Drop into table cells, kanban cards, or list rows.
 */
export function EntgraPriorityFlag({ level = 'medium', label, size = 'md', className, style }: EntgraPriorityFlagProps) {
  const glyphSize = size === 'sm' ? 11 : 13;
  return (
    <span className={cx(styles.flag, styles[level], styles[size], className)} style={style}>
      <FlagGlyph size={glyphSize} />
      {label ?? DEFAULT_LABEL[level]}
    </span>
  );
}

/**
 * Diagonal corner banner marking a whole card "New" / "Overdue" without
 * spending a status slot. Wraps its children in a clipped, relatively
 * positioned container so the ribbon pins cleanly to the corner.
 */
export function EntgraRibbon({ children, label, tone = 'new', className, style }: EntgraRibbonProps) {
  return (
    <div className={cx(styles.ribbonWrap, className)} style={style}>
      <span className={cx(styles.ribbon, styles[tone])}>{label}</span>
      {children}
    </div>
  );
}

export default EntgraPriorityFlag;
