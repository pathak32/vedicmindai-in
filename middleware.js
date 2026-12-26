// Vercel Edge Middleware — server-side meta tag injection
//
// WHY THIS EXISTS: this is a React SPA. The raw HTML Vercel serves for
// EVERY route is identical (index.html, homepage meta tags baked in) --
// the correct per-page title/description/canonical only ever get set
// client-side, after React mounts and runs. That's invisible to anything
// that doesn't execute JavaScript: Facebook's/WhatsApp's/Twitter's link-
// preview crawlers, and (for the raw-HTML layer specifically, though
// Googlebot itself does render JS) SEO audit tools. Confirmed via curl
// with a Facebook user-agent on 30-Jul-2026 -- sharing a blog post link
// showed the homepage's title and description, not the article's.
//
// This intercepts requests to a known, fixed list of routes and rewrites
// index.html's <title>/<meta description>/<link canonical>/OG/Twitter
// tags before the response leaves the server. It does NOT server-render
// the actual page content (that's the much bigger SSR question, still
// intentionally deferred) -- only the <head> metadata.
//
// SAFETY: every failure path falls through to the completely unmodified
// origin response. A Supabase fetch failing, a slug not found, a
// malformed regex match, anything -- worst case is "meta tags stay as
// they were," never a broken or unavailable page.
//
// BUG FIXED (Aug 2026): blogPostJsonLd() was referencing `path` from
// the outer middleware() scope — but as a top-level function it can't
// close over that variable. In Edge strict mode this threw a
// ReferenceError on every blog post request, which the try/catch caught
// silently and returned undefined, causing Vercel to fall through to the
// raw index.html. That response got CDN-cached with x-vercel-cache:HIT,
// so ALL blog posts were being served with homepage meta. Fixed by
// passing the slug directly into blogPostJsonLd() instead.
// Also added: no-store cache headers on all middleware responses (belt-
// and-suspenders), and a 3-second AbortController timeout on the
// Supabase fetch so a slow DB response never hangs the edge function.
//
// ADDED (Dec 2026): page text in the HTML. AI search tools (ChatGPT
// search, Perplexity, Claude) and many bots read only the raw HTML, which
// had an empty <div id="root">. For the homepage, the main public pages and
// every blog post, the real page text is now put inside #root (built in
// seo/snapshots.js), with matching JSON-LD. React replaces it on start-up.

import { staticSnapshot, blogListSnapshot, blogPostSnapshot } from './seo/snapshots.js';

export const config = {
  matcher: [
    '/',
    '/blog',
    '/blog/:slug',
    '/pricing',
    '/curriculum',
    '/reviews',
    '/collaborate',
    '/screenless',
    '/terms',
    '/privacy',
    '/demo',
    '/about',
    '/for-schools',
    '/tools/vedic-square-calculator',
    '/tools/speed-math-test',
    '/games',
    '/games/:game',
    '/sat-math-tricks',
    '/vedic-science',
    '/life-skills',
  ],
};

const SITE_URL = 'https://www.vedicmindai.in';
const SUPABASE_URL = 'https://xlyfyqjmzwyyoqurvuzx.supabase.co';
// Public anon key -- same one already shipped in the client bundle
// (src/lib/supabaseClient.js), safe to embed here for the same reason.
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhseWZ5cWptend5eW9xdXJ2dXp4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA3MjgxOTQsImV4cCI6MjA5NjMwNDE5NH0.4CXU3ksfCGfIA77-sFXebWi-hjDVjCsT-UdrMXYFLEM';

