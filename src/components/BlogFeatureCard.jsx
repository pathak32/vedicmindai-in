import React from 'react';
import { Link } from 'react-router-dom';
import { track } from '@/lib/track';

// One small card near the end of a blog post that points to the VedicMindAI
// feature closest to what the post is about, so it reads as the next step and
// not as an ad. Matching is by words in the post's title and category.

const FEATURES = [
  {
    id: 'screenless',
    words: ['screen', 'parent', 'worksheet', 'print', 'offline', 'paper', 'kid', 'child', 'mobile addiction', 'स्क्रीन', 'बच्चे', 'माता'],
    icon: '📝',
    title: 'Practice without a screen',
    text: 'Print free Screenless worksheets: Vedic Maths and reasoning practice on paper, made for kids.',
    cta: 'Open Screenless Learning',
    to: '/screenless',
  },
  {
    id: 'brain-check',
    words: ['reasoning', 'aptitude', 'logic', 'iq', 'brain', 'memory', 'focus', 'olympiad', 'exam', 'तर्क', 'दिमाग'],
    icon: '🧠',
    title: 'What is your Brain Skills Score?',
    text: '15 quick questions across 5 skills. See your strongest skill in about 8 minutes. Free, no sign-up.',
    cta: 'Take the free check',
    to: '/games/brain-skills-check',
  },
  {
    id: 'games',
    words: ['vedic', 'mental', 'speed', 'multiplication', 'multiply', 'square', 'trick', 'calculation', 'sutra', 'maths', 'math', 'गणित', 'वैदिक'],
    icon: '🎮',
    title: 'Try this in our Brain Games',
    text: 'Daily Vedic Puzzle, a 60-second Speed Round and more. Quick, free, and right in your browser.',
    cta: 'Play Brain Games',
    to: '/games',
  },
];

export function pickFeature(post) {
  const hay = `${post?.title || ''} ${post?.title_hi || ''} ${post?.category || ''} ${post?.subcategory || ''}`.toLowerCase();
  return FEATURES.find((f) => f.words.some((w) => hay.includes(w))) || FEATURES[2];
}

export default function BlogFeatureCard({ post }) {
  const f = pickFeature(post);
  return (
    <aside aria-label={f.title} style={{
      margin: '28px 0 8px', padding: '18px 20px', borderRadius: 16, background: 'white',
      border: '1px solid #C7D2FE', display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap',
      fontFamily: 'var(--font-body)', boxShadow: '0 4px 16px rgba(30,64,175,0.06)',
    }}>
      <div style={{ fontSize: 34 }}>{f.icon}</div>
      <div style={{ flex: '1 1 220px' }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: '#0A1628' }}>{f.title}</div>
        <div style={{ fontSize: 14, color: '#4B5563', lineHeight: 1.5, marginTop: 4 }}>{f.text}</div>
      </div>
      <Link to={f.to} onClick={() => track('blog_cta_click', { cta: `feature_${f.id}`, slug: post?.slug })} style={{
        background: '#F59E0B', color: '#0A1628', fontWeight: 800, borderRadius: 12, padding: '10px 16px',
        fontSize: 14, textDecoration: 'none', whiteSpace: 'nowrap',
      }}>{f.cta}</Link>
    </aside>
  );
}
