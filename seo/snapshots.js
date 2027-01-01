// Plain-HTML copies of the public pages, for crawlers that don't run JavaScript.
//
// WHY: the site is a React app, so the HTML the server sends has an empty
// <div id="root"></div>. Google renders JavaScript, but AI search tools
// (ChatGPT search, Perplexity, Claude, Bing's quick fetches) and link-preview
// bots mostly read the raw HTML only. They saw a title and nothing else.
//
// scripts/prerender-seo-pages.mjs (fixed pages, at build time) and
// seo/blog-page.js (blog pages, run by api/og.js) put the HTML built here
// inside #root. React's createRoot replaces it as soon as the app starts, so visitors see the normal page.
// It is styled simply so the swap is quiet on a slow connection.
//
// RULES for this file:
// - Only text the real page already shows. Pull it from translations.js and
//   curriculumData.jsx wherever possible, so it can't drift from the app.
// - No made-up reviews, ratings, student counts or speed claims.
// - Where text is written here by hand (pricing, schools, games), keep it in
//   step with the page. `npm run check:seo` compares the prices with
//   PricingPage.jsx.

import { translations } from '../src/lib/translations.js';
import { CURRICULUM } from '../src/components/learn/curriculumData.jsx';
import {
  SITE_URL, ORG_ID, escapeHtml, C, wrap, section, h1, h2, h3, p, a, ul, hero, footer, breadcrumb, faqPageLd, block,
} from './html.js';
import { blogListPage, blogPostSnapshot } from './blog.js';

export { SITE_URL, escapeHtml };

const en = translations.en || {};

const t = (key) => escapeHtml(en[key] || '');

// ── Curriculum facts, computed from the app's own data ───────────────────
function curriculumFacts() {
  const levels = (CURRICULUM || []).map((lv) => ({
    level: lv.level,
    name: lv.name,
    lessons: (lv.lessons || []).filter((l) => !l.isAssessment),
    assessment: (lv.lessons || []).find((l) => l.isAssessment) || null,
    total: (lv.lessons || []).length,
  }));
  const total = levels.reduce((n, lv) => n + lv.total, 0);
  return { levels, total };
}
export const TOTAL_LESSONS = curriculumFacts().total;

// ── Homepage FAQ (same questions as FAQSection.jsx, in the same order) ───
const HOME_FAQ_KEYS = ['1', '2', '2b', '2c', '2d', '2e', '3', '4', '5', '6', '7', '8'];
function homeFaq() {
  return HOME_FAQ_KEYS
    .map((k) => ({ q: en[`faq${k}Q`], a: en[`faq${k}A`] }))
    .filter((f) => f.q && f.a);
}


function courseLd() {
  const { levels, total } = curriculumFacts();
  return {
    '@type': 'Course',
    '@id': `${SITE_URL}/curriculum#course`,
    name: 'Vedic Maths Course',
    description: `${total} structured Vedic Maths lessons across ${levels.length} levels (${levels.map((l) => l.name).join(', ')}), each with step-by-step sutra examples and practice questions, in English and Hindi. Each level ends with an assessment.`,
    url: `${SITE_URL}/curriculum`,
    inLanguage: ['en', 'hi'],
    provider: { '@id': ORG_ID },
    offers: { '@type': 'Offer', category: 'Partially Free', url: `${SITE_URL}/pricing` },
    hasPart: levels.map((lv) => ({
      '@type': 'Course',
      name: `Vedic Maths Level ${lv.level}: ${lv.name}`,
      description: `${lv.lessons.length} lessons${lv.assessment ? ' and an assessment' : ''}: ${lv.lessons.map((l) => l.title).join('; ')}.`,
      provider: { '@id': ORG_ID },
    })),
  };
}


