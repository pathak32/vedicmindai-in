// Crawler copies of the blog list and blog posts. Kept apart from
// snapshots.js so seo/blog-page.js (served by api/og.js) can load it in plain Node: it needs no
// app data (snapshots.js imports a .jsx file, which Node can't load).

import {
  SITE_URL, ORG_ID, escapeHtml, C, wrap, section, h1, h2, h3, p, a, ul, hero, NAV_LINKS, footer, breadcrumb, faqPageLd, graph, block,
} from './html.js';
import { vedicNeevCrossLinkFor } from '../src/lib/vedicNeevCrossLink.js';

export function blogListPage(posts) {
  const list = (posts || []).filter((x) => x && x.slug && x.title);
  const html = wrap(
    hero('VedicMindAI Blog', 'Vedic Maths tricks, Reasoning shortcuts and Aptitude tips for school students and exam aspirants.')
    + section(list.length
      ? h2('Latest articles') + ul(list.map((x) => a(`/blog/${encodeURIComponent(x.slug)}`, escapeHtml(x.title))))
      : p(`${a('/', 'Visit VedicMindAI')} to learn Vedic Maths free.`))
    + footer(),
  );
  const jsonLd = [block('blog-list-jsonld', [
    {
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      name: 'VedicMindAI Blog',
      url: `${SITE_URL}/blog`,
      publisher: { '@id': ORG_ID },
      ...(list.length ? {
        blogPost: list.slice(0, 20).map((x) => ({
          '@type': 'BlogPosting',
          headline: x.title,
          url: `${SITE_URL}/blog/${encodeURIComponent(x.slug)}`,
          ...(x.published_at ? { datePublished: x.published_at } : {}),
        })),
      } : {}),
    },
    breadcrumb([['Home', '/'], ['Blog', '/blog']]),
  ])];
  return { html, jsonLd };
}

// ── Blog posts ───────────────────────────────────────────────────────────
// Split stored post text into paragraphs (blank-line separated), the same way
// BlogContent.jsx does on the client.
function postParagraphs(content) {
  return String(content || '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
}

function looksLikeHeading(x) {
  if (x.includes('\n') || x.length > 80) return false;
  if (/[.,;:]$/.test(x)) return false;
  if (/^(Example|Step|Check|Answer|Practice|Note|Tip)\b/i.test(x)) return false;
  return x.split(/\s+/).length <= 12;
}

function stripMarkdown(x) {
  return x.replace(/^#{1,6}\s+/, '').replace(/\*\*(.+?)\*\*/g, '$1');
}

// FAQPage data when a post is written as questions and answers: a paragraph
// ending in "?" followed by a paragraph that answers it. Needs two pairs or more.
function postFaq(content) {
  const paras = postParagraphs(content).map(stripMarkdown);
  const pairs = [];
  for (let i = 0; i < paras.length - 1; i += 1) {
    const q = paras[i];
    const ans = paras[i + 1];
    if (q.endsWith('?') && q.length <= 200 && !q.includes('\n') && !ans.endsWith('?')) {
      pairs.push({ q: q.replace(/^(Q\d*[.:)]\s*|\d+[.)]\s*)/i, ''), a: ans.replace(/^A\d*[.:)]\s*/i, '').replace(/\s+/g, ' ') });
      i += 1;
    }
  }
  return pairs.length >= 2 ? pairs : null;
}

// "More on this" link to the matching exam page on vedicneev.com (see
// src/lib/vedicNeevCrossLink.js); empty for posts that get none.
function moreOnThis(post) {
  const link = vedicNeevCrossLinkFor(post, 'en');
  return link ? `<p style="margin:14px 0 0">More on this: ${a(escapeHtml(link.href), escapeHtml(link.label))}</p>` : '';
}

export function blogPostSnapshot(post, slug) {
  const canonicalUrl = `${SITE_URL}/blog/${slug}`;
  const paras = postParagraphs(post.content);
  const body = paras.map((raw) => {
    const isMdHeading = /^#{1,6}\s+/.test(raw);
    const x = stripMarkdown(raw);
    return (isMdHeading || looksLikeHeading(x))
      ? `<h2 style="font-size:22px;margin:26px 0 10px;color:${C.navy}">${escapeHtml(x)}</h2>`
      : `<p style="margin:0 0 14px">${escapeHtml(x).replace(/\n/g, '<br>')}</p>`;
  }).join('');
  const date = post.published_at || post.created_at;
  const html = wrap(
    `<article style="max-width:720px;margin:0 auto;padding:96px 18px 40px">`
    + `<p style="margin:0 0 12px">${a('/blog', '← Back to Blog')}</p>`
    + h1(escapeHtml(post.title))
    + (date ? `<p style="margin:0 0 20px;color:${C.muted};font-size:14px">VedicMindAI · <time datetime="${escapeHtml(date)}">${escapeHtml(String(date).slice(0, 10))}</time></p>` : '')
    + body
    + `<p style="margin:28px 0 0">${a('/auth?mode=signup', 'Learn Vedic Maths free with VedicMindAI')} · ${a('/games', 'Free brain games')}</p>`
    + moreOnThis(post)
    + `</article>`
    + footer(),
  );
  const description = String(post.content || '').replace(/[#*]/g, '').replace(/\s+/g, ' ').trim().slice(0, 155);
  const faq = postFaq(post.content);
  const jsonLd = [block('blog-post-jsonld', [
    {
      '@type': 'BlogPosting',
      headline: post.title,
      description,
      ...(date ? { datePublished: date, dateModified: post.updated_at || date } : {}),
      inLanguage: 'en',
      author: { '@type': 'Organization', name: 'VedicMindAI', url: SITE_URL },
      publisher: { '@id': ORG_ID },
      image: `${SITE_URL}/api/og?slug=${encodeURIComponent(slug)}`,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
      isPartOf: { '@id': `${SITE_URL}/blog#blog` },
    },
    breadcrumb([['Home', '/'], ['Blog', '/blog'], [post.title, `/blog/${slug}`]]),
  ])];
  if (faq) jsonLd.push(block('blog-post-faq-jsonld', [faqPageLd(faq)]));
  return { html, jsonLd };
}