const STATIC_META = {
  '/pricing': {
    title: 'Vedic Maths App Pricing — Free Plan + ₹499/mo | VedicMindAI',
    description: 'VedicMindAI plans start at ₹499/month. Free tier available forever. Vedic Maths, Reasoning & Aptitude for Class 1–12 students and JEE/SSC/CAT aspirants.',
  },
  '/curriculum': {
    title: 'Vedic Maths Curriculum — 50 Lessons for Class 1–12 & JEE/SSC | VedicMindAI',
    description: '50 structured Vedic Maths lessons across 4 levels, plus Reasoning & Aptitude tracks. Mapped to Class 1–12 syllabus, JEE, SSC, CAT, and UPSC preparation.',
  },
  '/reviews': {
    title: 'Reviews — VedicMindAI | What Students and Parents Say',
    description: 'Read reviews of VedicMindAI from students and parents, see the Google Play rating, or try the free Vedic Maths demo with no signup.',
  },
  '/collaborate': {
    title: 'School & Educator Partnerships — VedicMindAI | Vedic Maths for Schools',
    description: 'Partner with VedicMindAI for school programmes, educator collaborations, and institutional Vedic Mathematics training across India.',
  },
  '/screenless': {
    title: 'Screenless Vedic Maths Learning — Practice Without a Screen | VedicMindAI',
    description: 'Printable Vedic Maths worksheets and offline practice bundles for students who need screen-free learning. Ideal for parents and teachers.',
  },
  '/terms': {
    title: 'Terms & Conditions — VedicMindAI',
    description: "VedicMindAI's terms and conditions of use.",
  },
  '/privacy': {
    title: 'Privacy Policy — VedicMindAI',
    description: "VedicMindAI's privacy policy — how we collect, use, and protect your data.",
  },
  '/demo': {
    title: 'Free Vedic Maths Demo — No Signup | VedicMindAI',
    description: 'Take VedicMindAI\'s free interactive demo. Pick 5, 10 or 15 questions across Vedic Maths, Reasoning and Aptitude. No signup needed. See how fast you can calculate.',
  },
  '/blog': {
    title: 'Vedic Maths Blog — Shortcuts, Tricks & Study Tips | VedicMindAI',
    description: '200+ articles on Vedic Mathematics tricks, Reasoning shortcuts, and Aptitude tips for Class 6–12 students and JEE/SSC/CAT/UPSC aspirants.',
  },
  '/tools/vedic-square-calculator': {
    title: 'Free Vedic Square Calculator — Square Any Number in Seconds | VedicMindAI',
    description: 'Square any number instantly using Vedic Maths. See the exact sutra (Nikhilam, Ekadhikena, Duplex) with step-by-step working. Free tool — no signup.',
  },
  '/sat-math-tricks': {
    title: 'Vedic Maths for SAT — Master No-Calculator Section | VedicMindAI',
    description: 'Use Vedic Mathematics to ace the SAT no-calculator section. Ancient Indian speed-math techniques for SAT, ACT, GRE, GCSE. Free demo available.',
  },
  '/tools/speed-math-test': {
    title: 'Free Online Speed Maths Test — Vedic Maths + Reasoning + Aptitude | VedicMindAI',
    description: 'Test your mental math speed free online. 3 questions, 5 seconds each. Vedic Maths, Reasoning & Aptitude. No signup required. Instant result.',
  },
  '/games': {
    title: 'Free Brain Games: Vedic Maths Puzzles, Sudoku and More | VedicMindAI',
    description: 'Play free brain games with no sign-up: the Daily Vedic Puzzle, a 60-second Speed Round, Make the Target, Sudoku, Memory Match and a Brain Skills Check.',
  },
  '/games/daily-puzzle': {
    title: 'Daily Vedic Puzzle: a new maths puzzle every day | VedicMindAI',
    description: 'Find the calculation behind the answer in 6 tries, with a Vedic sutra as your hint. A new puzzle every day, plus a Junior board for kids. Free, no sign-up.',
  },
  '/games/brain-skills-check': {
    title: 'Free Brain Skills Check: get your Brain Skills Score | VedicMindAI',
    description: '15 quick questions across 5 skills: calculation speed, number patterns, logic, memory and focus. See your top skill and the one to grow. Free, no sign-up.',
  },
  '/games/speed-round': {
    title: '60-second Speed Maths Round with Vedic shortcuts | VedicMindAI',
    description: 'How many mental maths questions can you answer in one minute? Free speed round with Vedic Maths shortcuts. No sign-up.',
  },
  '/games/make-the-target': {
    title: 'Make the Target: a free number puzzle game | VedicMindAI',
    description: 'Use four numbers and + − × ÷ to hit the target. A free maths puzzle for kids and adults, with three levels. No sign-up.',
  },
  '/games/sudoku': {
    title: 'Free Sudoku online: 4×4, 6×6 and 9×9 | VedicMindAI',
    description: 'Play free Sudoku in three sizes and three levels. Every puzzle has exactly one answer. Great for kids and adults. No sign-up.',
  },
  '/games/memory-match': {
    title: 'Memory Match maths game for kids | VedicMindAI',
    description: 'Flip the cards and match each sum to its answer. A free memory and maths game for young learners. No sign-up.',
  },
  '/for-schools': {
    title: 'VedicMindAI for Schools — Vedic Maths Lab for CBSE, ICSE & Olympiad',
    description: '30-day free pilot for schools. AI-powered Vedic Mathematics, Reasoning & Aptitude for Class 1–12. CBSE, ICSE, IB, Olympiad aligned. Request a demo today.',
  },
  '/about': {
    title: 'About VedicMindAI — Built by Hitesh Pathak | Founder Story',
    description: 'Meet Hitesh Pathak, the telecom engineer who built VedicMindAI from scratch. Watch the founder video and learn why he created India\'s first AI-powered Vedic Mathematics platform.',
  },
  '/vedic-science': {
    title: 'Vedic Science — Ancient Physics, Chemistry \u0026 Biology | VedicMindAI',
    description: 'Explore how ancient Vedic knowledge maps to modern science. Vedic Physics, Chemistry, and Biology explained through AI-powered lessons.',
  },
  '/life-skills': {
    title: 'Life Skills — VedicMindAI',
    description: 'Practical life skills tracks from VedicMindAI, alongside Vedic Mathematics, Reasoning, and Aptitude.',
  },
};

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function supabaseHeaders(signal) {
  return {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
    signal,
  };
}