// ── Pages ────────────────────────────────────────────────────────────────
function homePage() {
  const { levels, total } = curriculumFacts();
  const faq = homeFaq();
  const features = [1, 2, 3, 4].map((n) => [t(`feature${n}Title`), t(`feature${n}Desc`)]);
  const steps = [1, 2, 3].map((n) => [t(`step${n}Title`), t(`step${n}Desc`)]);

  const html = wrap(
    hero(t('heroHeading'), `${t('heroSubtitle')} ${t('heroDesc')}`, [['/auth?mode=signup', escapeHtml(en.startFree || 'Start free')], ['/demo', escapeHtml(en.tryFreeDemo || 'Try the free demo')]])
    + section(h2(t('purposeHeading')) + p(t('purposeIntro'))
      + h3(t('purposeWhatTitle')) + p(t('purposeWhatDesc'))
      + h3(t('purposeWhyTitle')) + p(t('purposeWhyDesc'))
      + h3(t('purposeMissionTitle')) + p(t('purposeMissionDesc')))
    + section(h2(t('featuresHeading')) + ul(features.map(([ti, d]) => `<strong>${ti}:</strong> ${d}`)))
    + section(h2(`The Vedic Maths course: ${total} lessons in ${levels.length} levels`)
      + ul(levels.map((lv) => `<strong>Level ${lv.level}, ${escapeHtml(lv.name)}:</strong> ${lv.lessons.length} lessons${lv.assessment ? ' and an assessment' : ''}, starting with ${escapeHtml(lv.lessons[0]?.title || '')}`))
      + p(`Alongside Vedic Maths there are Reasoning and Aptitude tracks, a Daily Quiz, a Weekly Exam, Battle Mode and an Olympiad. ${a('/curriculum', 'See every lesson')}.`))
    + section(h2(`${t('howItWorks')}: ${t('threeStepsHeading')}`) + `<ol style="margin:0 0 12px;padding-left:22px">${steps.map(([ti, d]) => `<li style="margin:0 0 6px"><strong>${ti}:</strong> ${d}</li>`).join('')}</ol>`)
    + section(h2('Free to try')
      + ul([
        `${a('/demo', 'Free demo')}: pick 5, 10 or 15 questions across Vedic Maths, Reasoning and Aptitude, with no sign-up.`,
        `${a('/free-paper', 'Free paper for parents')}: a printable 10-minute maths paper for each class from 3 to 10, with worked answers.`,
        `${a('/games', 'Free brain games')}: the Daily Vedic Puzzle, a 60-second Speed Round, Make the Target, Sudoku, Memory Match and the Brain Skills Check.`,
        `${a('/screenless', 'Screenless learning')}: printable mock test booklets for each class, for practice away from the screen.`,
        `${a('/for-schools', 'For schools')}: a 30-day free pilot with one section.`,
      ]))
    + section(h2(t('faqSectionTitle')) + faq.map((f) => h3(escapeHtml(f.q)) + p(escapeHtml(f.a))).join(''))
    + footer(),
  );

  const jsonLd = [block('home-course-jsonld', [courseLd()]), block('faq-section-jsonld', [faqPageLd(faq)])];
  return { html, jsonLd };
}

function curriculumPage() {
  const { levels, total } = curriculumFacts();
  const html = wrap(
    hero(t('curriculumHeroTitle') || `${total} Vedic Maths lessons`, t('curriculumHeroSubtitle'), [['/auth?mode=signup', 'Start free'], ['/demo', 'Try the free demo']])
    + section(p(`The VedicMindAI Vedic Maths course has ${total} lessons across ${levels.length} levels. Each lesson teaches one Vedic sutra or method with step-by-step examples, then practice questions in easy, medium and hard. Each level ends with an assessment, and the next level opens once the level before it is complete. Lessons are in English and Hindi.`))
    + levels.map((lv) => section(
      h2(`Level ${lv.level}: ${escapeHtml(lv.name)} (${lv.lessons.length} lessons${lv.assessment ? ' + assessment' : ''})`)
      + `<ol style="margin:0 0 12px;padding-left:22px">${lv.lessons.map((l) => `<li style="margin:0 0 4px">${escapeHtml(l.title)}</li>`).join('')}${lv.assessment ? `<li style="margin:0 0 4px">${escapeHtml(lv.assessment.title)}</li>` : ''}</ol>`,
    )).join('')
    + section(p(`${a('/pricing', 'See plans')}. The free plan includes Lesson 1 and the Daily Quiz.`))
    + footer(),
  );
  const jsonLd = [block('page-jsonld', [courseLd(), breadcrumb([['Home', '/'], ['Curriculum', '/curriculum']])])];
  return { html, jsonLd };
}

