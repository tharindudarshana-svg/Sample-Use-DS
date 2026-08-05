import React from 'react';
import { EntgraButton } from '../EntgraButton';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraFormLayoutProps, EntgraFormSectionProps } from './types';

/**
 * One row of a form: a title + helper text on the left, the fields on the
 * right. Stacks to a single column on narrow viewports. Compose several
 * inside `EntgraFormLayout`.
 */
export function EntgraFormSection({ title, description, children, fieldsLayout = 'grid', className, style }: EntgraFormSectionProps) {
  return (
    <div className={cx(styles.section, className)} style={style}>
      <div className={styles.sectionHead}>
        <div className={styles.sectionTitle}>{title}</div>
        {description && <div className={styles.sectionDescription}>{description}</div>}
      </div>
      <div className={fieldsLayout === 'stack' ? styles.fieldsStack : styles.fieldsGrid}>{children}</div>
    </div>
  );
}

/**
 * How fields compose into a full form — a card of `EntgraFormSection` rows
 * plus a footer of the standard save patterns (Save, Save & New, Save &
 * Close). Purely layout: bring your own field state and validation.
 */
export function EntgraFormLayout({
  children,
  onCancel,
  cancelLabel = 'Cancel',
  onSave,
  saveLabel = 'Save',
  onSaveNew,
  saveNewLabel = 'Save & New',
  onSaveClose,
  saveCloseLabel = 'Save & Close',
  extraActions = [],
  saving = false,
  className,
  style,
}: EntgraFormLayoutProps) {
  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.sections}>{children}</div>
      {(onCancel || onSave || onSaveNew || onSaveClose || extraActions.length > 0) && (
        <div className={styles.footer}>
          {onCancel && (
            <EntgraButton variant="secondary" onClick={onCancel} disabled={saving}>
              {cancelLabel}
            </EntgraButton>
          )}
          {extraActions.map((action, i) => (
            <EntgraButton
              key={action.key ?? i}
              variant={action.variant ?? 'secondary'}
              onClick={action.onClick}
              loading={action.loading}
              disabled={action.disabled || saving}
            >
              {action.label}
            </EntgraButton>
          ))}
          {onSave && (
            <EntgraButton variant="secondary" onClick={onSave} disabled={saving}>
              {saveLabel}
            </EntgraButton>
          )}
          {onSaveNew && (
            <EntgraButton variant="outline" onClick={onSaveNew} disabled={saving}>
              {saveNewLabel}
            </EntgraButton>
          )}
          {onSaveClose && (
            <EntgraButton variant="primary" onClick={onSaveClose} loading={saving}>
              {saveCloseLabel}
            </EntgraButton>
          )}
        </div>
      )}
    </div>
  );
}
