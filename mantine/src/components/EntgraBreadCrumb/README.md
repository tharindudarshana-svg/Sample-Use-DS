# EntgraBreadCrumb

The plain breadcrumb trail, plus `EntgraActionBreadCrumb` which pairs it with
a right-aligned actions row.

## Import

```tsx
import { EntgraBreadCrumb, EntgraActionBreadCrumb } from '@entgra-ui/mantine';
```

## Description

`EntgraBreadCrumb` renders a trail of ash-tinted links with `/` separators;
the final item is always the bold ash-900 current-page label, never a link.
Built on Mantine's `Breadcrumbs`.

`EntgraActionBreadCrumb` adds a right-aligned `actions` slot next to the
trail — the pattern used at the top of a page header, above the title.

## Basic example

```tsx
<EntgraBreadCrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Billing', href: '/billing' },
    { label: 'Invoice INV-202601' },
  ]}
/>

<EntgraActionBreadCrumb
  items={[{ label: 'Home', href: '/' }, { label: 'Disconnection Notices' }]}
  actions={
    <>
      <EntgraButton variant="secondary" icon={IconRefresh}>Refresh</EntgraButton>
      <EntgraButton variant="primary">New notice</EntgraButton>
    </>
  }
/>
```

## Props

### EntgraBreadCrumb

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `EntgraBreadcrumbItem[]` | — | `{ label, href?, onClick? }` trail, in order. Last item renders as the current page. |
| `separator` | `ReactNode` | `'/'` | Divider between items. |
| `className` | `string` | — | Extra class on the root. |
| `style` | `CSSProperties` | — | Inline style merged onto the root. |

### EntgraActionBreadCrumb

Extends all `EntgraBreadCrumb` props, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` | `ReactNode` | — | Right-aligned content (typically `EntgraButton`s). Row wraps below the trail on narrow viewports. |

## Customization

- Pass `onClick` instead of `href` on an item to intercept navigation (e.g. router push) without a full page reload.
- Pair with `EntgraPageHeader` when you also need a title/description, or use `EntgraActionBreadCrumb` alone for lighter-weight pages.

## TypeScript

```tsx
import type { EntgraBreadCrumbProps, EntgraActionBreadCrumbProps, EntgraBreadcrumbItem } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraAppHeader`](../EntgraAppHeader/README.md) — `EntgraPageHeader` uses this same breadcrumb pattern above its title.