// Prices as shown on PricingPage.jsx (Free, Basic, Pro). The Family card is
// left out here on purpose until its checkout works.
export const PRICING_SNAPSHOT = [
  { name: 'Free', price: '₹0', note: 'Free forever', features: ['Lesson 1, Introduction to Vedic Maths', 'Daily Quiz every day', 'View-only leaderboard', 'Aptitude: 5 questions a month', 'AI Tutor: 1 question a day'] },
  { name: 'Basic', price: '₹499 a month or ₹3,999 a year', usd: '$9 a month or $39 a year', features: ['All 50 lessons', 'Daily Quiz every day', 'AI Tutor, 5 times more than Free', 'Aptitude: 30 questions a month', 'Class leaderboard', 'Battle Mode', 'Olympiad (₹19 per entry)'] },
  { name: 'Pro', price: '₹999 a month or ₹7,999 a year', usd: '$15 a month or $79 a year', features: ['Everything in Basic', 'AI Tutor, 4 times more than Basic', 'Aptitude module (unlimited)', 'Class, school and global leaderboards', 'Weekly report card', 'Multilingual (Hindi, Tamil, Marathi)', 'Priority support'] },
];

function pricingPage() {
  const html = wrap(
    hero('Choose Your Plan', "Start free. Upgrade when you're ready.", [['/auth?mode=signup', 'Get started free']])
    + PRICING_SNAPSHOT.map((plan) => section(
      h2(`${plan.name}: ${escapeHtml(plan.price)}`)
      + (plan.usd ? p(`Outside India: ${escapeHtml(plan.usd)}.`) : '')
      + (plan.note ? p(escapeHtml(plan.note)) : '')
      + ul(plan.features.map(escapeHtml)),
    )).join('')
    + section(p('Cancel anytime. No hidden charges. Full refund if you ask within 7 days of payment.'))
    + footer(),
  );
  const jsonLd = [block('page-jsonld', [breadcrumb([['Home', '/'], ['Pricing', '/pricing']])])];
  return { html, jsonLd };
}

const GAMES = [
  ['/games/daily-puzzle', 'Daily Vedic Puzzle', 'One new puzzle a day. Find the sum behind the answer in 6 tries, with a Vedic sutra as the hint. There is also a Junior board with 4 tries for kids.'],
  ['/games/speed-round', '60-second Speed Round', 'Answer as many mental maths questions as you can in a minute. It gets harder as you go.'],
  ['/games/make-the-target', 'Make the Target', 'Use four numbers and + − × ÷ to hit the target.'],
  ['/games/brain-skills-check', 'Brain Skills Check', '15 questions across 5 skills (calculation speed, number patterns, logic, memory and focus), about 8 minutes, with a free Brain Skills Score.'],
  ['/games/sudoku', 'Sudoku', '4×4, 6×6 or the classic 9×9. Every puzzle has exactly one answer.'],
  ['/games/memory-match', 'Memory Match', 'Flip the cards and match each sum to its answer. Made for younger players, ages 6 and up.'],
];

function gamesPage() {
  const html = wrap(
    hero('Free brain games', 'Quick puzzles built on Vedic Maths and reasoning. Play right now on any phone or computer, with no sign-up.')
    + section(ul(GAMES.map(([href, name, line]) => `<strong>${a(href, escapeHtml(name))}:</strong> ${escapeHtml(line)}`)))
    + footer(),
  );
  const jsonLd = [block('page-jsonld', [
    breadcrumb([['Home', '/'], ['Games', '/games']]),
    {
      '@type': 'ItemList',
      name: 'Free brain games on VedicMindAI',
      itemListElement: GAMES.map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, name, url: `${SITE_URL}${href}` })),
    },
  ])];
  return { html, jsonLd };
}

