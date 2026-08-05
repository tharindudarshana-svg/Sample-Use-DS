# Foundry OS

A working 3-page dashboard app built entirely from `@entgra-ui/mantine` (the
Ash design system component library), reimplementing the "Digital Factory
Redesign" prototype's Dashboard, Machines Live, and Production Plans views
as real, interactive React.

## Pages

- **`/` — Dashboard**: KPI tiles, machine status summary with an OEE
  progress bar, recent critical alerts, and quick-link cards. Built with
  `EntgraKpiTile`/`EntgraKpiGrid`, `EntgraCard`, `EntgraProgressBar`.
- **`/machines` — Machines Live**: A searchable, status-filterable grid of
  machine cards; clicking a card opens an `EntgraDrawer` with full device
  detail (cycle efficiency, recent activity, actions). Shows
  `EntgraEmptyState` when a filter matches nothing.
- **`/production-plans` — Production Plans**: A sortable, searchable,
  paginated `EntgraAppTable` of scheduled machine runs, with an
  `EntgraModal` to add a new plan and toast feedback (`EntgraToastProvider`)
  on every action.

All three pages share one `AppShell` (`src/AppShell.tsx`) built from
`EntgraSidebar` (grouped nav, matching the original prototype's structure)
and `EntgraGlobalHeader` + `EntgraPageHeader`.

## Run it

This app depends on `@entgra-ui/mantine` via a local `file:../mantine` path
(see `package.json`), so the two folders must stay siblings — keep this
`foundry-os/` folder next to `mantine/`, exactly as they're zipped.

```bash
# 1. Build the component library first (creates mantine/dist)
cd mantine
npm install
npm run build

# 2. Then install and run this app
cd ../foundry-os
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173) and use the
sidebar to move between Dashboard, Machines Live, and Production Plans
(under Factory Assets).

## Try it interactively

- On **Machines Live**: type in the search box or click a status pill
  (Running/Idle/Stopped/Maintenance/Offline) to filter the grid; click any
  machine card to open its detail drawer.
- On **Production Plans**: click a sortable column header (SAP Code, Mould
  Code, Shift, …) to re-sort; search narrows the table; "Add Production
  Plan" opens a modal — submitting it adds a new row and shows a toast.

## Notes

- `vite.config.ts` aliases `react`/`react-dom` to this app's own copy —
  only needed because `@entgra-ui/mantine` is linked in locally via `file:`
  (which can otherwise pull in a second, conflicting copy of React from its
  own `node_modules`). A normal npm install of a published package wouldn't
  need this.
- `src/data.ts` holds the sample dataset (machines, production plans,
  alerts), ported from the original prototype's hardcoded data.
- Every screen is composed purely from `@entgra-ui/mantine` exports — no
  other UI library or custom design-system CSS was introduced.
