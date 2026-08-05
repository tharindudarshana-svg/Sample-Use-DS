import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // @entgra-ui/mantine is linked in via a local `file:` dependency and
    // ships its own node_modules/react — without this alias Vite bundles
    // two separate React copies (app's + the linked package's), and hooks
    // break across that boundary. Force every resolution to this app's
    // single copy. Not needed when consuming @entgra-ui/mantine as a
    // normal npm dependency (only peer deps, no nested react) — this is
    // purely a local-dev/file-linking concern.
    dedupe: ['react', 'react-dom'],
    alias: {
      react: path.resolve(import.meta.dirname, 'node_modules/react'),
      'react-dom': path.resolve(import.meta.dirname, 'node_modules/react-dom'),
    },
  },
  optimizeDeps: {
    // @entgra-ui/mantine is a `file:` (symlinked) dependency, so Vite's dev
    // server treats it as "your own source" and serves its compiled
    // CommonJS straight from disk via /@fs/... instead of running it
    // through esbuild's CommonJS→ESM interop step first. That interop step
    // is what makes `export { EntgraFoo }` resolve correctly — skip it and
    // every named import throws "does not provide an export named ..." at
    // runtime in `npm run dev` (this does NOT affect `npm run build` /
    // `vite preview`, which always pre-bundle everything regardless).
    // Forcing it into `include` makes Vite pre-bundle it like a normal
    // node_modules package even though it's linked. Not needed once
    // @entgra-ui/mantine is consumed as a real npm-published dependency.
    include: ['@entgra-ui/mantine'],
  },
})
