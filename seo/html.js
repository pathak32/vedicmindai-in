// Shared HTML and JSON-LD helpers for the crawler copies of the site's pages.
// No app data is imported here, so the blog pages (seo/blog-page.js, run by api/og.js) can
// load this file in plain Node without bundling the React app's data files.

export const SITE_URL = 'https://www.vedicmindai.in';
export const ORG_ID = `${SITE_URL}/#org`;

export function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Shared look ────────────────────────────────────────────────────────────
export const C = { navy: '#0A1628', blue: '#1E40AF', saffron: '#C2410C', text: '#1F2937', muted: '#4B5563' };
export const wrap = (inner) =>
  `<main data-prerender="true" style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:${C.text};line-height:1.65;font-size:16px;background:#F8FAFF">${inner}</main>`;
export const section = (inner) => `<section style="max-width:880px;margin:0 auto;padding:28px 18px">${inner}</section>`;
export const h1 = (s, light) => `<h1 style="font-size:clamp(28px,5vw,44px);line-height:1.2;margin:0 0 14px;color:${light ? '#fff' : C.navy}">${s}</h1>`;
export const h2 = (s) => `<h2 style="font-size:24px;line-height:1.3;margin:8px 0 12px;color:${C.navy}">${s}</h2>`;
export const h3 = (s) => `<h3 style="font-size:18px;margin:16px 0 6px;color:${C.navy}">${s}</h3>`;
export const p = (s, extra = '') => `<p style="margin:0 0 12px;${extra}">${s}</p>`;
export const a = (href, label) => `<a href="${href}" style="color:${C.blue}">${label}</a>`;
export const ul = (items) => `<ul style="margin:0 0 12px;padding-left:22px">${items.map((i) => `<li style="margin:0 0 6px">${i}</li>`).join('')}</ul>`;

export function hero(title, subtitle, links = []) {
  return `<header style="background:${C.navy};color:#fff;padding:96px 18px 48px;text-align:center">`
    + `<div style="max-width:820px;margin:0 auto">`
    + h1(title, true)
    + (subtitle ? `<p style="margin:0 0 18px;font-size:18px;color:rgba(255,255,255,0.8)">${subtitle}</p>` : '')
    + (links.length
      ? `<p style="margin:0">${links.map(([href, label]) => `<a href="${href}" style="color:#FDBA74;font-weight:700;margin:0 10px">${label}</a>`).join('')}</p>`
      : '')
    + `</div></header>`;
}

export const NAV_LINKS = [
  ['/', 'Home'], ['/curriculum', 'Curriculum'], ['/pricing', 'Pricing'], ['/demo', 'Free demo'], ['/free-paper', 'Free paper for parents'],
  ['/games', 'Free brain games'], ['/screenless', 'Screenless learning'], ['/for-schools', 'For schools'],
  ['/blog', 'Blog'], ['/reviews', 'Reviews'], ['/about', 'About'],
];
export function footer() {
  return `<footer style="max-width:880px;margin:0 auto;padding:24px 18px 48px;color:${C.muted};font-size:14px">`
    + `<p style="margin:0 0 8px">${NAV_LINKS.map(([href, label]) => a(href, label)).join(' · ')}</p>`
    + `<p style="margin:0">VedicMindAI, Lucknow, Uttar Pradesh, India · ${a('mailto:support@vedicmindai.in', 'support@vedicmindai.in')} · `
    + `${a('https://play.google.com/store/apps/details?id=in.vedicmindai.app', 'Android app on Google Play')}</p>`
    + `</footer>`;
}

// ── JSON-LD builders ───────────────────────────────────────────────────────
export function breadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}`,
    })),
  };
}

export function faqPageLd(faq) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function graph(nodes) {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}

// JSON-LD comes back as a list of { id, data } blocks, one <script> each.
// The ids match the ones the app's own components use (FAQSection.jsx,
// BlogPostPage.jsx, BlogListPage.jsx), so when React starts it updates
// these tags in place instead of adding a second copy.
export const block = (id, nodes) => ({ id, data: graph(nodes) });
