import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LandingNavbar from '@/components/landing/LandingNavbar';
import Footer from '@/components/landing/Footer';
import { useVedicAuth } from '@/lib/VedicAuthContext';
import { useCanonical } from '@/lib/useCanonical';
import { getStreak, getBrainReport } from '@/lib/games/gameStorage';
import { expandReport } from '@/lib/games/brainSkills';
import { DARK, BLUE, SAFFRON } from './GameShell';
import { BrainShareButton } from './BrainShare';

const SECTIONS = [
  {
    id: 'speed-maths',
    title: 'Speed Maths',
    blurb: 'Vedic shortcuts turned into quick games.',
    colour: '#1E40AF',
    games: [
      { to: '/games/daily-puzzle', icon: '🧮', name: 'Daily Vedic Puzzle', line: 'One new puzzle a day. Find the sum behind the answer in 6 tries.', tag: 'New every day' },
      { to: '/games/speed-round', icon: '⚡', name: '60-second Speed Round', line: 'Answer as many as you can in a minute. It gets harder as you go.' },
      { to: '/games/make-the-target', icon: '🎯', name: 'Make the Target', line: 'Use four numbers and + − × ÷ to hit the target.' },
    ],
  },
  {
    id: 'logic',
    title: 'Logic and Reasoning',
    blurb: 'Think in steps, spot the rule, crack the grid.',
    colour: '#6D28D9',
    games: [
      { to: '/games/brain-skills-check', icon: '🧠', name: 'Brain Skills Check', line: '15 questions, 5 skills, about 8 minutes. Get your Brain Skills Score.', tag: 'Free report' },
      { to: '/games/sudoku', icon: '🔢', name: 'Sudoku', line: '4×4, 6×6 or the classic 9×9. Every puzzle has one answer.' },
      { soon: true, icon: '🕵️', name: 'Detective Logic Puzzles', line: 'Read the clues and work out who did what.' },
      { soon: true, icon: '🔷', name: 'Ganit Grid', line: 'Fill the grid so every row and column adds up.' },
    ],
  },
  {
    id: 'young-minds',
    title: 'Memory and Young Minds',
    blurb: 'Gentle games for younger players, ages 6 and up.',
    colour: '#059669',
    games: [
      { to: '/games/memory-match', icon: '🃏', name: 'Memory Match', line: 'Flip the cards and match each sum to its answer.' },
      { to: '/games/daily-puzzle?board=junior', icon: '🌱', name: 'Junior Daily Puzzle', line: 'A smaller daily puzzle with 4 tries, made for kids.' },
      { to: '/games/sudoku?size=4', icon: '🧩', name: 'Mini Sudoku', line: 'A 4×4 Sudoku, the perfect first one.' },
    ],
  },
];

