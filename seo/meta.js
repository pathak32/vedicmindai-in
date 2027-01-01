// Page titles, descriptions and the <head> rewrite for the public pages.
//
// Moved out of middleware.js (Dec 2026). The middleware ran on every visit
// and every bot hit to these pages and could never be cached, which used up
// Vercel's free CPU time. Now:
//   - the fixed pages are written as plain HTML files at build time
//     (scripts/prerender-seo-pages.mjs), so serving them costs no CPU;
//   - blog pages are built by seo/blog-page.js (served by api/og.js), whose answer Vercel's CDN keeps
//     for an hour, so the function runs about once an hour per page.
// The HTML that comes out is the same as the middleware made.

import { escapeHtml } from './html.js';

export const SITE_URL = 'https://www.vedicmindai.in';

export const STATIC_META = {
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

// Put the page's own title, description, canonical, OG/Twitter tags,
// JSON-LD and page text into index.html. `meta` and `snapshot` may each be
// null. Same replacements the middleware made.
export function injectPage(template, { meta, canonicalPath, canonicalUrl: canonicalOverride, snapshot }) {
  let html = template;
  // canonicalUrl overrides the usual same-site URL, for copies of posts whose
  // original lives on another site (the Sainik series on vedicneev.com).
  const canonicalUrl = canonicalOverride || `${SITE_URL}${canonicalPath}`;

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

  // Every "<" in the JSON is written as \u003c, so article text containing
  // "</script" can never break out of the tag.
  if (snapshot && Array.isArray(snapshot.jsonLd) && snapshot.jsonLd.length) {
    const tags = snapshot.jsonLd
      .map(({ id, data }) => `<script type="application/ld+json" id="${escapeHtml(id)}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
      .join('');
    html = html.replace('</head>', () => `${tags}</head>`);
  }
  if (snapshot && snapshot.html) {
    html = html.replace('<div id="root"></div>', () => `<div id="root">${snapshot.html}</div>`);
  }
  return html;
}
