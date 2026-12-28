import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { track, demoLink } from '@/lib/track';

// A slim bar fixed to the bottom of the screen on blog posts. It appears once
// the reader has scrolled about a quarter of the page (so it never covers the
// opening), takes up little space, and can be closed for the rest of the visit.
// It is not a pop-up: the article stays fully readable behind it.

const CLOSED_KEY = 'vm_blog_bar_closed';

const TEXT = {
  en: { line: 'Try 5 questions on this topic', sub: 'Free, no sign-up, 2 minutes', btn: 'Start', close: 'Close' },
  hi: { line: 'इस टॉपिक के 5 सवाल हल करें', sub: 'फ्री, बिना साइन-अप, 2 मिनट', btn: 'शुरू करें', close: 'बंद करें' },
};

export default function BlogStickyCta({ post, language = 'en', user }) {
  const t = TEXT[language === 'hi' ? 'hi' : 'en'];
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(() => {
    try { return sessionStorage.getItem(CLOSED_KEY) === '1'; } catch { return false; }
  });

  useEffect(() => {
    if (closed) return undefined;
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0 && window.scrollY / h > 0.25) setShow(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [closed]);

  if (closed || !show) return null;

  const to = user ? '/learn' : demoLink(post?.category);

  const close = () => {
    setClosed(true);
    try { sessionStorage.setItem(CLOSED_KEY, '1'); } catch { /* ignore */ }
    track('blog_cta_close', { cta: 'sticky_bar', slug: post?.slug });
  };

  return (
    <div role="region" aria-label={t.line} style={{
      position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 40,
      padding: '10px 12px calc(10px + env(safe-area-inset-bottom))',
      background: '#0A1628', boxShadow: '0 -6px 20px rgba(10,22,40,0.25)', fontFamily: 'var(--font-body)',
    }}>
      <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ color: 'white', fontWeight: 700, fontSize: 14, lineHeight: 1.3 }}>{t.line}</div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>{t.sub}</div>
        </div>
        <Link to={to} onClick={() => track('blog_cta_click', { cta: 'sticky_bar', slug: post?.slug, category: post?.category })} style={{
          background: '#F59E0B', color: '#0A1628', fontWeight: 800, fontSize: 14, borderRadius: 10,
          padding: '10px 18px', textDecoration: 'none', whiteSpace: 'nowrap',
        }}>{t.btn} →</Link>
        <button type="button" onClick={close} aria-label={t.close} style={{
          background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.6)', fontSize: 20,
          lineHeight: 1, padding: 6, cursor: 'pointer',
        }}>×</button>
      </div>
    </div>
  );
}
