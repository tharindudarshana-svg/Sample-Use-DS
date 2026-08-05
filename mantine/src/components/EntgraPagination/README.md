# EntgraPagination

Three pagination patterns for three contexts: numbered pager for data
tables, a lighter prev/next pair for detail records, and a load-more button
for feeds.

## Import

```tsx
import { EntgraPagination, EntgraSimplePagination, EntgraLoadMore } from '@entgra-ui/mantine';
```

## Description

- **`EntgraPagination`** — numbered pager with a "rows per page" selector.
  Built on Mantine's `Pagination` + `Select`. Use for data tables.
- **`EntgraSimplePagination`** — a bare Previous/Next pair. Use when paging
  through a single detail record rather than a page of many.
- **`EntgraLoadMore`** — a single button that appends more items. Use for
  feeds/infinite lists.

## Basic example

```tsx
<EntgraPagination
  totalPages={4972}
  page={page}
  onPageChange={setPage}
  pageSize={pageSize}
  onPageSizeChange={setPageSize}
/>

<EntgraSimplePagination page={recordIndex} totalPages={records.length} onPrevious={goPrev} onNext={goNext} />

<EntgraLoadMore count={20} loading={isLoadingMore} onClick={loadMore} />
```

## EntgraPagination props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `totalPages` | `number` | — | **Required.** |
| `page` / `defaultPage` | `number` | `1` | Controlled/uncontrolled current page. |
| `onPageChange` | `(page: number) => void` | — | Fires on page change. |
| `pageSize` / `defaultPageSize` | `number` | first of `pageSizeOptions` | Controlled/uncontrolled page size. |
| `onPageSizeChange` | `(pageSize: number) => void` | — | Fires on page-size change. |
| `pageSizeOptions` | `number[]` | `[10, 25, 50]` | Options in the page-size `Select`. |
| `pageSizeLabel` | `string` | `'Rows per page'` | Label next to the selector. |
| `hidePageSize` | `boolean` | `false` | Hides the page-size selector. |
| `siblings` / `boundaries` | `number` | `1` / `1` | Passed straight through to Mantine `Pagination`. |

## EntgraSimplePagination props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onPrevious` / `onNext` | `() => void` | — | Click handlers. |
| `disablePrevious` / `disableNext` | `boolean` | — | Explicit disabled state (wins over `page`/`totalPages`). |
| `page` / `totalPages` | `number` | — | Optional — when both are given, edge buttons disable automatically at the boundaries. |
| `previousLabel` / `nextLabel` | `string` | `'Previous'` / `'Next'` | Button copy. |

## EntgraLoadMore props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onClick` | `() => void` | — | Click handler. |
| `loading` | `boolean` | `false` | Shows a loading label and disables the button. |
| `disabled` | `boolean` | `false` | Disables the button. |
| `count` | `number` | — | Folded into the default label, e.g. "Load 20 more". |
| `label` | `string` | — | Full label override; wins over `count`. |

## Customization

- `EntgraPagination` renders prev/next arrows plus numbers
  (`withEdges={false}` under the hood) — pass `siblings`/`boundaries` to
  tune the ellipsis behavior for very large page counts.
- `EntgraSimplePagination` works fully controlled off `disablePrevious`/
  `disableNext` if you don't want to pass `page`/`totalPages`.

## TypeScript

```tsx
import type { EntgraPaginationProps, EntgraSimplePaginationProps, EntgraLoadMoreProps } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraStepper`](../EntgraStepper/README.md) — a similar Back/Next affordance, but for a linear flow instead of a record set
