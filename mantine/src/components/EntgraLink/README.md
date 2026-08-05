# EntgraLink

Every link shape an ERP screen needs, behind one `variant` prop.

## Import

```tsx
import { EntgraLink } from '@entgra-ui/mantine';
```

## Description

`inline` is a plain accent-colored text link for use mid-sentence (e.g. "linked
to customer Nimal Perera"). `reference` opens a related record and carries a
small glyph (arrow/chevron/external) so the user knows before clicking that
they're about to navigate away. `contact` pairs a leading icon with an email/
phone/address value. `action` is the bold "See all 48 bills →" pattern for
list footers. `tile` is a card-style quick-link with an icon, title, and
caption.

## Basic example

```tsx
<p>
  This invoice is linked to <EntgraLink href="/customers/1">customer Nimal Perera</EntgraLink>.
</p>

<EntgraLink variant="reference" href="/customers/1">
  Open customer record
</EntgraLink>

<EntgraLink variant="contact" icon={IconMail} href="mailto:nimal.perera@example.lk">
  nimal.perera@example.lk
</EntgraLink>

<EntgraLink variant="action" href="/bills">See all 48 bills →</EntgraLink>

<EntgraLink variant="tile" icon={IconPlus} title="New bill" description="Quick link tile" href="/bills/new" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Link text (`inline`/`reference`/`contact`/`action`). |
| `href` | `string` | `'#'` | Link target. |
| `variant` | `'inline' \| 'reference' \| 'contact' \| 'action' \| 'tile'` | `'inline'` | Visual style. |
| `glyph` | `'arrow' \| 'chevron' \| 'external'` | `'arrow'` | Glyph shown on `reference` links. |
| `icon` | `EntgraIconType` | — | Leading icon for `contact`/`tile`. |
| `title` | `ReactNode` | — | `tile` variant title line. |
| `description` | `ReactNode` | — | `tile` variant caption line. |
| `target` / `rel` | `string` | — | Native anchor attributes. |
| `onClick` | `MouseEventHandler` | — | Click handler. |

## Customization

- Use `reference` (not `inline`) any time the destination is a different
  record — the glyph is the whole point, it sets navigation expectations.
- `action` links are for "see all" / "view more" footers, not body copy.

## TypeScript

```tsx
import type { EntgraLinkProps, EntgraLinkVariant, EntgraLinkGlyph } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraButton`](../EntgraButton/README.md) — `variant="link"` for inline text actions styled as a button
- [`EntgraMasterDetail`](../EntgraMasterDetail/README.md) — record rows often lead into `EntgraLink` references