export default function GamesHubPage() {
  const { user } = useVedicAuth() || {};
  useCanonical('/games');
  const [streak, setStreak] = useState(null);
  const [report, setReport] = useState(null);

  useEffect(() => {
    document.title = 'Free Brain Games: Vedic Maths Puzzles, Sudoku and More | VedicMindAI';
    setStreak(getStreak('main'));
    setReport(expandReport(getBrainReport()));
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#F5F7FF', fontFamily: 'var(--font-body, system-ui, sans-serif)' }}>
      {!user && <LandingNavbar />}

      <header style={{ background: `linear-gradient(135deg, ${DARK}, ${BLUE})`, color: 'white', padding: user ? '28px 16px 30px' : '96px 16px 34px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.35)', color: SAFFRON, borderRadius: 30, padding: '5px 14px', fontSize: 12, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 12 }}>
          Free · No sign-up needed
        </div>
        <h1 style={{ fontSize: 'clamp(26px, 5vw, 40px)', fontWeight: 800, margin: '0 0 10px' }}>Brain Games</h1>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', maxWidth: 520, margin: '0 auto', lineHeight: 1.6 }}>
          Quick puzzles built on Vedic Maths and reasoning. Play right now on any phone or computer.
        </p>
        {streak?.current > 0 && (
          <div style={{ marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.12)', borderRadius: 30, padding: '7px 16px', fontWeight: 700 }}>
            🔥 {streak.current}-day puzzle streak
          </div>
        )}
      </header>

      <main style={{ maxWidth: 1000, margin: '0 auto', padding: '24px 16px 60px' }}>
        {report ? (
          <div style={{ background: 'white', borderRadius: 18, padding: 20, border: '2px solid #C7D2FE', display: 'flex', gap: 16, alignItems: 'center', marginBottom: 28, boxShadow: '0 6px 24px rgba(30,64,175,0.08)', flexWrap: 'wrap' }}>
            <div style={{ fontSize: 40 }}>🧠</div>
            <div style={{ flex: '1 1 200px', minWidth: 0 }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: DARK }}>Your Brain Skills Score: {report.total}/100</div>
              <div style={{ fontSize: 14, color: '#4B5563', marginTop: 4, lineHeight: 1.5 }}>
                Top skill: {report.top.name}. <Link to="/games/brain-skills-check?view=last" style={{ color: BLUE, fontWeight: 700 }}>See full result</Link>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <BrainShareButton report={report} />
              <Link to="/games/brain-skills-check" style={{ background: SAFFRON, color: DARK, fontWeight: 800, borderRadius: 12, padding: '10px 16px', fontSize: 14, whiteSpace: 'nowrap', textDecoration: 'none' }}>Retake</Link>
            </div>
          </div>
        ) : (
          <Link to="/games/brain-skills-check" style={{ textDecoration: 'none' }}>
            <div style={{ background: 'white', borderRadius: 18, padding: 20, border: '2px solid #C7D2FE', display: 'flex', gap: 16, alignItems: 'center', marginBottom: 28, boxShadow: '0 6px 24px rgba(30,64,175,0.08)' }}>
              <div style={{ fontSize: 40 }}>🧠</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: DARK }}>What is your Brain Skills Score?</div>
                <div style={{ fontSize: 14, color: '#4B5563', marginTop: 4, lineHeight: 1.5 }}>
                  15 quick questions across 5 skills. See your strongest skill and the one to grow, with a free lesson for it.
                </div>
              </div>
              <div style={{ background: SAFFRON, color: DARK, fontWeight: 800, borderRadius: 12, padding: '10px 16px', fontSize: 14, whiteSpace: 'nowrap' }}>Start</div>
            </div>
          </Link>
        )}

        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} style={{ marginBottom: 30 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: section.colour, margin: 0 }}>{section.title}</h2>
              <span style={{ fontSize: 14, color: '#6B7280' }}>{section.blurb}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 12 }}>
              {section.games.map((g) => {
                const inner = (
                  <div style={{ height: '100%', background: 'white', borderRadius: 16, border: '1px solid #E5E7EB', padding: 16, opacity: g.soon ? 0.6 : 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 30 }}>{g.icon}</span>
                      {(g.tag || g.soon) && (
                        <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 20, background: g.soon ? '#F3F4F6' : '#FEF3C7', color: g.soon ? '#6B7280' : '#92400E' }}>
                          {g.soon ? 'Coming soon' : g.tag}
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: DARK }}>{g.name}</div>
                    <div style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.5 }}>{g.line}</div>
                    {!g.soon && <div style={{ marginTop: 'auto', paddingTop: 6, fontSize: 13, fontWeight: 700, color: section.colour }}>Play now →</div>}
                  </div>
                );
                return g.soon
                  ? <div key={g.name}>{inner}</div>
                  : <Link key={g.name} to={g.to} style={{ textDecoration: 'none' }}>{inner}</Link>;
              })}
            </div>
          </section>
        ))}

        <div style={{ background: 'white', borderRadius: 16, border: '1px solid #E5E7EB', padding: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: DARK, marginBottom: 6 }}>Liked the games?</div>
          <div style={{ fontSize: 14, color: '#4B5563', marginBottom: 14, lineHeight: 1.6 }}>
            The same tricks are taught step by step in VedicMindAI: Vedic Maths lessons, Reasoning and Aptitude chapters, Daily Quiz and Battle Mode with friends.
          </div>
          <Link to={user ? '/learn' : '/auth?mode=signup'} style={{ display: 'inline-block', background: DARK, color: 'white', padding: '11px 22px', borderRadius: 12, fontWeight: 700, textDecoration: 'none' }}>
            {user ? 'Go to my lessons' : 'Start learning free'}
          </Link>
        </div>
      </main>

      {!user && <Footer />}
    </div>
  );
}
