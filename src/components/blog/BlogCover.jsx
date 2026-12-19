import React from 'react';
import {
  X, Divide, Percent, Plus, Minus, Radical, Superscript, GraduationCap, Users,
  Puzzle, CalendarDays, Sparkles, Brain, Gamepad2, Lightbulb, BookOpen,
} from 'lucide-react';

// A cover for every post without needing an image file: a navy band in the
// site's signature colours, with an icon chosen from the post's topic and a
// few faint numbers behind it. Posts have no cover images in the database,
// so this keeps the blog from being a wall of text cards.
const RULES = [
  [/square root|cube root|\broots?\b/i, Radical],
  [/squar|cube|power/i, Superscript],
  [/multipl|times|× ?\d/i, X],
  [/divi/i, Divide],
  [/percent|ratio|proportion|interest|profit/i, Percent],
  [/addition|\badd\b/i, Plus],
  [/subtract/i, Minus],
  [/calendar|day of|date/i, CalendarDays],
  [/game|fun|activit|chess/i, Gamepad2],
  [/parent|child|kumon|abacus/i, Users],
  [/jee|cat|ssc|upsc|gmat|gre|nda|ibps|rrb|exam|board|olympiad|placement/i, GraduationCap],
  [/reasoning|pattern|series|puzzle|logic/i, Puzzle],
  [/brain|neuro|anxiety|psycholog|smarter/i, Brain],
  [/strategy|study|habit|plan/i, Lightbulb],
  [/history|ancient|sutra/i, BookOpen],
];

const PALETTES = {
  'Vedic Maths': ['#0A1628', '#1E3A8A', '#F97316'],
  Reasoning: ['#1E1B4B', '#5B21B6', '#F59E0B'],
  Aptitude: ['#0A1628', '#0F766E', '#F97316'],
};

const DIGITS = ['75²', '98 × 97', '√5329', '11', '9', '100', '56|25', '×'];

export function pickCoverIcon(post) {
  const text = `${post?.subcategory || ''} ${post?.title || ''}`;
  for (const [re, Icon] of RULES) if (re.test(text)) return Icon;
  return Sparkles;
}

export default function BlogCover({ post, height = 120, iconSize = 40, rounded = 16 }) {
  const Icon = pickCoverIcon(post);
  const [from, to, accent] = PALETTES[post?.category] || PALETTES['Vedic Maths'];
  // Stable per post, so a card looks the same on every visit.
  const seed = String(post?.slug || post?.title || '').split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const faint = [0, 1, 2].map(i => DIGITS[(seed + i * 3) % DIGITS.length]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'relative', overflow: 'hidden', height,
        borderRadius: rounded,
        background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <span className="font-mono" style={{ position: 'absolute', left: '8%', top: '14%', fontSize: height * 0.2, fontWeight: 700, color: 'rgba(255,255,255,0.08)' }}>{faint[0]}</span>
      <span className="font-mono" style={{ position: 'absolute', right: '7%', bottom: '10%', fontSize: height * 0.24, fontWeight: 700, color: 'rgba(255,255,255,0.08)' }}>{faint[1]}</span>
      <span className="font-mono" style={{ position: 'absolute', right: '28%', top: '8%', fontSize: height * 0.14, fontWeight: 700, color: 'rgba(255,255,255,0.06)' }}>{faint[2]}</span>
      <span style={{
        position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: iconSize * 1.8, height: iconSize * 1.8, borderRadius: '50%',
        background: 'rgba(255,255,255,0.08)', border: `2px solid ${accent}`,
      }}>
        <Icon size={iconSize} color="white" strokeWidth={2.2} />
      </span>
    </div>
  );
}
