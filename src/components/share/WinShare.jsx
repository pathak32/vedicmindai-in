import React, { useEffect, useState } from 'react';
import { makeWinFile, shareWinImage, canShareFiles, downloadImage, socialLinks, winPopupDueToday, markWinPopupShown } from '@/lib/share/winShare';

const DARK = '#0A1628';

// The same win is often shown twice on one screen (inline panel and pop-up), so
// the picture is made once and kept for the last few wins.
const cache = new Map();
function getWinFile(win, maker) {
  const key = JSON.stringify(win);
  if (!cache.has(key)) {
    cache.set(key, (maker ? maker() : makeWinFile(win)).catch(() => null));
    if (cache.size > 4) cache.delete(cache.keys().next().value);
  }
  return cache.get(key);
}

// Makes the picture ahead of the tap, so the share sheet opens at once.
// maker: optional function that returns the picture (used by the Brain Skills Check,
// which has its own picture).
export function useWinShareFile(win, maker) {
  const [made, setMade] = useState(null);
  const key = win ? JSON.stringify(win) : '';
  useEffect(() => {
    if (!win) return undefined;
    let alive = true;
    getWinFile(win, maker).then((m) => { if (alive && m) setMade(m); });
    return () => { alive = false; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return made;
}

function useShareAction(win, made) {
  const [note, setNote] = useState('');
  const onShare = async () => {
    if (!made) return;
    const result = await shareWinImage(win, made.file);
    if (result === 'unsupported') {
      downloadImage(made.url, made.file.name);
      setNote('The picture is saved to your downloads. Post it from your gallery, and use the WhatsApp button for the link.');
    } else if (result === 'shared') {
      setNote('');
    }
  };
  return { onShare, note };
}

function NetworkLinks({ win, dark, extra = [] }) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      {[...socialLinks(win), ...extra].map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" style={{
          background: l.bg, color: 'white', borderRadius: 10, padding: '8px 14px', fontSize: 13, fontWeight: 700,
          textDecoration: 'none', border: dark ? '1px solid rgba(255,255,255,0.15)' : 'none',
        }}>{l.label}</a>
      ))}
    </div>
  );
}

function ShareMainButton({ made, onShare, label }) {
  const canShare = canShareFiles(made?.file);
  return (
    <button type="button" onClick={onShare} disabled={!made} style={{
      minHeight: 46, padding: '0 18px', borderRadius: 12, border: 'none', background: '#F59E0B', color: DARK,
      fontWeight: 800, fontSize: 15, cursor: made ? 'pointer' : 'default', opacity: made ? 1 : 0.7,
      fontFamily: 'inherit', touchAction: 'manipulation',
    }}>
      {made ? (canShare ? `📤 ${label || 'Share as picture'}` : '⬇️ Save the picture') : 'Making your picture…'}
    </button>
  );
}

// Picture preview, a big share button and the WhatsApp, Facebook, LinkedIn and X links.
// dark: true for dark screens (sign-up), false for light cards.
export function WinSharePanel({ win, dark = false, title = 'Share your win', extra, style }) {
  const made = useWinShareFile(win);
  const { onShare, note } = useShareAction(win, made);
  const fg = dark ? 'white' : DARK;
  const sub = dark ? 'rgba(255,255,255,0.75)' : '#4B5563';
  return (
    <div style={{
      background: dark ? 'rgba(255,255,255,0.06)' : 'white', border: dark ? '1px solid rgba(255,255,255,0.12)' : '1px solid #E5E7EB',
      borderRadius: 16, padding: 16, textAlign: 'left', fontFamily: 'var(--font-body, inherit)', ...style,
    }}>
      <div style={{ fontSize: 16, fontWeight: 800, color: fg, marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: 13, color: sub, lineHeight: 1.55, marginBottom: 12 }}>
        Share it as a picture and pick <b>My status</b> in WhatsApp. Tap the music note there to add a song.
      </div>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ width: 72, height: 128, borderRadius: 10, overflow: 'hidden', background: '#E0E7FF', flexShrink: 0, boxShadow: '0 4px 14px rgba(10,22,40,0.18)' }}>
          {made && <img src={made.url} alt="Your share picture" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
        </div>
        <div style={{ display: 'grid', gap: 10, flex: '1 1 180px' }}>
          <ShareMainButton made={made} onShare={onShare} />
          <NetworkLinks win={win} dark={dark} extra={extra} />
        </div>
      </div>
      {note && <div style={{ marginTop: 10, fontSize: 13, color: dark ? '#6EE7B7' : '#166534', lineHeight: 1.5 }}>{note}</div>}
    </div>
  );
}

