import React, { useState } from 'react';
import { Menu } from '@mantine/core';
import {
  IconSearch,
  IconPlus,
  IconWorld,
  IconBell,
  IconSettings,
  IconChevronDown,
  IconLock,
  IconChartLine,
  IconMaximize,
  IconHelpCircle,
  IconLogout,
} from '@tabler/icons-react';
import { EntgraBreadCrumb } from '../EntgraBreadCrumb';
import { EntgraAvatar } from '../EntgraAvatar';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraGlobalHeaderProps, EntgraPageHeaderProps, EntgraHeaderMenuItem } from './types';

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase() || name.slice(0, 2).toUpperCase();
}

const DEFAULT_MENU_ITEMS: EntgraHeaderMenuItem[] = [
  { id: 'change-password', label: 'Change Password', icon: IconLock },
  { id: 'usage', label: 'Usage', icon: IconChartLine },
  { id: 'fullscreen', label: 'Full Screen Mode', icon: IconMaximize },
  { id: 'tour', label: 'Start UI Tour', icon: IconHelpCircle },
  { id: 'logout', label: 'Logout', icon: IconLogout, tone: 'danger', dividerBefore: true },
];

/**
 * The fixed global header: brand lockup, optional breadcrumb, a centered
 * "Navigate me to…" search, a Create button, language / notifications
 * (unread dot) / settings action icons, and an account menu opened by
 * clicking the avatar trigger. Built on Mantine's `Menu` for the dropdown.
 */
export function EntgraGlobalHeader({
  brand,
  brandInitial = 'A',
  brandName,
  breadcrumbItems,
  searchValue,
  onSearchChange,
  onSearchSubmit,
  searchPlaceholder = 'Navigate me to…',
  showSearch = true,
  showCreate = true,
  createLabel = 'Create',
  onCreateClick,
  showLanguage = true,
  onLanguageClick,
  showNotifications = true,
  hasUnreadNotifications = false,
  onNotificationsClick,
  showSettings = true,
  onSettingsClick,
  extraActions,
  user,
  menuItems = DEFAULT_MENU_ITEMS,
  onMenuItemClick,
  className,
  style,
}: EntgraGlobalHeaderProps) {
  const [search, setSearch] = useState(searchValue ?? '');
  const effectiveSearch = searchValue ?? search;

  const updateSearch = (v: string) => {
    if (searchValue === undefined) setSearch(v);
    onSearchChange?.(v);
  };

  return (
    <header className={cx(styles.globalHeader, className)} style={style}>
      {brand ?? (
        <div className={styles.brand}>
          <div className={styles.brandMark}>{brandInitial}</div>
          <div className={styles.brandName}>{brandName}</div>
        </div>
      )}

      {breadcrumbItems && breadcrumbItems.length > 0 && (
        <div className={styles.headerCrumb}>
          <EntgraBreadCrumb items={breadcrumbItems} />
        </div>
      )}

      {showSearch && (
        <div className={styles.searchWrap}>
          <IconSearch size={16} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            placeholder={searchPlaceholder}
            value={effectiveSearch}
            onChange={(e) => updateSearch(e.currentTarget.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSearchSubmit?.(effectiveSearch)}
          />
        </div>
      )}

      <div className={styles.actions}>
        {showCreate && (
          <button type="button" className={styles.createBtn} onClick={onCreateClick}>
            {createLabel}
            <IconPlus size={15} stroke={2.4} />
          </button>
        )}
        {showLanguage && (
          <button type="button" aria-label="Language" className={styles.iconBtn} onClick={onLanguageClick}>
            <IconWorld size={17} stroke={2} />
          </button>
        )}
        {showNotifications && (
          <button type="button" aria-label="Notifications" className={styles.iconBtn} onClick={onNotificationsClick}>
            <IconBell size={17} stroke={2} />
            {hasUnreadNotifications && <span className={styles.notifDot} />}
          </button>
        )}
        {showSettings && (
          <button type="button" aria-label="Settings" className={styles.iconBtn} onClick={onSettingsClick}>
            <IconSettings size={17} stroke={2} />
          </button>
        )}
        {extraActions}

        <div className={styles.divider} />

        <Menu shadow="md" width={220} position="bottom-end" offset={10} withinPortal>
          <Menu.Target>
            <button type="button" className={styles.accountTrigger}>
              <EntgraAvatar
                initials={user.initials ?? initialsOf(user.name)}
                src={user.avatarSrc}
                size="xs"
                accent
              />
              <span className={styles.accountText}>
                <span className={styles.accountName}>{user.name}</span>
                {user.role && <span className={styles.accountRole}>{user.role}</span>}
              </span>
              <IconChevronDown size={15} stroke={2.2} className={styles.accountChevron} />
            </button>
          </Menu.Target>
          <Menu.Dropdown className={styles.menuDropdown}>
            <div className={styles.menuHeader}>
              <div className={styles.menuHeaderName}>{user.name}</div>
              {user.email && <div className={styles.menuHeaderEmail}>{user.email}</div>}
            </div>
            <Menu.Divider />
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <React.Fragment key={item.id}>
                  {item.dividerBefore && <Menu.Divider />}
                  <Menu.Item
                    className={cx(styles.menuItem, item.tone === 'danger' && styles.menuItemDanger)}
                    leftSection={Icon ? <Icon size={16} stroke={2} /> : undefined}
                    onClick={() => {
                      item.onClick?.();
                      onMenuItemClick?.(item.id);
                    }}
                  >
                    {item.label}
                  </Menu.Item>
                </React.Fragment>
              );
            })}
          </Menu.Dropdown>
        </Menu>
      </div>
    </header>
  );
}

/**
 * The per-route page header: breadcrumb, title + description, and
 * page-scoped actions (Refresh, Download CSV, primary…). Sits below the
 * fixed global header inside the content area. Keep only one primary
 * button in `actions`.
 */
export function EntgraPageHeader({ breadcrumbItems, title, description, actions, className, style }: EntgraPageHeaderProps) {
  return (
    <div className={cx(styles.pageHeader, className)} style={style}>
      <div className={styles.pageMain}>
        {breadcrumbItems && breadcrumbItems.length > 0 && (
          <div className={styles.pageCrumb}>
            <EntgraBreadCrumb items={breadcrumbItems} />
          </div>
        )}
        <h3 className={styles.pageTitle}>{title}</h3>
        {description && <p className={styles.pageDescription}>{description}</p>}
      </div>
      {actions && <div className={styles.pageActions}>{actions}</div>}
    </div>
  );
}

export default EntgraGlobalHeader;