async function getBlogPostMeta(slug) {
  // 3-second timeout -- if Supabase is slow, fall through rather than
  // hanging the edge function until Vercel's own timeout kills it.
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/blog_posts?slug=eq.${encodeURIComponent(slug)}&status=eq.published&select=title,content,published_at,created_at`,
      supabaseHeaders(controller.signal)
    );
    if (!res.ok) return null;
    const rows = await res.json();
    if (!rows || !rows[0]) return null;
    const row = rows[0];
    return {
      title: `${row.title} — VedicMindAI`,
      description: row.content.replace(/[#*]/g, '').replace(/\s+/g, ' ').trim().slice(0, 155),
      rawTitle: row.title,
      post: row,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

// Latest published post titles for the /blog page's HTML, so crawlers can
// find the articles. Any failure just means an empty list.
async function getLatestPosts() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/blog_posts?status=eq.published&select=slug,title,published_at&order=published_at.desc.nullslast&limit=60`,
      supabaseHeaders(controller.signal)
    );
    if (!res.ok) return [];
    const rows = await res.json();
    return Array.isArray(rows) ? rows : [];
  } catch (e) {
    return [];
  } finally {
    clearTimeout(timeoutId);
  }
}

export default async function middleware(request) {
  try {
    const url = new URL(request.url);
    const path = url.pathname;

    // The bare domain is redirected to www by vercel.json (except for the
    // Android app). Leave those requests alone so that keeps working.
    if (url.hostname === 'vedicmindai.in') return;

    let meta = null;
    let canonicalPath = path;
    let blogSlug = null;

    if (path.startsWith('/blog/') && path.length > 6) {
      blogSlug = path.slice('/blog/'.length);
      meta = await getBlogPostMeta(blogSlug);
      // Unknown/unpublished slug -- let the app's own client-side
      // "not found" handling take over, don't inject anything.
      if (!meta) return;
    } else if (STATIC_META[path]) {
      meta = STATIC_META[path];
    }

    // Page text + JSON-LD for the HTML (see seo/snapshots.js). The homepage
    // has no STATIC_META entry: index.html already carries its own meta tags.
    let snapshot = null;
    try {
      if (blogSlug && meta) snapshot = blogPostSnapshot(meta.post, blogSlug);
      else if (path === '/blog') snapshot = blogListSnapshot(await getLatestPosts());
      else snapshot = staticSnapshot(path);
    } catch (e) {
      snapshot = null; // never let a snapshot problem break the page
    }

    if (!meta && !snapshot) return; // not a route we handle -- pass through untouched

    const originResponse = await fetch(new URL('/index.html', request.url));
    if (!originResponse.ok) return; // fall through, never break the page

    let html = await originResponse.text();
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;

    if (meta) {
      const safeTitle = escapeHtml(meta.title);
      const safeDesc = escapeHtml(meta.description);

      html = html
        .replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`)
        .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${safeDesc}" />`)
        .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${safeTitle}" />`)
        .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${safeDesc}" />`)
        .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
        .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${SITE_URL}/icons/icon-512.png" />`)
        .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
        .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${safeDesc}" />`)
        .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${SITE_URL}/icons/icon-512.png" />`)
        .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonicalUrl}" />`);
    }

    // Structured data (JSON-LD) and the page text, for crawlers that don't
    // run JavaScript. Every "<" in the JSON is written as \u003c, so article
    // text containing "</script" can never break out of the tag.
    if (snapshot && Array.isArray(snapshot.jsonLd) && snapshot.jsonLd.length) {
      const tags = snapshot.jsonLd
        .map(({ id, data }) => `<script type="application/ld+json" id="${escapeHtml(id)}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
        .join('');
      html = html.replace('</head>', () => `${tags}</head>`);
    }
    if (snapshot && snapshot.html) {
      html = html.replace('<div id="root"></div>', () => `<div id="root">${snapshot.html}</div>`);
    }

    // no-store: prevent Vercel CDN from caching this middleware-modified
    // response. Each blog post has unique meta fetched live from Supabase;
    // caching would serve one post's meta for a different post's URL.
    // Belt-and-suspenders alongside the vercel.json /blog/* header rule.
    return new Response(html, {
      status: 200,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store, no-cache, must-revalidate',
        'x-middleware-injected': 'true',
      },
    });
  } catch (e) {
    // Anything at all going wrong -- fall through to the normal,
    // unmodified response. Never let this middleware break a page.
    return;
  }
}
