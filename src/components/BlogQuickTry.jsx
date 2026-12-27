import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { track, demoLink } from '@/lib/track';

// A small "try it in 30 seconds" box shown right after a blog post's first
// paragraph. It sits inside the article (no pop-up, nothing to close, the post
// stays readable), so it doesn't trip Google's intrusive-interstitial rules.
// It turns a reader into a player: one Vedic × 11 question, the trick behind it,
// then a link to the free games and our social pages.

const SOCIAL = [
  { label: 'Instagram', url: 'https://instagram.com/vedicmindai' },
  { label: 'Facebook', url: 'https://www.facebook.com/share/1MHabwnNYm/' },
];

const TEXT = {
  en: {
    title: '⚡ Try this in 30 seconds',
    ask: 'Without a calculator:',
    right: 'Correct!',
    wrong: 'Not quite. The answer is',
    trick: (a, b, n) => `The Vedic trick: keep ${a} and ${b} on the outside and put ${a} + ${b} = ${a + b} in the middle, so ${n} × 11 = ${a}${a + b}${b}.`,
    practise: 'Practise 5 more like this',
    practiseSub: 'Free, no sign-up',
    play: "or play today's free puzzle",
    follow: 'Follow for a daily trick:',
  },
  hi: {
    title: '⚡ 30 सेकंड में हल करें',
    ask: 'बिना कैलकुलेटर के:',
    right: 'सही जवाब!',
    wrong: 'थोड़ा चूक गए। सही जवाब है',
    trick: (a, b, n) => `वैदिक ट्रिक: ${a} और ${b} को बाहर रखें और बीच में ${a} + ${b} = ${a + b} लिखें, यानी ${n} × 11 = ${a}${a + b}${b}।`,
    practise: 'ऐसे 5 और सवाल हल करें',
    practiseSub: 'फ्री, बिना साइन-अप',
    play: 'या आज की फ्री पहेली खेलें',
    follow: 'रोज़ एक ट्रिक के लिए फॉलो करें:',
  },
};

function makeQuestion() {
  // Two-digit number whose digits add to less than 10, so the trick needs no carry.
  let a; let b;
  do { a = 1 + Math.floor(Math.random() * 8); b = Math.floor(Math.random() * 9); } while (a + b > 9);
  const n = a * 10 + b;
  const answer = n * 11;
  const options = new Set([answer]);
  while (options.size < 4) {
    const d = [10, 11, 20, 100, 9, 90][Math.floor(Math.random() * 6)] * (Math.random() < 0.5 ? -1 : 1);
    if (answer + d > 0) options.add(answer + d);
  }
  return { a, b, n, answer, options: [...options].sort(() => Math.random() - 0.5) };
}

export default function BlogQuickTry({ language = 'en', post }) {
  const t = TEXT[language === 'hi' ? 'hi' : 'en'];
  const q = useMemo(makeQuestion, []);
  const [picked, setPicked] = useState(null);
  const done = picked != null;

  return (
    <aside aria-label={t.title} style={{
      margin: '4px 0 28px', padding: '18px 20px', borderRadius: 16,
      background: '#FFFBEB', border: '1px solid #FDE68A', fontFamily: 'var(--font-body)',
    }}>
      <div style={{ fontSize: 16, fontWeight: 800, color: '#0A1628', marginBottom: 6 }}>{t.title}</div>
      <div style={{ fontSize: 15, color: '#374151' }}>{t.ask} <b style={{ fontSize: 18, color: '#0A1628' }}>{q.n} × 11 = ?</b></div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
        {q.options.map((o) => {
          const isAnswer = o === q.answer;
          const bg = !done ? 'white' : isAnswer ? '#DCFCE7' : o === picked ? '#FEE2E2' : 'white';
          return (
            <button key={o} type="button" disabled={done} onClick={() => { setPicked(o); track('blog_try_answer', { correct: o === q.answer, slug: post?.slug }); }} style={{
              minWidth: 72, padding: '8px 14px', borderRadius: 10, fontSize: 16, fontWeight: 700,
              border: '1px solid #E5E7EB', background: bg, color: '#0A1628',
              cursor: done ? 'default' : 'pointer', fontFamily: 'inherit', touchAction: 'manipulation',
            }}>{o}</button>
          );
        })}
      </div>
      {done && (
        <div style={{ marginTop: 12, fontSize: 14, color: '#374151', lineHeight: 1.6 }}>
          <b style={{ color: picked === q.answer ? '#15803D' : '#B91C1C' }}>
            {picked === q.answer ? t.right : `${t.wrong} ${q.answer}.`}
          </b>{' '}
          {t.trick(q.a, q.b, q.n)}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginTop: 12 }}>
            <Link
              to={demoLink('Vedic Maths')}
              onClick={() => track('blog_cta_click', { cta: 'try_box_practise', slug: post?.slug, category: post?.category })}
              style={{
                display: 'inline-block', padding: '10px 18px', borderRadius: 10, background: '#0A1628',
                color: 'white', fontWeight: 700, fontSize: 15, textDecoration: 'none',
              }}
            >
              {t.practise} →
              <span style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.75)' }}>{t.practiseSub}</span>
            </Link>
            <Link
              to="/games/daily-puzzle"
              onClick={() => track('blog_cta_click', { cta: 'try_box_puzzle', slug: post?.slug })}
              style={{ fontSize: 14, color: '#1E40AF', fontWeight: 700 }}
            >{t.play}</Link>
          </div>
          <div style={{ marginTop: 10 }}>
            <span style={{ fontSize: 13, color: '#6B7280' }}>
              {t.follow}{' '}
              {SOCIAL.map((s, i) => (
                <React.Fragment key={s.label}>
                  {i > 0 && ' · '}
                  <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: '#1E40AF', fontWeight: 700 }}>{s.label}</a>
                </React.Fragment>
              ))}
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}