function gamePage(path) {
  const g = GAMES.find(([href]) => href === path);
  if (!g) return null;
  const [href, name, line] = g;
  const html = wrap(
    hero(escapeHtml(name), escapeHtml(line))
    + section(p(`Free to play on VedicMindAI, with no sign-up. ${a('/games', 'More free brain games')}.`))
    + footer(),
  );
  const jsonLd = [block('page-jsonld', [
    breadcrumb([['Home', '/'], ['Games', '/games'], [name, href]]),
    {
      '@type': 'WebApplication',
      name,
      url: `${SITE_URL}${href}`,
      description: line,
      applicationCategory: 'GameApplication',
      operatingSystem: 'Web',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      publisher: { '@id': ORG_ID },
    },
  ])];
  return { html, jsonLd };
}

function screenlessPage() {
  const html = wrap(
    hero(t('slHeroTitle') || 'Screenless learning', t('slHeroSubtitle'))
    + section(p('Printable mock test booklets for each class, for practice with pen and paper, away from the screen. After finishing a test offline, students can submit their score on this page.'))
    + footer(),
  );
  return { html, jsonLd: [block('page-jsonld', [breadcrumb([['Home', '/'], ['Screenless learning', '/screenless']])])] };
}

function reviewsPage() {
  const html = wrap(
    hero(escapeHtml((en.reviewsPageTitle || 'Reviews').replace(/\s*\p{Extended_Pictographic}+\s*$/u, '')), t('reviewsPageSubtitle'))
    + section(p(`Read reviews from students and parents on this page, or on the ${a('https://play.google.com/store/apps/details?id=in.vedicmindai.app', 'Google Play listing')}. You can also try the ${a('/demo', 'free demo')} with no sign-up.`))
    + footer(),
  );
  return { html, jsonLd: [block('page-jsonld', [breadcrumb([['Home', '/'], ['Reviews', '/reviews']])])] };
}

function forSchoolsPage() {
  const html = wrap(
    hero('VedicMindAI for Schools', 'AI-powered Vedic Mathematics, Reasoning and Aptitude for Class 1 to 12. Board-aligned and teacher-friendly.', [['/collaborate', 'Request a demo']])
    + section(h2('What schools get') + ul([
      'Mental maths speed scores per student and per class, so teachers see who needs help before the exam.',
      `${TOTAL_LESSONS} Vedic Maths lessons mapped to CBSE, ICSE, IB and Olympiad syllabi.`,
      '3,500+ practice questions in Vedic Maths, Reasoning and Aptitude, in English and Hindi, with step-by-step explanations.',
      'Works on the web and on Android, on school computers and student phones.',
      'Reasoning and Aptitude tracks for JEE, SSC, CAT, NTSE and Maths Olympiads.',
    ]))
    + section(h2('Boards') + p('CBSE, ICSE, IB, UP Board, MP Board, RBSE, Math Olympiad, NTSE and JEE Foundation.'))
    + section(h2('How it works') + `<ol style="margin:0 0 12px;padding-left:22px">${[
      'Submit your inquiry: school details take 2 minutes, and the team replies within 24 hours.',
      'Get a custom demo: a live session for your principal and maths head of department.',
      'Pilot for free: run a 30-day pilot with one section, with no payment until you see results.',
      'School-wide rollout: full deployment with teacher training, progress dashboards and ongoing support.',
    ].map((s) => `<li style="margin:0 0 6px">${escapeHtml(s)}</li>`).join('')}</ol>`)
    + footer(),
  );
  return { html, jsonLd: [block('page-jsonld', [breadcrumb([['Home', '/'], ['For schools', '/for-schools']])])] };
}

// ── Router ───────────────────────────────────────────────────────────────
// Returns { html, jsonLd } for a public path, or null when there is no snapshot.
export function staticSnapshot(path) {
  switch (path) {
    case '/': return homePage();
    case '/curriculum': return curriculumPage();
    case '/pricing': return pricingPage();
    case '/games': return gamesPage();
    case '/screenless': return screenlessPage();
    case '/reviews': return reviewsPage();
    case '/for-schools': return forSchoolsPage();
    default:
      if (path.startsWith('/games/')) return gamePage(path);
      return null;
  }
}

export { blogListPage as blogListSnapshot, blogPostSnapshot };
