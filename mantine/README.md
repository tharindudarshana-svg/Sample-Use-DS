# @entgra-ui/mantine

The Entgra **Ash** design system — a single neutral (ash-gray) component set
for dashboard products, built on [Mantine](https://mantine.dev). Every
product re-themes the same components from two tokens (`accent`, `radius`)
instead of forking the component set per brand.

Implements the full [Ash Component Library](../project/Ash%20Component%20Library.md)
design (~90 components across foundations, forms, navigation, data display,
overlays, and dashboard-specific patterns).

## Installation

```bash
npm install @entgra-ui/mantine @mantine/core @mantine/hooks @tabler/icons-react react react-dom
```

`@mantine/core`, `@mantine/hooks`, `react`, and `react-dom` are peer
dependencies — install the versions your app already uses (Mantine v7+,
React 18+).

Mantine ships its own base stylesheet; import it once, before this
package's components render:

```tsx
import '@mantine/core/styles.css';
```

## Usage

Wrap your app in `EntgraThemeProvider` once, near the root. This is what
turns "one accent + one radius" into the whole library's theme:

```tsx
import '@mantine/core/styles.css';
import { EntgraThemeProvider, EntgraButton, EntgraKpiTile, EntgraKpiGrid } from '@entgra-ui/mantine';
import { IconBolt } from '@tabler/icons-react';

function App() {
  return (
    <EntgraThemeProvider accent="#5b3df0" radius={10}>
      <EntgraKpiGrid layout="grid" stretch>
        <EntgraKpiTile label="Installed Capacity" value="12.4" unit="MW" icon={IconBolt} accent="amber" />
      </EntgraKpiGrid>
      <EntgraButton variant="primary">Save changes</EntgraButton>
    </EntgraThemeProvider>
  );
}
```

Every component's own README (`src/components/<Name>/README.md`) documents
its specific props with examples — start there for the component you need.
The full list is also re-exported from the package root, so your editor's
autocomplete on `import { ... } from '@entgra-ui/mantine'` is a fast way to
browse what's available.

Swapping brand: change only `accent`/`radius` on `EntgraThemeProvider` (per
product, per route, even at runtime from a settings screen) — component
structure and behavior never change, only the palette.

## Build instructions

```bash
npm install
npm run build       # babel compile src -> dist, then fix up type declarations
npm run typecheck    # tsc --noEmit-style check across all components
```

`npm run watch` recompiles on change — pair with the local-testing flow below
when iterating against a consuming app.

## Adding a new component

See [`CONVENTIONS.md`](./CONVENTIONS.md) for the full spec (file layout,
design tokens, Mantine-vs-hand-rolled rules, prop conventions, README
template). Short version:

1. `src/components/EntgraFoo/{index.tsx, types.ts, styles.module.css, README.md}`
2. Export it from `src/index.js`
3. Add its ambient declaration to `src/types.d.ts`
4. `npm run build` and confirm no errors

## Testing locally against a consuming app (yalc)

[`yalc`](https://github.com/wclr/yalc) links this package into another repo
without publishing to a registry — use it while developing a component
against its real host app.

```bash
npm install -g yalc

# In this repo:
npm run build
yalc publish

# In the consuming app:
yalc link @entgra-ui/mantine
npm run dev   # or your usual start command
```

While iterating, run `npm run watch` here so `yalc publish --push` (or a
watch script in the consuming app) picks up changes without a manual
republish each time. Vite users: exclude the linked package from
dependency pre-bundling and watch it explicitly —

```ts
// vite.config.ts
export default defineConfig({
  server: { watch: { ignored: ['!**/node_modules/@entgra-ui/mantine/**'] } },
  optimizeDeps: { exclude: ['@entgra-ui/mantine'] },
});
```

When done testing, remove the link and reinstall the published version:

```bash
yalc remove @entgra-ui/mantine
npm install
```

## Design source

The component set is implemented from a Claude Design handoff bundle:
`../project/Ash Component Library.dc.html` (the interactive prototype) and
`../project/Ash Component Library.md` (a prose spec per section, with "when
to use" guidance). `../chats/chat1.md` has the full design conversation if
you need the reasoning behind a particular pattern (e.g. why the table
filter bar's Search button is positioned the way it is).
