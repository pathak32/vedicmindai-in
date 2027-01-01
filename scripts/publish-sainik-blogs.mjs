// Daily autopilot for the Sainik School 2027 blog series on vedicmindai.in:
// from 7 AM India time, publish the next 5 posts from scripts/sainik-blog-queue.json
// (English in title/content, Hindi in title_hi/content_hi, which the blog's
// language switch shows). Same queue, same order and same pre-publish check
// as vedicneev.com, where the originals live (the pages here point their
// canonical URL there).
//
// Run hourly by .github/workflows/publish-sainik-blogs.yml. Safe to repeat:
// it counts what went out today and only tops up to 5. A post that fails the
// check is held and listed; a slug that already has a row in any state is
// left alone, so a post a person unpublished is never put back.
//
// DRY_RUN=yes prints what it would publish and writes nothing.
import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { prePublishCheck } from './sainik-blog-check.mjs';

const CATEGORY = 'Sainik School 2027';
const PER_DAY = 5;
const FROM_IST_HOUR = 7;
const IST_MS = 330 * 60 * 1000;
const DRY_RUN = process.env.DRY_RUN === 'yes';

const queue = JSON.parse(readFileSync(new URL('./sainik-blog-queue.json', import.meta.url), 'utf8')).sort((a, b) => a.order - b.order);

const now = new Date();
const ist = new Date(now.getTime() + IST_MS);
const startOfDay = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()) - IST_MS);

const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

const { data: existing, error: readError } = await sb.from('blog_posts').select('slug,status').in('slug', queue.map((q) => q.slug));
if (readError) throw readError;
const status = new Map((existing || []).map((r) => [r.slug, r.status]));

const { count: today, error: countError } = await sb.from('blog_posts')
  .select('id', { count: 'exact', head: true })
  .eq('category', CATEGORY).eq('status', 'published').gte('published_at', startOfDay.toISOString());
if (countError) throw countError;

const waiting = queue.filter((q) => !status.has(q.slug));
const heldByPerson = queue.filter((q) => status.has(q.slug) && status.get(q.slug) !== 'published').map((q) => q.order);
console.log(`Published today: ${today}. Waiting in queue: ${waiting.length}. Held by a person: ${heldByPerson.join(', ') || 'none'}.`);

if (!waiting.length) { console.log('Queue finished.'); process.exit(0); }
if (ist.getUTCHours() < FROM_IST_HOUR) { console.log('Before 7 AM India time, nothing to do.'); process.exit(0); }

let room = PER_DAY - (today || 0);
let hasTitleHi = true;
const held = [];
for (const item of waiting) {
  if (room <= 0) break;
  const en = prePublishCheck({ ...item.en, slug: item.slug }, 'en');
  const hi = prePublishCheck({ ...item.hi, slug: `${item.slug}-hi` }, 'hi');
  if (!en.ok || !hi.ok) {
    held.push(`${item.order} ${item.slug}: ${[...en.problems, ...hi.problems.map((p) => `Hindi: ${p}`)].join('; ')}`);
    continue;
  }
  const row = {
    title: item.en.title,
    slug: item.slug,
    category: CATEGORY,
    subcategory: item.en.content.includes('aissee-class-6') ? (item.en.content.includes('aissee-class-9') ? 'Class 6 and 9' : 'Class 6') : 'Class 9',
    target_keyword: 'AISSEE 2027',
    content: item.en.content,
    status: 'published',
    published_at: now.toISOString(),
    ...(hasTitleHi ? { title_hi: item.hi.title, content_hi: item.hi.content } : {}),
  };
  if (DRY_RUN) { console.log(`[dry run] would publish ${item.order} ${item.slug}`); room -= 1; continue; }
  let { error } = await sb.from('blog_posts').insert(row);
  // If the Hindi columns were never added (supabase-migrations/003), publish
  // English only rather than nothing.
  if (error && /title_hi|content_hi/.test(error.message || '')) {
    hasTitleHi = false;
    console.warn('Hindi columns missing on blog_posts, publishing English only.');
    delete row.title_hi; delete row.content_hi;
    ({ error } = await sb.from('blog_posts').insert(row));
  }
  if (error) throw error;
  console.log(`Published ${item.order} ${item.slug}`);
  room -= 1;
}
if (held.length) {
  console.log(`Held (failed the pre-publish check):\n${held.join('\n')}`);
}
