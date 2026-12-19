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

export const config = {
  matcher: [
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
    '/tools',
    '/tools/square-numbers-ending-in-5',
    '/tools/multiply-by-11',
    '/tools/nikhilam-multiplication',
    '/tools/digit-sum-checker',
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
  '/tools': {
    title: 'Free Vedic Maths Tools — Step-by-Step Calculators | VedicMindAI',
    description: 'Free Vedic Maths calculators that show every step: square numbers ending in 5, multiply by 11, Nikhilam multiplication and digit-sum answer checks. No signup.',
  },
  '/tools/square-numbers-ending-in-5': {
    title: 'Square Any Number Ending in 5 — Free Vedic Maths Checker | VedicMindAI',
    description: 'Square 35, 85 or 115 in one step with the Ekadhikena Purvena trick. Type a number ending in 5 and see the working. Free, no signup.',
  },
  '/tools/multiply-by-11': {
    title: 'Multiply Any Number by 11 — Free Vedic Maths Trick Calculator | VedicMindAI',
    description: 'Multiply any number by 11 in your head by adding neighbouring digits. Type a number and see each step, carries included. Free, no signup.',
  },
  '/tools/nikhilam-multiplication': {
    title: 'Multiply Numbers Near 100 or 1000 — Free Nikhilam Calculator | VedicMindAI',
    description: 'Multiply numbers close to 10, 100 or 1000 with the Nikhilam sutra. Enter two numbers like 97 × 96 and see the step-by-step working. Free.',
  },
  '/tools/digit-sum-checker': {
    title: 'Check a Maths Answer with Digit Sums — Free Navasesh Checker | VedicMindAI',
    description: 'Check a multiplication or addition answer in seconds with digit sums (casting out nines). See each step and whether the answer can be right. Free.',
  },
  '/sat-math-tricks': {
    title: 'Vedic Maths for SAT — Master No-Calculator Section | VedicMindAI',
    description: 'Use Vedic Mathematics to ace the SAT no-calculator section. Ancient Indian speed-math techniques for SAT, ACT, GRE, GCSE. Free demo available.',
  },
  '/tools/speed-math-test': {
    title: 'Free Online Speed Maths Test — Vedic Maths + Reasoning + Aptitude | VedicMindAI',
    description: 'Test your mental math speed free online. 3 questions, 5 seconds each. Vedic Maths, Reasoning & Aptitude. No signup required. Instant result.',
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

// Split stored post text into paragraphs (blank-line separated), the same way
// BlogContent.jsx does on the client.
function postParagraphs(content) {
  return String(content || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function looksLikeHeading(p) {
  if (p.includes('\n') || p.length > 80) return false;
  if (/[.,;:]$/.test(p)) return false;
  if (/^(Example|Step|Check|Answer|Practice|Note|Tip)\b/i.test(p)) return false;
  return p.split(/\s+/).length <= 12;
}

// Plain HTML copy of the article for crawlers that don't run JavaScript.
// React's createRoot replaces it as soon as the app starts, and it is styled
// like the real page so the swap is quiet.
function articleHtml(meta, slug) {
  const paras = postParagraphs(meta.content);
  const body = paras
    .map((p) => (looksLikeHeading(p)
      ? `<h2 style="font-size:22px;margin:28px 0 10px;color:#0A1628">${escapeHtml(p)}</h2>`
      : `<p style="margin:0 0 16px">${escapeHtml(p).replace(/\n/g, '<br>')}</p>`))
    .join('');
  return `<main style="max-width:720px;margin:0 auto;padding:96px 16px 60px;font-family:system-ui,-apple-system,sans-serif;line-height:1.7;color:#1F2937;font-size:16px">`
    + `<p style="margin:0 0 12px"><a href="/blog" style="color:#1E40AF">← Back to Blog</a></p>`
    + `<h1 style="font-size:32px;line-height:1.25;margin:0 0 20px;color:#0A1628">${escapeHtml(meta.rawTitle)}</h1>`
    + body
    + `<p style="margin:28px 0 0"><a href="/auth?mode=signup" style="color:#C2410C;font-weight:700">Learn Vedic Maths free with VedicMindAI</a> · <a href="/tools" style="color:#1E40AF">Free tools</a></p>`
    + `</main>`;
}

// FAQPage data when a post is written as questions and answers: a paragraph
// ending in "?" followed by a paragraph that answers it. Needs at least two pairs.
function faqEntities(content) {
  const paras = postParagraphs(content);
  const pairs = [];
  for (let i = 0; i < paras.length - 1; i += 1) {
    const q = paras[i];
    const a = paras[i + 1];
    if (q.endsWith('?') && q.length <= 200 && !q.includes('\n') && !a.endsWith('?')) {
      pairs.push({
        '@type': 'Question',
        name: q.replace(/^(Q\d*[.:)]\s*|\d+[.)]\s*)/i, ''),
        acceptedAnswer: { '@type': 'Answer', text: a.replace(/^A\d*[.:)]\s*/i, '').replace(/\s+/g, ' ') },
      });
      i += 1;
    }
  }
  return pairs.length >= 2 ? pairs : null;
}

async function getBlogPostMeta(slug) {
  // 3-second timeout -- if Supabase is slow, fall through rather than
  // hanging the edge function until Vercel's own timeout kills it.
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/blog_posts?slug=eq.${encodeURIComponent(slug)}&status=eq.published&select=title,content,published_at,created_at`,
      {
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
        signal: controller.signal,
      }
    );
    if (!res.ok) return null;
    const rows = await res.json();
    if (!rows || !rows[0]) return null;
    const row = rows[0];
    return {
      title: `${row.title} — VedicMindAI`,
      description: row.content.replace(/\s+/g, ' ').trim().slice(0, 155),
      rawTitle: row.title,
      content: row.content,
      publishedAt: row.published_at || row.created_at,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

function blogListJsonLd() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Blog', name: 'VedicMindAI Blog', url: `${SITE_URL}/blog`, publisher: { '@type': 'Organization', name: 'VedicMindAI' } },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        ],
      },
    ],
  });
}

// FIX: slug is now passed as an explicit parameter instead of reading
// the outer-scope `path` variable, which was never accessible here and
// caused a ReferenceError (silently caught, middleware fell through).
function blogPostJsonLd(meta, canonicalUrl, slug) {
  const faq = faqEntities(meta.content);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: meta.rawTitle,
        description: meta.description,
        datePublished: meta.publishedAt,
        dateModified: meta.publishedAt,
        inLanguage: 'en',
        author: { '@type': 'Organization', name: 'VedicMindAI', url: SITE_URL },
        publisher: {
          '@type': 'Organization',
          name: 'VedicMindAI',
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/icons/icon-192.png` },
        },
        image: `${SITE_URL}/api/og?slug=${encodeURIComponent(slug)}`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: meta.rawTitle, item: canonicalUrl },
        ],
      },
      ...(faq ? [{ '@type': 'FAQPage', mainEntity: faq }] : []),
    ],
  });
}

