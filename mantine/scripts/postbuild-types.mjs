#!/usr/bin/env node
// Runs after `babel src --out-dir dist`. Babel strips TypeScript types, so
// this script re-attaches them for every plain .ts file in src (excluding
// .tsx components and the hand-written root src/types.d.ts, handled below):
//
//   1. Always copies the original .ts source into dist next to its compiled
//      .js, so consumers' TypeScript module resolution finds real type
//      declarations for `import('./foo')` — TS prefers a sibling .ts over
//      .js during resolution, and plain Node's `require()` only ever
//      considers .js/.json/.node, so the two coexist without conflict.
//   2. If the compiled .js turns out to be an empty stub (true for any
//      module that only has type-only exports — interfaces, `export type`,
//      `import type` — e.g. every components/*/types.ts), deletes it, since
//      it carries no runtime value and would otherwise blank-import as `{}`.
//      Modules with real runtime exports alongside type exports (e.g.
//      theme/tokens.ts) keep their compiled .js — that's what `require()`
//      actually loads at runtime.
//
// It also copies the hand-maintained src/types.d.ts to dist/types.d.ts,
// which is what package.json#types points at.
//
// For a normal new component (types.ts + index.tsx + styles.module.css +
// README.md), you do not need to edit this script — it picks up any new
// plain .ts file automatically by walking src/. Only touch this file for
// genuinely new cases this heuristic can't handle.
import { readdirSync, statSync, readFileSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const srcDir = join(root, 'src');
const distDir = join(root, 'dist');

function isEmptyStub(jsPath) {
  if (!existsSync(jsPath)) return false;
  const content = readFileSync(jsPath, 'utf8');
  const stripped = content
    .replace(/"use strict";?/g, '')
    .replace(/Object\.defineProperty\(exports,\s*"__esModule",\s*\{\s*value:\s*true\s*\}\);?/g, '')
    .replace(/exports\.default\s*=\s*void 0;?/g, '')
    .trim();
  return stripped.length === 0;
}

function walk(dir, fn) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, fn);
    else fn(full);
  }
}

let droppedStubs = 0;
let restoredTypes = 0;

walk(srcDir, (srcFile) => {
  // Only plain .ts files (not .tsx, not the hand-written root types.d.ts —
  // handled separately below since it maps to a differently-named output).
  if (!srcFile.endsWith('.ts') || srcFile.endsWith('.d.ts') || srcFile.endsWith('.tsx')) return;

  const rel = srcFile.slice(srcDir.length + 1); // e.g. components/EntgraX/types.ts, theme/tokens.ts
  const distTs = join(distDir, rel);
  const distJs = join(distDir, rel.replace(/\.ts$/, '.js'));

  copyFileSync(srcFile, distTs);
  restoredTypes++;

  if (isEmptyStub(distJs)) {
    rmSync(distJs);
    droppedStubs++;
  }
});

// Hand-maintained root ambient declaration file -> dist/types.d.ts
const rootTypes = join(srcDir, 'types.d.ts');
if (existsSync(rootTypes)) {
  copyFileSync(rootTypes, join(distDir, 'types.d.ts'));
  // Babel treats *.d.ts as *.ts and emits a stub types.js at the root; drop it.
  const rootStub = join(distDir, 'types.js');
  if (isEmptyStub(rootStub)) {
    rmSync(rootStub);
    droppedStubs++;
  }
} else {
  console.warn('[postbuild-types] src/types.d.ts not found — package.json#types will 404 for consumers.');
}

console.log(`[postbuild-types] restored ${restoredTypes} type-only module(s), dropped ${droppedStubs} empty stub(s).`);
