// Sends a click or step to Google Analytics 4 (gtag is loaded in index.html).
// Every blog-to-app step goes through here, so GA4 can show the funnel:
// blog_view -> blog_cta_click -> demo_start -> demo_complete -> sign_up.
// It never throws: if GA is blocked or not loaded, the event is skipped.

const FROM_KEY = 'vm_from_blog';

export function track(name, params = {}) {
  try {
    const from = sessionStorage.getItem(FROM_KEY);
    const all = from && !params.from_blog ? { ...params, from_blog: from } : params;
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', name, all);
    }
  } catch { /* analytics must never break the page */ }
}

// Remember which blog post a reader came from, for this browser tab only,
// so a later demo or sign-up can be credited to that post in GA4.
export function rememberBlog(slug) {
  try { sessionStorage.setItem(FROM_KEY, slug); } catch { /* ignore */ }
}

// Maps a blog category to the matching free demo subject.
export function demoSubjectFor(category) {
  return ['Vedic Maths', 'Reasoning', 'Aptitude', 'Vedic Science'].includes(category) ? category : 'Mixed';
}

export function demoLink(category, count = 5) {
  return `/demo?subject=${encodeURIComponent(demoSubjectFor(category))}&count=${count}&from=blog`;
}
