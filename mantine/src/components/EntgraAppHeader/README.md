# EntgraAppHeader

Two header variants exported from one directory: `EntgraGlobalHeader` (the
fixed top bar for the whole product) and `EntgraPageHeader` (the per-route
header inside the content area).

## Import

```tsx
import { EntgraGlobalHeader, EntgraPageHeader } from '@entgra-ui/mantine';
```

## Description

`EntgraGlobalHeader` is fixed across the whole product: brand/logo, an
optional breadcrumb, a centered "Navigate me to…" search, a Create button,
language / notifications (with an unread dot) / settings action icons, and
an account menu opened by clicking the avatar trigger — built on Mantine's
`Menu` so you get focus trapping and outside-click handling for free.

`EntgraPageHeader` sits below it, changes per route, and carries the
breadcrumb, page title + description, and page-scoped actions. Keep only
one primary button in `actions`.

## Basic example

```tsx
<EntgraGlobalHeader
  brandName="Facility Console"
  breadcrumbItems={[{ label: 'Configurations' }, { label: 'Users' }]}
  searchValue={query}
  onSearchChange={setQuery}
  onCreateClick={openCreateModal}
  hasUnreadNotifications
  user={{ name: 'tharinduDarshana', role: 'Admin', email: 'tharindu_d@leco.lk' }}
  onMenuItemClick={(id) => id === 'logout' && signOut()}
/>

<EntgraPageHeader
  breadcrumbItems={[{ label: 'Home' }, { label: 'Disconnection Notices' }]}
  title="Disconnection Notices"
  description="Search, filter and act on notices across every collection centre."
  actions={
    <>
      <EntgraButton variant="secondary" icon={IconRefresh}>Refresh</EntgraButton>
      <EntgraButton variant="secondary" icon={IconDownload}>Download CSV</EntgraButton>
      <EntgraButton variant="primary">New notice</EntgraButton>
    </>
  }
/>
```

## EntgraGlobalHeader props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `ReactNode` | — | Full custom brand lockup override. |
| `brandInitial` | `string` | `'A'` | Letter in the default logo tile. |
| `brandName` | `string` | — | Product name next to the logo tile. |
| `breadcrumbItems` | `EntgraBreadcrumbItem[]` | — | Optional breadcrumb rendered next to the brand. |
| `searchValue` / `onSearchChange` | `string` / `fn` | — | Controlled search; falls back to internal state when omitted. |
| `onSearchSubmit` | `(value: string) => void` | — | Fires on Enter. |
| `searchPlaceholder` | `string` | `'Navigate me to…'` | Search placeholder copy. |
| `showSearch` | `boolean` | `true` | Hides the search field. |
| `showCreate` / `createLabel` / `onCreateClick` | `boolean` / `string` / `fn` | `true` / `'Create'` | Primary Create button. |
| `showLanguage` / `onLanguageClick` | `boolean` / `fn` | `true` | Language icon action. |
| `showNotifications` / `hasUnreadNotifications` / `onNotificationsClick` | `boolean` / `boolean` / `fn` | `true` / `false` | Notifications icon action + unread dot. |
| `showSettings` / `onSettingsClick` | `boolean` / `fn` | `true` | Settings icon action. |
| `extraActions` | `ReactNode` | — | Extra content inserted before the account menu. |
| `user` | `EntgraHeaderUser` | — | **Required.** `{ name, role?, email?, initials?, avatarSrc? }` for the trigger + menu header. |
| `menuItems` | `EntgraHeaderMenuItem[]` | Change Password / Usage / Full Screen Mode / Start UI Tour / Logout | Account dropdown items. |
| `onMenuItemClick` | `(id: string) => void` | — | Fires after an item's own `onClick`, with the item's `id`. |

## EntgraPageHeader props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `breadcrumbItems` | `EntgraBreadcrumbItem[]` | — | Optional breadcrumb above the title. |
| `title` | `ReactNode` | — | **Required.** |
| `description` | `ReactNode` | — | Sub-line under the title. |
| `actions` | `ReactNode` | — | Page-scoped actions, right-aligned. Keep one primary button. |

## Customization

- `EntgraHeaderMenuItem.dividerBefore` draws a divider above that item (used above Logout in the default set).
- `EntgraHeaderMenuItem.tone="danger"` tints the item red (used for Logout).
- The global header is meant to be rendered once and fixed; the page header is rendered per-route inside your content area.

## TypeScript

```tsx
import type { EntgraGlobalHeaderProps, EntgraPageHeaderProps, EntgraHeaderUser, EntgraHeaderMenuItem } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraBreadCrumb`](../EntgraBreadCrumb/README.md) — the breadcrumb primitive both headers build on.
- [`EntgraSidebar`](../EntgraSidebar/README.md) — the nav rail this header pairs with.
- [`EntgraAvatar`](../EntgraAvatar/README.md) — used for the account trigger.