// "Share your win" pop-up. Shows at most once a day on this device, across all
// wins, a moment after the win appears. It never opens on top of another
// VedicMindAI pop-up (anything marked data-vm-popup) and closes with one tap.
export function WinSharePopup({ win, delay = 1800, enabled = true, maker }) {
  const [visible, setVisible] = useState(false);
  const made = useWinShareFile(enabled ? win : null, maker);
  const { onShare, note } = useShareAction(win, made);

  useEffect(() => {
    if (!enabled || !win || !winPopupDueToday()) return undefined;
    const id = setTimeout(() => {
      if (document.querySelector('[data-vm-popup]')) return;
      if (!winPopupDueToday()) return;
      markWinPopupShown();
      setVisible(true);
    }, delay);
    return () => clearTimeout(id);
  }, [enabled]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!visible) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setVisible(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible]);

  if (!visible) return null;
  const close = () => setVisible(false);

  return (
    <div data-vm-popup="share-win" style={{ position: 'fixed', inset: 0, zIndex: 9998, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
      <div onClick={close} style={{ position: 'absolute', inset: 0, background: 'rgba(10,22,40,0.45)' }} />
      <div role="dialog" aria-label="Share your win" style={{
        position: 'relative', width: 'min(440px, 100vw)', background: 'white', borderRadius: '20px 20px 0 0',
        padding: '18px 18px calc(16px + env(safe-area-inset-bottom, 0px))', boxShadow: '0 -12px 40px rgba(10,22,40,0.25)',
        fontFamily: 'var(--font-body, system-ui, sans-serif)', animation: 'vmWinUp 0.3s cubic-bezier(0.34,1.56,0.64,1)',
      }}>
        <style>{'@keyframes vmWinUp{from{transform:translateY(60px);opacity:0}to{transform:translateY(0);opacity:1}}'}</style>
        <button type="button" onClick={close} aria-label="Close" style={{ position: 'absolute', top: 10, right: 12, background: 'none', border: 'none', fontSize: 18, color: '#9CA3AF', cursor: 'pointer', padding: 6 }}>✕</button>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
          <div style={{ width: 66, height: 117, borderRadius: 10, overflow: 'hidden', background: '#E0E7FF', flexShrink: 0, boxShadow: '0 4px 14px rgba(10,22,40,0.18)' }}>
            {made && <img src={made.url} alt="Your share picture" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
          </div>
          <div style={{ paddingRight: 18 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: DARK }}>Share your win 🎉</div>
            <div style={{ fontSize: 13, color: '#4B5563', marginTop: 4, lineHeight: 1.5 }}>
              Let your friends see you're learning on VedicMindAI. Post it as your WhatsApp status and add a song.
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          <ShareMainButton made={made} onShare={onShare} label="Share as picture" />
          <NetworkLinks win={win} />
        </div>
        {note && <div style={{ marginTop: 10, fontSize: 13, color: '#166534', lineHeight: 1.5 }}>{note}</div>}
        <div onClick={close} style={{ textAlign: 'center', marginTop: 12, fontSize: 13, color: '#9CA3AF', cursor: 'pointer' }}>Not now</div>
      </div>
    </div>
  );
}
