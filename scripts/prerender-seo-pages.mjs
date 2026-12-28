// Writes the public pages as finished HTML files after `vite build`, so
// Vercel serves them as plain files and spends no server CPU on them.
//
// This replaces what middleware.js used to do on every visit: put each page's
// own title, description, canonical, OG/Twitter tags, JSON-LD and page text
// into index.html (see seo/meta.js and seo/snapshots.js).
//
// Output, all inside dist/:
//   app.html          the untouched index.html, for every app route (/dashboard,
//                     /auth, ...). vercel.json's catch-all points here.
//   index.html        the homepage, with its page text and JSON-LD.
//   _seo/<name>.html  one file per public page. vercel.json rewrites
//                     /pricing to /_seo/pricing.html, /games/sudoku to
//                     /_seo/games-sudoku.html, and so on.
//
// Blog pages need live data from Supabase, so seo/blog-page.js (served by api/og.js) builds those.
//
// Run with: node scripts/prerender-seo-pages.mjs (part of `npm run build`).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

// snapshots.js imports a .jsx data file, which plain Node can't load, so
// bundle it first (same as scripts/check-seo-snapshots.mjs).
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'seo-prerender-'));
const outfile = path.join(tmp, 'seo.mjs');
const entry = path.join(tmp, 'entry.js');
fs.writeFileSync(entry, `export { staticSnapshot } from ${JSON.stringify(path.join(root, 'seo/snapshots.js'))};\nexport { STATIC_META, injectPage } from ${JSON.stringify(path.join(root, 'seo/meta.js'))};\n`);
await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'neutral', outfile, logLevel: 'silent' });
const { staticSnapshot, STATIC_META, injectPage } = await import(pathToFileURL(outfile).href);

// The pages the middleware handled, apart from the blog.
const PAGES = Object.keys(STATIC_META).filter((p) => p !== '/blog');
const fileFor = (p) => `_seo/${p.slice(1).replace(/\//g, '-')}.html`;

// Every page needs its rewrite in vercel.json, ahead of the app catch-all,
// or visitors would get the plain app page. Stop the build if one is missing.
const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const rewrites = vercel.rewrites || [];
const catchAll = rewrites.findIndex((r) => r.destination === '/app.html');
for (const p of PAGES) {
  const i = rewrites.findIndex((r) => r.source === p && r.destination === `/${fileFor(p)}`);
  if (i === -1 || (catchAll !== -1 && i > catchAll)) {
    throw new Error(`vercel.json needs { "source": "${p}", "destination": "/${fileFor(p)}" } before the catch-all`);
  }
}

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html has no empty <div id="root"></div> to fill');
}

fs.writeFileSync(path.join(dist, 'app.html'), template);
fs.mkdirSync(path.join(dist, '_seo'), { recursive: true });

const render = (p) => injectPage(template, {
  meta: STATIC_META[p] || null,
  canonicalPath: p,
  snapshot: staticSnapshot(p),
});

let count = 0;
for (const p of PAGES) {
  fs.writeFileSync(path.join(dist, fileFor(p)), render(p));
  count += 1;
}
// The homepage has no STATIC_META entry: index.html already carries its meta.
fs.writeFileSync(path.join(dist, 'index.html'), render('/'));

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`prerender-seo-pages: wrote homepage, app.html and ${count} pages in dist/_seo`);
