// Checks that the crawler copies in seo/snapshots.js still match the app.
// Run with: npm run check:seo
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

// snapshots.js imports a .jsx data file, which plain Node can't load, so bundle
// it first the same way Vercel bundles middleware.js.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'seo-check-'));
const outfile = path.join(tmp, 'snapshots.mjs');
await build({ entryPoints: [new URL('../seo/snapshots.js', import.meta.url).pathname], bundle: true, format: 'esm', platform: 'neutral', outfile, logLevel: 'silent' });
const { PRICING_SNAPSHOT, TOTAL_LESSONS, staticSnapshot, blogListSnapshot, blogPostSnapshot } = await import(pathToFileURL(outfile).href);

const problems = [];
const pricing = fs.readFileSync(new URL('../src/pages/PricingPage.jsx', import.meta.url), 'utf8');
for (const plan of PRICING_SNAPSHOT) {
  for (const amount of `${plan.price} ${plan.usd || ''}`.match(/[₹$][\d,]+/g) || []) {
    if (!pricing.includes(`'${amount}'`)) problems.push(`Pricing: ${plan.name} shows ${amount}, which PricingPage.jsx no longer has`);
  }
}

const llms = fs.readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
for (const m of llms.matchAll(/(\d+)(?:-| structured | Vedic Maths )lessons?/g)) {
  if (Number(m[1]) !== TOTAL_LESSONS) problems.push(`llms.txt says ${m[1]} lessons, the curriculum has ${TOTAL_LESSONS}`);
}

const pages = ['/', '/curriculum', '/pricing', '/games', '/games/daily-puzzle', '/games/brain-skills-check', '/screenless', '/reviews', '/for-schools'];
const snaps = pages.map((p) => [p, staticSnapshot(p)]);
snaps.push(['/blog', blogListSnapshot([{ slug: 'a', title: 'A' }])]);
snaps.push(['/blog/a', blogPostSnapshot({ title: 'A', content: 'Hello\n\nWorld', published_at: '2026-01-01' }, 'a')]);
for (const [p, snap] of snaps) {
  if (!snap || !snap.html || snap.html.length < 200) problems.push(`${p}: no page text`);
  for (const b of snap?.jsonLd || []) {
    try { JSON.parse(JSON.stringify(b.data)); } catch { problems.push(`${p}: JSON-LD ${b.id} is not valid`); }
  }
}

if (problems.length) {
  console.log(problems.map((x) => `✗ ${x}`).join('\n'));
  process.exit(1);
}
console.log(`✓ SEO snapshots OK (${snaps.length} pages, ${TOTAL_LESSONS} lessons, prices match PricingPage.jsx)`);
