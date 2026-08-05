import React, { useCallback, useEffect, useRef, useState } from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraSplitViewProps } from './types';

/**
 * Two panes with a draggable divider — compare records, or keep a form
 * beside a live preview. Tracks real pointer events (not just a visual
 * handle) and clamps each pane to its minimum width.
 */
export function EntgraSplitView({
  left,
  right,
  defaultSplit = 0.5,
  split,
  onSplitChange,
  minLeftWidth = 120,
  minRightWidth = 120,
  height = '320px',
  className,
  style,
}: EntgraSplitViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [innerSplit, setInnerSplit] = useState(defaultSplit);
  const [dragging, setDragging] = useState(false);

  const currentSplit = split ?? innerSplit;

  const applySplit = useCallback(
    (fraction: number) => {
      if (split === undefined) setInnerSplit(fraction);
      onSplitChange?.(fraction);
    },
    [split, onSplitChange],
  );

  const clampFromClientX = useCallback(
    (clientX: number) => {
      const el = containerRef.current;
      if (!el) return currentSplit;
      const rect = el.getBoundingClientRect();
      const width = rect.width || 1;
      const minFraction = minLeftWidth / width;
      const maxFraction = 1 - minRightWidth / width;
      let fraction = (clientX - rect.left) / width;
      fraction = Math.min(Math.max(fraction, minFraction), Math.max(minFraction, maxFraction));
      return fraction;
    },
    [currentSplit, minLeftWidth, minRightWidth],
  );

  useEffect(() => {
    if (!dragging) return undefined;
    const handleMove = (e: PointerEvent) => applySplit(clampFromClientX(e.clientX));
    const handleUp = () => setDragging(false);
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [dragging, applySplit, clampFromClientX]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') applySplit(Math.max(0, currentSplit - 0.02));
    if (e.key === 'ArrowRight') applySplit(Math.min(1, currentSplit + 0.02));
  };

  return (
    <div ref={containerRef} className={cx(styles.shell, className)} style={{ ...style, height }}>
      <div className={styles.pane} style={{ flex: `${currentSplit} 1 0%` }}>
        {left}
      </div>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize panes"
        tabIndex={0}
        className={cx(styles.divider, dragging && styles.dividerActive)}
        onPointerDown={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onKeyDown={handleKeyDown}
      >
        <span className={styles.grip} />
      </div>
      <div className={styles.pane} style={{ flex: `${1 - currentSplit} 1 0%` }}>
        {right}
      </div>
    </div>
  );
}

export default EntgraSplitView;
