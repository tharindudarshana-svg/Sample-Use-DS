import React, { useState } from 'react';
import { Tooltip } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { IconChevronDown, IconChevronLeft, IconMenu2 } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraSidebarProps, EntgraSidebarItem, EntgraSidebarChildItem } from './types';

/**
 * The shared primary nav rail: brand lockup, single links, collapsible
 * groups with nested children, one accent-tinted active state with a
 * leading bar, count badges, and a collapse toggle that folds it to a
 * ~76px icon rail. Below `breakpoint` (default 900px) it becomes a
 * slide-in drawer behind a hamburger top bar, with a tap-to-close backdrop.
 *
 * All interaction state (active item, expanded groups, collapsed, mobile
 * drawer open) follows the controlled-with-uncontrolled-fallback pattern —
 * pass the `*Id`/`*Ids`/`collapsed`/`mobileOpen` props to control it, or
 * leave them out and the component manages its own state.
 */
export function EntgraSidebar({
  brand,
  brandInitial = 'E',
  brandName,
  brandTagline,
  items,
  activeId,
  defaultActiveId,
  onActiveChange,
  expandedIds,
  defaultExpandedIds,
  onExpandedChange,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  collapsible = true,
  collapseLabel = 'Collapse',
  breakpoint = 900,
  mobileOpen,
  defaultMobileOpen = false,
  onMobileOpenChange,
  onNavigate,
  className,
  style,
}: EntgraSidebarProps) {
  const [activeState, setActiveState] = useState(defaultActiveId);
  const [expandedState, setExpandedState] = useState<string[]>(defaultExpandedIds ?? []);
  const [collapsedState, setCollapsedState] = useState(defaultCollapsed);
  const [mobileOpenState, setMobileOpenState] = useState(defaultMobileOpen);

  const isMobile = useMediaQuery(`(max-width: ${breakpoint - 1}px)`, false, { getInitialValueInEffect: false });

  const effectiveActive = activeId ?? activeState;
  const effectiveExpanded = expandedIds ?? expandedState;
  const effectiveCollapsed = collapsed ?? collapsedState;
  const effectiveMobileOpen = mobileOpen ?? mobileOpenState;

  const setActive = (id: string) => {
    if (activeId === undefined) setActiveState(id);
    onActiveChange?.(id);
  };
  const setExpanded = (ids: string[]) => {
    if (expandedIds === undefined) setExpandedState(ids);
    onExpandedChange?.(ids);
  };
  const setCollapsed = (val: boolean) => {
    if (collapsed === undefined) setCollapsedState(val);
    onCollapsedChange?.(val);
  };
  const setMobileOpen = (open: boolean) => {
    if (mobileOpen === undefined) setMobileOpenState(open);
    onMobileOpenChange?.(open);
  };

  const toggleGroup = (id: string, forceOpen = false) => {
    const isOpen = effectiveExpanded.includes(id);
    if (forceOpen && isOpen) return;
    const next = isOpen ? effectiveExpanded.filter((x) => x !== id) : [...effectiveExpanded, id];
    setExpanded(next);
  };

  const iconOnly = effectiveCollapsed && !isMobile;

  const handleGroupClick = (item: EntgraSidebarItem) => {
    if (iconOnly) {
      setCollapsed(false);
      toggleGroup(item.id, true);
      return;
    }
    toggleGroup(item.id);
  };

  const handleLinkClick = (item: EntgraSidebarItem | EntgraSidebarChildItem) => {
    setActive(item.id);
    item.onClick?.();
    onNavigate?.(item);
    if (isMobile) setMobileOpen(false);
  };

  const renderNavRow = (
    node: JSX.Element,
    label: string,
  ) => (iconOnly ? (
    <Tooltip label={label} position="right" offset={12} withArrow openDelay={150}>
      {node}
    </Tooltip>
  ) : (
    node
  ));

  const renderTopItem = (item: EntgraSidebarItem) => {
    const isGroup = !!item.children && item.children.length > 0;
    const isActive = !isGroup && effectiveActive === item.id;
    const isExpanded = effectiveExpanded.includes(item.id);
    const Icon = item.icon;

    const row = (
      <div
        key={item.id}
        className={cx(styles.navItem, isActive && styles.navItemActive)}
        onClick={() => (isGroup ? handleGroupClick(item) : handleLinkClick(item))}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            isGroup ? handleGroupClick(item) : handleLinkClick(item);
          }
        }}
        role="button"
        tabIndex={0}
        aria-expanded={isGroup ? isExpanded : undefined}
        aria-current={isActive ? 'page' : undefined}
      >
        {isActive && <span className={styles.activeBar} />}
        {Icon && <Icon size={18} className={styles.navIcon} />}
        <span className={cx(styles.navLabel, iconOnly && styles.navLabelHidden)}>{item.label}</span>
        {!isGroup && item.badge != null && !iconOnly && <span className={styles.navBadge}>{item.badge}</span>}
        {!isGroup && item.badge != null && iconOnly && <span className={styles.navDot} />}
        {isGroup && !iconOnly && (
          <IconChevronDown size={15} stroke={2.2} className={cx(styles.chevron, isExpanded && styles.chevronOpen)} />
        )}
      </div>
    );

    return (
      <React.Fragment key={item.id}>
        {renderNavRow(row, item.label)}
        {isGroup && (
          <div className={cx(styles.groupBody, isExpanded && !iconOnly && styles.groupBodyOpen)}>
            <div className={styles.groupBodyInner}>
              {item.children!.map((child) => {
                const childActive = effectiveActive === child.id;
                const ChildIcon = child.icon;
                return (
                  <div
                    key={child.id}
                    className={cx(styles.navItem, styles.navItemChild, childActive && styles.navItemActive)}
                    onClick={() => handleLinkClick(child)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleLinkClick(child);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-current={childActive ? 'page' : undefined}
                  >
                    {childActive && <span className={styles.activeBar} />}
                    {ChildIcon && <ChildIcon size={16} className={styles.navIcon} />}
                    <span className={styles.navLabel}>{child.label}</span>
                    {child.badge != null && <span className={styles.navBadge}>{child.badge}</span>}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </React.Fragment>
    );
  };

  const rail = (
    <nav
      className={cx(
        styles.rail,
        iconOnly && styles.railCollapsed,
        isMobile && styles.railDrawer,
        isMobile && effectiveMobileOpen && styles.railDrawerOpen,
      )}
      aria-label="Primary"
    >
      <div className={cx(styles.brandRow, iconOnly && styles.brandRowCollapsed)}>
        {brand ?? (
          <>
            <div className={styles.brandMark}>{brandInitial}</div>
            {!iconOnly && (
              <div className={styles.brandLabel}>
                <div className={styles.brandName}>{brandName}</div>
                {brandTagline && <div className={styles.brandTagline}>{brandTagline}</div>}
              </div>
            )}
          </>
        )}
      </div>

      <div className={styles.navList}>{items.map(renderTopItem)}</div>

      {collapsible && !isMobile && (
        <div className={styles.collapseRow}>
          {renderNavRow(
            <div
              className={styles.navItem}
              onClick={() => setCollapsed(!effectiveCollapsed)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setCollapsed(!effectiveCollapsed);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={collapseLabel}
            >
              <IconChevronLeft
                size={17}
                stroke={2}
                className={cx(styles.navIcon, styles.collapseIcon, iconOnly && styles.collapseIconRotated)}
              />
              {!iconOnly && <span className={styles.navLabel}>{collapseLabel}</span>}
            </div>,
            collapseLabel,
          )}
        </div>
      )}
    </nav>
  );

  return (
    <div className={cx(styles.root, className)} style={style}>
      {isMobile && (
        <div className={styles.mobileBar}>
          <button
            type="button"
            aria-label="Open navigation"
            className={styles.hamburgerBtn}
            onClick={() => setMobileOpen(true)}
          >
            <IconMenu2 size={18} stroke={2.4} />
          </button>
          <div className={styles.mobileBrandMark}>{brandInitial}</div>
        </div>
      )}
      {isMobile && (
        <div
          className={cx(styles.backdrop, effectiveMobileOpen && styles.backdropVisible)}
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}
      {rail}
    </div>
  );
}

export default EntgraSidebar;
