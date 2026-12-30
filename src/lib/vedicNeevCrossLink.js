// "More on this" link from a VedicMindAI skill blog post to the matching exam
// page on vedicneev.com, VedicMindAI's sister site for exam preparation.
//
// The two sites have different jobs: VedicMindAI builds the skills (Vedic
// Maths, reasoning, aptitude) with lessons and games; Vedic Neev prepares a
// child for one exam (the Sainik School exam, AISSEE 2027, until 31 January
// 2027). Exam posts live only on vedicneev.com and link back here to the
// skill page; skill posts here link to the exam page there.
//
// Plain JS with no imports so both the app (BlogPostPage) and the crawler
// copy (seo/blog.js, plain Node) can use it. Only pages already live on
// vedicneev.com are listed.

const UTM = 'utm_source=vedicmindai&utm_medium=blog&utm_campaign=more_on_this';

const BY_CATEGORY = {
  'Vedic Maths': {
    path: '/blog/aissee-class6-mathematics-section-solved-examples',
    en: 'See how this maths is tested in the Sainik School exam (AISSEE 2027) on Vedic Neev',
    hi: 'Vedic Neev पर देखिए यह गणित सैनिक स्कूल परीक्षा (AISSEE 2027) में कैसे पूछा जाता है',
  },
  Reasoning: {
    path: '/blog/aissee-class6-intelligence-section-solved-examples',
    en: 'See how reasoning is tested in the Sainik School exam (AISSEE 2027) on Vedic Neev',
    hi: 'Vedic Neev पर देखिए सैनिक स्कूल परीक्षा (AISSEE 2027) में रीज़निंग कैसे पूछी जाती है',
  },
  Aptitude: {
    path: '/blog/aissee-class6-section-wise-time-allocation-pyq-analysis',
    en: 'Plan your time for the Sainik School exam (AISSEE 2027) section by section on Vedic Neev',
    hi: 'Vedic Neev पर सैनिक स्कूल परीक्षा (AISSEE 2027) के हर सेक्शन का समय तय कीजिए',
  },
};

const DEFAULT = {
  path: '/sainik-school-2027',
  en: 'Preparing for the Sainik School exam on 31 January 2027? Start on Vedic Neev',
  hi: '31 जनवरी 2027 की सैनिक स्कूल परीक्षा की तैयारी? Vedic Neev पर शुरू कीजिए',
};

// The Sainik series itself (copies, if any remain) gets no link back.
const SAINIK_CATEGORY = 'Sainik School 2027';

/** { href, label } for a post, or null for posts that get no link. */
export function vedicNeevCrossLinkFor(post, language = 'en') {
  if (!post || post.category === SAINIK_CATEGORY) return null;
  const entry = BY_CATEGORY[post.category] || DEFAULT;
  return {
    href: `https://www.vedicneev.com${entry.path}?${UTM}`,
    label: language === 'hi' ? entry.hi : entry.en,
  };
}
