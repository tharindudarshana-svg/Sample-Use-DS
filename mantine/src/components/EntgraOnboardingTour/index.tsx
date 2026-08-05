import React, { useEffect, useState } from 'react';
import { Portal } from '@mantine/core';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraOnboardingTourProps } from './types';

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

function resolveAnchor(step: EntgraOnboardingTourProps['steps'][number] | undefined): HTMLElement | null {
  if (!step) return null;
  if (step.anchorEl) return step.anchorEl;
  if (step.anchorSelector) return document.querySelector<HTMLElement>(step.anchorSelector);
  return null;
}

/**
 * Guided coachmarks that point at real UI: a spotlight bubble with a step
 * count, Skip, and Next, anchored to any element via `anchorEl` or
 * `anchorSelector`. Positioning is a simple `getBoundingClientRect` fixed
 * placement — recalculated on step change, window resize, and scroll.
 */
export function EntgraOnboardingTour({
  steps,
  open = true,
  step,
  defaultStep = 0,
  onStepChange,
  onClose,
  skipLabel = 'Skip',
  nextLabel = 'Next',
  doneLabel = 'Done',
  stepLabel = (current, total) => `Step ${current} of ${total}`,
  highlightAnchor = true,
  className,
  style,
}: EntgraOnboardingTourProps) {
  const isControlled = step !== undefined;
  const [internalStep, setInternalStep] = useState(defaultStep);
  const index = isControlled ? step! : internalStep;
  const current = steps[index];
  const isLast = index === steps.length - 1;

  const [rect, setRect] = useState<Rect | null>(null);

  useEffect(() => {
    if (!open || !current) {
      setRect(null);
      return;
    }

    const measure = () => {
      const el = resolveAnchor(current);
      if (!el) {
        setRect(null);
        return;
      }
      const r = el.getBoundingClientRect();
      setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
    };

    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [open, current]);

  if (!open || !current) return null;

  const goTo = (next: number) => {
    if (!isControlled) setInternalStep(next);
    onStepChange?.(next);
  };

  const handleNext = () => {
    if (isLast) {
      onClose?.();
      return;
    }
    goTo(index + 1);
  };

  const placement = current.placement ?? 'bottom';
  const isTopPlacement = placement === 'top';

  const bubbleStyle: React.CSSProperties = rect
    ? isTopPlacement
      ? { left: Math.max(16, rect.left), bottom: window.innerHeight - rect.top + 14 }
      : { left: Math.max(16, rect.left), top: rect.top + rect.height + 14 }
    : { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' };

  return (
    <Portal>
      <div className={className} style={style}>
        {rect && highlightAnchor && (
          <div
            className={styles.highlight}
            style={{ top: rect.top - 4, left: rect.left - 4, width: rect.width + 8, height: rect.height + 8 }}
          />
        )}
        <div className={styles.bubble} style={bubbleStyle}>
          <span className={cx(styles.arrow, isTopPlacement ? styles.arrowBottom : styles.arrowTop)} />
          <div className={styles.title}>{current.title}</div>
          <p className={styles.description}>{current.description}</p>
          <div className={styles.footer}>
            <span className={styles.stepLabel}>{stepLabel(index + 1, steps.length)}</span>
            <div className={styles.actions}>
              <button type="button" className={styles.skipBtn} onClick={onClose}>
                {skipLabel}
              </button>
              <button type="button" className={styles.nextBtn} onClick={handleNext}>
                {isLast ? doneLabel : nextLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Portal>
  );
}

export default EntgraOnboardingTour;
