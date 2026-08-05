import React, { forwardRef } from 'react';
import { UnstyledButton, Loader } from '@mantine/core';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraButtonProps, EntgraIconButtonProps } from './types';

/**
 * The library's single button primitive. One primary action per view —
 * everything else steps down to secondary, ghost, or link. `destructive` is
 * the only place semantic red appears on a button; pair it with
 * `EntgraConfirmDialog` for anything irreversible.
 */
export const EntgraButton = forwardRef<HTMLButtonElement, EntgraButtonProps>(function EntgraButton(
  {
    children,
    variant = 'primary',
    size = 'md',
    icon: Icon,
    iconPosition = 'left',
    loading = false,
    disabled = false,
    fullWidth = false,
    type = 'button',
    className,
    style,
    onClick,
    ...rest
  },
  ref,
) {
  const iconSize = size === 'lg' ? 16 : size === 'sm' ? 13 : 15;
  const isLinkLike = variant === 'link';
  const loaderColor = variant === 'primary' || variant === 'destructive' ? '#fff' : 'var(--entgra-accent)';

  const content = (
    <>
      {loading ? (
        <Loader size={iconSize} color={loaderColor} type="oval" />
      ) : (
        Icon && iconPosition === 'left' && <Icon size={iconSize} />
      )}
      {children}
      {!loading && Icon && iconPosition === 'right' && <Icon size={iconSize} />}
    </>
  );

  return (
    <UnstyledButton
      ref={ref}
      type={type}
      component={isLinkLike ? 'button' : undefined}
      className={cx(styles.btn, styles[variant], styles[size], fullWidth && styles.fullWidth, className)}
      style={style}
      disabled={disabled || loading}
      data-loading={loading || undefined}
      onClick={onClick}
      {...rest}
    >
      {content}
    </UnstyledButton>
  );
});

/** Icon-only affordance (toolbar actions, table row actions). Always requires `aria-label`. */
export const EntgraIconButton = forwardRef<HTMLButtonElement, EntgraIconButtonProps>(function EntgraIconButton(
  { icon: Icon, size = 'md', variant = 'default', disabled = false, className, style, onClick, ...rest },
  ref,
) {
  const iconSize = size === 'lg' ? 18 : size === 'sm' ? 14 : 16;
  return (
    <UnstyledButton
      ref={ref}
      type="button"
      className={cx(
        styles.iconBtn,
        variant === 'default' ? styles.iconBtnDefault : styles.iconBtnGhost,
        styles[size],
        className,
      )}
      style={style}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      <Icon size={iconSize} />
    </UnstyledButton>
  );
});

export default EntgraButton;
