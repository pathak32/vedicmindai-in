// The blog list (/blog) and blog posts (/blog/:slug), with each page's own
// title, description, JSON-LD and article text in the HTML, for link
// previews and crawlers that don't run JavaScript.
//
// vercel.json rewrites /blog to /api/og?page=blog and /blog/:slug to
// /api/og?page=blog&slug=:slug, and api/og.js hands those requests here.
// It lives inside the og function because the Hobby plan allows at most 12
// functions per deployment and api/ already has 12.
//
// This used to be done by
// middleware.js on every single visit, which could never be cached and used
// up Vercel's free CPU time. Now Vercel's CDN keeps each answer for an hour
// (and serves the old copy while it fetches a fresh one), so this function
// runs about once an hour per page, whatever the traffic or bot load.
//
// SAFETY: if anything goes wrong (Supabase slow or down, unknown slug, bad
// data) the visitor still gets the normal app page, the same as before, and
// that fallback is not cached for long.
import { readFileSync } from 'fs';
import { join } from 'path';
import { STATIC_META, injectPage } from './meta.js';
import { blogListPage, blogPostSnapshot } from './blog.js';

const SUPABASE_URL = 'https://xlyfyqjmzwyyoqurvuzx.supabase.co';
// Public anon key -- same one already shipped in the client bundle.
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhseWZ5cWptend5eW9xdXJ2dXp4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA3MjgxOTQsImV4cCI6MjA5NjMwNDE5NH0.4CXU3ksfCGfIA77-sFXebWi-hjDVjCsT-UdrMXYFLEM';

// Browsers always check back; Vercel's CDN keeps the page.
const CACHE_OK = 'max-age=3600, stale-while-revalidate=86400';
const CACHE_NOT_FOUND = 'max-age=300';

let templateCache = null;

// The plain app page (dist/app.html, written at build time). Read from the
// function's own files when Vercel included them, otherwise fetched from the
// site itself, as the middleware did.
async function getTemplate(req) {
  if (templateCache) return templateCache;
  try {
    templateCache = readFileSync(join(process.cwd(), 'dist', 'app.html'), 'utf8');
    return templateCache;
  } catch (_) { /* not bundled, fetch it instead */ }
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const res = await fetch(`https://${host}/app.html`);
  if (!res.ok) throw new Error(`app.html ${res.status}`);
  templateCache = await res.text();
  return templateCache;
}

async function supabase(query, ms) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${query}`, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`supabase ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

function send(res, html, cdnCache) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (cdnCache) {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('Vercel-CDN-Cache-Control', cdnCache);
  } else {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  }
  res.statusCode = 200;
  res.end(html);
}

export async function blogPageHandler(req, res) {
  let template;
  try {
    template = await getTemplate(req);
  } catch (e) {
    res.statusCode = 503;
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Retry-After', '5');
    res.end('Please refresh the page.');
    return;
  }

  const url = new URL(req.url, 'https://www.vedicmindai.in');
  const slug = url.searchParams.get('slug');

  try {
    if (!slug) {
      // /blog: latest published titles, so crawlers can find the articles.
      // A failed fetch just means an empty list, as before.
      let posts = [];
      try {
        const rows = await supabase('blog_posts?status=eq.published&select=slug,title,published_at&order=published_at.desc.nullslast&limit=60', 2500);
        posts = Array.isArray(rows) ? rows : [];
      } catch (_) { posts = []; }
      const html = injectPage(template, { meta: STATIC_META['/blog'], canonicalPath: '/blog', snapshot: blogListPage(posts) });
      send(res, html, posts.length ? CACHE_OK : null);
      return;
    }

    const rows = await supabase(`blog_posts?slug=eq.${encodeURIComponent(slug)}&status=eq.published&select=title,content,category,published_at,created_at`, 3000);
    const row = Array.isArray(rows) ? rows[0] : null;
    // Unknown or unpublished slug: the app's own "not found" handling takes over.
    if (!row) { send(res, template, CACHE_NOT_FOUND); return; }

    const meta = {
      title: `${row.title} — VedicMindAI`,
      description: row.content.replace(/[#*]/g, '').replace(/\s+/g, ' ').trim().slice(0, 155),
    };
    let snapshot = null;
    try { snapshot = blogPostSnapshot(row, slug); } catch (_) { snapshot = null; }
    // The Sainik School 2027 series is a copy of the vedicneev.com original.
    const canonicalUrl = row.category === 'Sainik School 2027' ? `https://www.vedicneev.com/blog/${slug}` : undefined;
    send(res, injectPage(template, { meta, canonicalPath: `/blog/${slug}`, canonicalUrl, snapshot }), CACHE_OK);
  } catch (e) {
    // Never let this break a page: plain app page, not cached.
    send(res, template, null);
  }
}