export default async function middleware(request) {
  try {
    const url = new URL(request.url);
    const path = url.pathname;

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

    if (!meta) return; // not a route we handle -- pass through untouched

    const originResponse = await fetch(new URL('/index.html', request.url));
    if (!originResponse.ok) return; // fall through, never break the page

    let html = await originResponse.text();
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;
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

    // Structured data (JSON-LD) -- same schema BlogListPage.jsx/
    // BlogPostPage.jsx already inject client-side, now also in the raw
    // HTML for the same non-JS-crawler reason as everything else here.
    // The </script escaping guards against article content that happens
    // to contain that literal substring breaking out of the tag.
    let jsonLd = null;
    if (path === '/blog') {
      jsonLd = blogListJsonLd();
    } else if (blogSlug && meta.rawTitle) {
      // FIX: pass blogSlug explicitly -- the old call passed nothing for
      // the third argument, so blogPostJsonLd read an outer `path` that
      // was out of scope, threw ReferenceError, and the catch returned
      // undefined on every single blog post request.
      jsonLd = blogPostJsonLd(meta, canonicalUrl, blogSlug);
    }
    if (jsonLd) {
      const safeJsonLd = jsonLd.replace(/<\/script/gi, '<\\/script');
      html = html.replace('</head>', () => `<script type="application/ld+json">${safeJsonLd}</script></head>`);
    }

    // The homepage course data in index.html is only for the homepage.
    html = html.replace(/<script type="application\/ld\+json" id="home-course-ld">[\s\S]*?<\/script>/, '');

    // Blog posts: put the article itself in the HTML for crawlers that don't run JavaScript.
    if (blogSlug && meta.content) {
      html = html.replace('<div id="root"></div>', () => `<div id="root">${articleHtml(meta, blogSlug)}</div>`);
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
