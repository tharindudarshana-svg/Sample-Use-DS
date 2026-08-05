import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';
import type { EntgraButtonVariant } from '../EntgraButton/types';

export interface EntgraFormSectionProps extends EntgraPassthroughProps {
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  /** How the field children are arranged — a responsive grid (form rows) or a vertical stack (single field + helper alert). @default 'grid' */
  fieldsLayout?: 'grid' | 'stack';
}

export interface EntgraFormLayoutAction {
  key?: string;
  label: ReactNode;
  onClick?: () => void;
  /** @default 'secondary' */
  variant?: EntgraButtonVariant;
  loading?: boolean;
  disabled?: boolean;
}

export interface EntgraFormLayoutProps extends EntgraPassthroughProps {
  /** One or more `EntgraFormSection` elements. */
  children: ReactNode;

  onCancel?: () => void;
  cancelLabel?: ReactNode;

  /** Bare "Save" action — omitted from the footer unless `onSave` is passed. */
  onSave?: () => void;
  saveLabel?: ReactNode;

  onSaveNew?: () => void;
  saveNewLabel?: ReactNode;

  onSaveClose?: () => void;
  saveCloseLabel?: ReactNode;

  /** Extra footer actions rendered before the built-in save buttons. */
  extraActions?: EntgraFormLayoutAction[];

  /** Disables every footer button and shows a spinner on the pressed one. */
  saving?: boolean;
}
