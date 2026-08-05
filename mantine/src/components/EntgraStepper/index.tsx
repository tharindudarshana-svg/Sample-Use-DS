import React, { useState } from 'react';
import { IconCheck } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraStepperProps } from './types';

/**
 * Multi-step flows — account linking, onboarding, guided creation.
 * Completed steps get a check, the current one the accent; Back/Next move
 * between steps and a completed step's dot is click-to-jump.
 */
export function EntgraStepper({
  steps,
  activeStep,
  defaultActiveStep = 0,
  onStepChange,
  onNext,
  onBack,
  allowJumpToCompleted = true,
  backLabel = 'Back',
  nextLabel = 'Continue',
  finishLabel = 'Finish',
  hideNextOnLastStep = false,
  className,
  style,
}: EntgraStepperProps) {
  const [innerActive, setInnerActive] = useState(defaultActiveStep);
  const current = activeStep ?? innerActive;
  const isLast = current === steps.length - 1;
  const isFirst = current === 0;

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(steps.length - 1, index));
    if (activeStep === undefined) setInnerActive(clamped);
    onStepChange?.(clamped);
  };

  const handleBack = () => {
    if (isFirst) return;
    goTo(current - 1);
    onBack?.();
  };

  const handleNext = () => {
    if (!isLast) goTo(current + 1);
    onNext?.();
  };

  const handleDotClick = (index: number) => {
    if (!allowJumpToCompleted) return;
    if (index < current) goTo(index);
  };

  const activeMeta = steps[current];

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.track}>
        {steps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <div key={index} className={styles.trackItem}>
              <button
                type="button"
                className={cx(styles.dot, done && styles.dotDone, active && styles.dotActive)}
                onClick={() => handleDotClick(index)}
                disabled={!done || !allowJumpToCompleted}
                aria-current={active || undefined}
                aria-label={step.label}
              >
                {done ? <IconCheck size={15} stroke={3} /> : <span>{index + 1}</span>}
              </button>
              {index < steps.length - 1 && <div className={cx(styles.line, done && styles.lineDone)} />}
            </div>
          );
        })}
      </div>

      <div className={styles.labelRow}>
        {steps.map((step, index) => (
          <span key={index} className={cx(styles.stepLabel, index === current && styles.stepLabelActive)}>
            {step.label}
          </span>
        ))}
      </div>

      <div className={styles.contentBox}>
        <div className={styles.contentTitle}>{activeMeta?.title ?? activeMeta?.label}</div>
        {activeMeta?.description && <div className={styles.contentBody}>{activeMeta.description}</div>}
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.backBtn} onClick={handleBack} disabled={isFirst}>
          {backLabel}
        </button>
        {(!isLast || !hideNextOnLastStep) && (
          <button type="button" className={styles.nextBtn} onClick={handleNext}>
            {isLast ? finishLabel : nextLabel}
          </button>
        )}
      </div>
    </div>
  );
}

export default EntgraStepper;
