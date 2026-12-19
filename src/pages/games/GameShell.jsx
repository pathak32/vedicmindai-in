import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useVedicAuth } from '@/lib/VedicAuthContext';
import { useCanonical } from '@/lib/useCanonical';

export const DARK = '#0A1628';
export const BLUE = '#1E40AF';
export const SAFFRON = '#F59E0B';
export const GREEN = '#10B981';

// Layout for one game page: a slim top bar, a coloured title band and the game.
export default function GameShell({ path, title, docTitle, tagline, accent = BLUE, children }) {
  const { user } = useVedicAuth() || {};
  useCanonical(path);
  useEffect(() => {
    document.title = docTitle || `${title} | Free Brain Games | VedicMindAI`;
  }, [title, docTitle]);

  return (
    <div style={{ minHeight: '100vh', background: '#F5F7FF', fontFamily: 'var(--font-body, system-ui, sans-serif)' }}>
      <div className="vm-game-topbar" style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #E5E7EB' }}>
        <div style={{ maxWidth: 880, margin: '0 auto', height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px' }}>
          <Link to="/games" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: DARK, fontWeight: 700, fontSize: 14 }}>
            <img src="/icons/icon-64.png" alt="" style={{ width: 26, height: 26, borderRadius: 7 }} />
            ← All games
          </Link>
          {user ? (
            <Link to="/dashboard" style={{ fontSize: 13, fontWeight: 600, color: BLUE, textDecoration: 'none' }}>My dashboard</Link>
          ) : (
            <Link to="/auth?mode=signup" style={{ fontSize: 13, fontWeight: 700, color: 'white', background: DARK, padding: '7px 14px', borderRadius: 10, textDecoration: 'none' }}>Sign up free</Link>
          )}
        </div>
      </div>
      <style>{`@media (max-width: 640px) { .vm-game-topbar { display: none; } }`}</style>

      <div style={{ background: `linear-gradient(135deg, ${DARK}, ${accent})`, color: 'white', padding: '26px 16px 22px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(22px, 4vw, 30px)', fontWeight: 800, margin: 0 }}>{title}</h1>
        {tagline && <p style={{ margin: '8px auto 0', maxWidth: 520, fontSize: 14, color: 'rgba(255,255,255,0.78)', lineHeight: 1.5 }}>{tagline}</p>}
      </div>

      <main style={{ maxWidth: 640, margin: '0 auto', padding: '20px 16px 72px' }}>
        {children}
      </main>
    </div>
  );
}

export function Card({ children, style }) {
  return (
    <div style={{ background: 'white', borderRadius: 16, border: '1px solid #E5E7EB', padding: 18, boxShadow: '0 2px 10px rgba(10,22,40,0.04)', ...style }}>
      {children}
    </div>
  );
}

export function Button({ children, onClick, variant = 'dark', disabled, style, type = 'button' }) {
  const look = {
    dark: { background: DARK, color: 'white', border: 'none' },
    saffron: { background: SAFFRON, color: DARK, border: 'none' },
    light: { background: 'white', color: DARK, border: '1px solid #D1D5DB' },
    green: { background: '#25D366', color: 'white', border: 'none' },
  }[variant];
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{
      ...look, borderRadius: 12, padding: '11px 18px', fontSize: 14, fontWeight: 700,
      cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.5 : 1,
      fontFamily: 'inherit', touchAction: 'manipulation', ...style,
    }}>
      {children}
    </button>
  );
}

// Choice chips for level or size pickers.
export function Chips({ options, value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
      {options.map((o) => (
        <button key={o.id} type="button" onClick={() => onChange(o.id)} style={{
          padding: '7px 14px', borderRadius: 20, fontSize: 13, fontWeight: 600, cursor: 'pointer',
          border: value === o.id ? `2px solid ${BLUE}` : '1px solid #D1D5DB',
          background: value === o.id ? '#EEF2FF' : 'white', color: value === o.id ? BLUE : '#374151',
          fontFamily: 'inherit',
        }}>{o.label}</button>
      ))}
    </div>
  );
}

// Opens WhatsApp with a ready message, or the phone's share sheet.
export function ShareButton({ text, label = 'Share on WhatsApp' }) {
  const href = `https://wa.me/?text=${encodeURIComponent(text)}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      background: '#25D366', color: 'white', borderRadius: 12, padding: '11px 18px',
      fontSize: 14, fontWeight: 700, textDecoration: 'none',
    }}>
      {label}
    </a>
  );
}

// Shown under a finished game to visitors who aren't signed in.
export function SignupNudge({ line = 'Create a free account to save your streaks and scores across devices.' }) {
  const { user } = useVedicAuth() || {};
  if (user) {
    return (
      <Card style={{ marginTop: 16, textAlign: 'center', background: '#F0F4FF' }}>
        <div style={{ fontSize: 14, color: DARK, marginBottom: 10 }}>Want to get faster? Today's lessons are waiting.</div>
        <Link to="/learn" style={{ color: BLUE, fontWeight: 700, fontSize: 14 }}>Go to my lessons →</Link>
      </Card>
    );
  }
  return (
    <Card style={{ marginTop: 16, textAlign: 'center', background: '#FFFBEB', borderColor: '#FDE68A' }}>
      <div style={{ fontSize: 14, color: DARK, marginBottom: 12, lineHeight: 1.5 }}>{line}</div>
      <Link to="/auth?mode=signup" style={{ display: 'inline-block', background: DARK, color: 'white', padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
        Sign up free
      </Link>
    </Card>
  );
}

export function MoreGames({ exclude }) {
  const list = [
    { to: '/games/daily-puzzle', icon: '🧮', name: 'Daily Vedic Puzzle' },
    { to: '/games/speed-round', icon: '⚡', name: '60-second Speed Round' },
    { to: '/games/make-the-target', icon: '🎯', name: 'Make the Target' },
    { to: '/games/sudoku', icon: '🔢', name: 'Sudoku' },
    { to: '/games/memory-match', icon: '🃏', name: 'Memory Match' },
    { to: '/games/brain-skills-check', icon: '🧠', name: 'Brain Skills Check' },
  ].filter((g) => g.to !== exclude).slice(0, 3);
  return (
    <div style={{ marginTop: 22 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#6B7280', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Play next</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
        {list.map((g) => (
          <Link key={g.to} to={g.to} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'white', border: '1px solid #E5E7EB', borderRadius: 12, padding: '12px 14px', textDecoration: 'none', color: DARK, fontWeight: 600, fontSize: 14 }}>
            <span style={{ fontSize: 22 }}>{g.icon}</span>{g.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
