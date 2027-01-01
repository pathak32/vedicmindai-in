// Pre-publish check for the Sainik School 2027 series, the same rules as
// vedicneev's apps/web/src/lib/blog/sainik/check.ts (keep the two in step).
// A post that fails is held, never published.

const ALLOWED_LINKS = [
  "https://www.vedicneev.com/exam/live/aissee-class-6",
  "https://www.vedicneev.com/exam/live/aissee-class-9",
  "https://www.vedicneev.com/exam-boards/aissee",
  "https://www.vedicneev.com/store",
  "https://www.vedicneev.com/practice",
  "https://www.vedicneev.com/exam/aissee-class-6-demo/omr/print",
  "https://www.vedicneev.com/go/sainik-99",
  "https://www.vedicmindai.in/?utm_source=vedicneev&utm_medium=blog&utm_campaign=sainik_newyear",
  "https://www.vedicmindai.in/?utm_source=vedicneev&utm_medium=blog&utm_campaign=sainik_newyear_hi",
  "https://exams.nta.nic.in/sainik-school-society/",
];

const PACK_LINK = "vedicneev.com/go/sainik-99";

const ROMANIZED_HINDI =
  /\b(sapna|sapne|haqeeqat|hakikat|padhai|padhna|bachche|bacche|aur|kya|nahi|nahin|karein|kijiye|samay|pariksha|taiyari|tayari|safalta|mehnat|zaroor|jaroor|hai|hain|lekin|bhi)\b/i;

const WRONG_FACTS = [
  /negative marking (is|will be) (applied|there)/i,
  /\bthere is negative marking/i,
  /\b(30|29|1) January 2027.{0,20}(exam|paper)/is,
  /AISSEE 2026/i,
  /2 ?: ?00 to 5 ?: ?00 pm.{0,40}Class 6/is,
];

export function prePublishCheck(post, lang) {
  const problems = [];
  const body = post.content;
  const all = `${post.title}\n${post.excerpt}\n${body}`;

  if (!post.title.trim()) problems.push("missing title");
  if (!/^[a-z0-9]+(-[a-z0-9]+)+$/.test(post.slug)) problems.push("bad slug");
  if (post.excerpt.length < 120 || post.excerpt.length > 170) problems.push(`excerpt length ${post.excerpt.length}`);
  if (all.includes("`") || all.includes("${")) problems.push("backtick or template marker");
  if (/[\u2013\u2014]/.test(all)) problems.push("dash character");

  for (const match of body.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) {
    const url = match[1];
    if (!ALLOWED_LINKS.includes(url)) problems.push(`link not allowed: ${url}`);
  }
  if (/https?:\/\/(?![^)\s]*(vedicneev|vedicmindai|nta\.nic\.in|nta\.ac\.in))/.test(body)) problems.push("link to another site");
  if (!body.includes("vedicneev.com/exam-boards/aissee")) problems.push("no exam pattern link");
  if (!body.includes("vedicneev.com/store")) problems.push("no store link");

  const class6 = body.includes("aissee-class-6");
  const class9 = body.includes("aissee-class-9");
  if (!class6 && !class9) problems.push("no mock test link");
  const packLinks = body.split(PACK_LINK).length - 1;
  if (class6 && packLinks < 2) problems.push(`Class 6 post with ${packLinks} ₹99 pack link(s)`);
  if (!class6 && packLinks > 0) problems.push("Class 9-only post links the Class 6 ₹99 pack");

  if (!/31 January|31 जनवरी/.test(body)) problems.push("no exam date");

  if (lang === "en") {
    if (!body.toLowerCase().includes("dream into reality")) problems.push("no key phrase");
    if (body.includes("utm_campaign=sainik_newyear_hi")) problems.push("Hindi tracking link in English post");
  } else {
    if (!body.includes("सपना हकीकत")) problems.push("no Hindi key phrase");
    const roman = body.match(ROMANIZED_HINDI);
    if (roman) problems.push(`Romanized Hindi word: ${roman[0]}`);
    if (body.includes("utm_campaign=sainik_newyear)")) problems.push("English tracking link in Hindi post");
    const devanagari = (body.match(/[\u0900-\u097F]/g) ?? []).length;
    const latin = (body.match(/[A-Za-z]/g) ?? []).length;
    if (devanagari < latin) problems.push(`too little Devanagari (${devanagari} vs ${latin} Latin letters)`);
  }

  for (const pattern of WRONG_FACTS) {
    if (pattern.test(body)) problems.push(`possible wrong fact: ${pattern.source}`);
  }

  const words = body.replace(/\(https?:\/\/[^)]+\)/g, "").split(/\s+/).filter(Boolean).length;
  if (words < 400 || words > 2500) problems.push(`length ${words} words`);

  return { ok: problems.length === 0, problems };
}
