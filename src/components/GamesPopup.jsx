import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { isRunningInTWA } from '@/lib/isTWA';

// Invites readers of content pages (blog, tools, about…) to try the free games.
// Rules:
//   - shows only after 8 seconds on the same page, so people can read first
//   - only on the content pages listed below, never on the homepage (which has
//     its own signup pop-up), sign-in, payment, dashboard or the games themselves
//   - never while another VedicMindAI pop-up is open (any element marked data-vm-popup)
//   - never inside the Android app
//   - after "Not now" or "Play", hidden for 3 days; at most once per browser session

const DELAY_MS = 8000;
const SNOOZE_MS = 3 * 24 * 3600 * 1000;
const STORAGE_KEY = 'vm_games_popup_snoozed';
const SESSION_KEY = 'vm_games_popup_seen';

const ALLOWED = [/^\/blog(\/|$)/, /^\/about$/, /^\/reviews$/, /^\/curriculum$/, /^\/tools\//, /^\/sat-math-tricks$/, /^\/vedic-science(\/|$)/, /^\/screenless$/, /^\/life-skills$/, /^\/for-schools$/];

function snoozed() {
  try {
    if (sessionStorage.getItem(SESSION_KEY)) return true;
    const t = Number(localStorage.getItem(STORAGE_KEY) || 0);
    return Date.now() - t < SNOOZE_MS;
  } catch {
    return true;
  }
}

function snooze() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch { /* ignore */ }
}

export default function GamesPopup() {
  const location = useLocation();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    if (!ALLOWED.some((re) => re.test(location.pathname))) return undefined;
    if (isRunningInTWA() || snoozed()) return undefined;
    const id = setTimeout(() => {
      if (document.querySelector('[data-vm-popup]')) return; // another pop-up is showing
      if (snoozed()) return;
      setVisible(true);
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch { /* ignore */ }
    }, DELAY_MS);
    return () => clearTimeout(id);
  }, [location.pathname]);

  if (!visible) return null;

  const close = () => { snooze(); setVisible(false); };
  const play = (to) => { snooze(); setVisible(false); navigate(to); };

  return (
    <div data-vm-popup="games" role="dialog" aria-label="Try our free brain games" style={{
      position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)',
      width: 'min(400px, calc(100vw - 24px))', zIndex: 9997, background: 'white',
      borderRadius: 18, boxShadow: '0 18px 50px rgba(10,22,40,0.28)', overflow: 'hidden',
      animation: 'vmGamesUp 0.35s cubic-bezier(0.34,1.56,0.64,1)', fontFamily: 'var(--font-body, system-ui, sans-serif)',
    }}>
      <style>{'@keyframes vmGamesUp{from{transform:translateX(-50%) translateY(40px);opacity:0}to{transform:translateX(-50%) translateY(0);opacity:1}}'}</style>
      <div style={{ height: 4, background: 'linear-gradient(90deg, #F59E0B, #6366F1, #10B981)' }} />
      <button type="button" onClick={close} aria-label="Close" style={{ position: 'absolute', top: 10, right: 12, background: 'none', border: 'none', fontSize: 18, color: '#9CA3AF', cursor: 'pointer', padding: 4 }}>✕</button>
      <div style={{ padding: '18px 18px 16px' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ fontSize: 36 }}>🧮</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#0A1628' }}>Fancy a 1-minute brain break?</div>
            <div style={{ fontSize: 13, color: '#4B5563', marginTop: 2, lineHeight: 1.45 }}>Free Vedic Maths puzzles, Sudoku and a Brain Skills Check. No sign-up.</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <button type="button" onClick={() => play('/games/daily-puzzle')} style={{ flex: 1, height: 44, borderRadius: 12, border: 'none', background: '#0A1628', color: 'white', fontWeight: 700, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}>
            Play today's puzzle
          </button>
          <button type="button" onClick={() => play('/games')} style={{ height: 44, padding: '0 14px', borderRadius: 12, border: '1px solid #D1D5DB', background: 'white', color: '#0A1628', fontWeight: 600, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}>
            All games
          </button>
        </div>
        <div onClick={close} style={{ textAlign: 'center', marginTop: 8, fontSize: 12, color: '#9CA3AF', cursor: 'pointer' }}>Not now</div>
      </div>
    </div>
  );
}
