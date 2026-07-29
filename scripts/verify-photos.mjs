#!/usr/bin/env node
/**
 * Check that every photo the manifest promises actually exists on disk.
 *
 * <PlaceImage> falls back to the illustration when a photo file is missing, so
 * a half-installed manifest produces a page that looks finished and quietly
 * shows none of the photography. That silence is the problem: the failure is
 * invisible exactly when you most want to know about it. This makes it loud.
 *
 * Non-fatal on purpose — illustrations are a legitimate shipping state, so a
 * missing photo should not block a build. It just must not go unnoticed.
 */

import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST = join(ROOT, 'src', 'data', 'photos.generated.json');

const { photos } = JSON.parse(await readFile(MANIFEST, 'utf8'));
const entries = Object.entries(photos ?? {});

if (entries.length === 0) {
  console.log('photos: manifest is empty — every place uses its illustration.');
  process.exit(0);
}

const missing = entries.filter(([, p]) => !existsSync(join(ROOT, 'public', p.file)));
const present = entries.length - missing.length;

if (missing.length === 0) {
  console.log(`photos: all ${entries.length} file(s) present.`);
  process.exit(0);
}

const bar = '─'.repeat(68);
console.warn(`\n${bar}`);
console.warn(`photos: ${missing.length} of ${entries.length} file(s) MISSING — those places will`);
console.warn('show the illustration instead of the photo you configured.\n');
for (const [id, p] of missing) {
  console.warn(`  ✗ public/${p.file}`);
  console.warn(`      ${id} — ${p.author}, ${p.license}`);
  console.warn(`      ${p.sourceUrl}`);
}
console.warn('\nFix it either way:');
console.warn('  • npm run fetch-photos        (needs commons.wikimedia.org reachable)');
console.warn('  • or save the files yourself under the exact names listed above');
if (present) console.warn(`\n${present} file(s) are present and will render normally.`);
console.warn(`${bar}\n`);
