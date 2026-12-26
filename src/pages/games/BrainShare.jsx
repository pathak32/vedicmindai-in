import React, { useEffect, useState } from 'react';
import { brainShareText } from '@/lib/games/brainSkills';
import { makeBrainShareFile, shareBrainImage, canShareFiles, downloadImage } from '@/lib/games/brainShareImage';
import { getSoundMuted, setSoundMuted } from '@/lib/games/gameStorage';
import { playResultJingle, unlockResultSound } from '@/lib/games/resultSound';
import { Button, ShareButton, DARK } from './GameShell';

// Makes the result picture once, ahead of the tap, so the share sheet opens at once.
export function useBrainShareFile(report) {
  const [made, setMade] = useState(null);
  useEffect(() => {
    if (!report) return undefined;
    let alive = true;
    let url = null;
    makeBrainShareFile(report).then((m) => {
      if (!m) return;
      url = m.url;
      if (alive) setMade(m); else URL.revokeObjectURL(m.url);
    }).catch(() => {});
    return () => { alive = false; if (url) URL.revokeObjectURL(url); };
  }, [report]);
  return made;
}

// The picture preview plus the share buttons, used on the result screen.
export function BrainSharePanel({ report }) {
  const made = useBrainShareFile(report);
  const [note, setNote] = useState('');
  const canShare = canShareFiles(made?.file);

  const onShare = async () => {
    if (!made) return;
    const result = await shareBrainImage(report, made.file);
    if (result === 'unsupported') {
      downloadImage(made.url, made.file.name);
      setNote('The picture is saved to your downloads. Post it from your gallery, and use the WhatsApp button for the link.');
    } else if (result === 'shared') {
      setNote('');
    }
  };

  return (
    <div>
      <div style={{ fontSize: 15, fontWeight: 800, color: DARK, marginBottom: 4 }}>Share your result</div>
      <div style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.6, marginBottom: 12 }}>
        Share it as a picture, then pick <b>My status</b> in WhatsApp. On the status screen, tap the music note at the top to add a song.
      </div>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ width: 90, height: 160, borderRadius: 10, overflow: 'hidden', background: '#E0E7FF', flexShrink: 0, boxShadow: '0 4px 14px rgba(10,22,40,0.15)' }}>
          {made && <img src={made.url} alt={`Brain Skills Score ${report.total} out of 100`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
        </div>
        <div style={{ display: 'grid', gap: 10, flex: '1 1 180px' }}>
          <Button variant="saffron" onClick={onShare} disabled={!made}>
            {made ? (canShare ? '📤 Share as picture' : '⬇️ Save the picture') : 'Making your picture…'}
          </Button>
          <ShareButton text={brainShareText(report)} label="Send the link on WhatsApp" />
        </div>
      </div>
      <SocialLinks report={report} />
      {note && <div style={{ marginTop: 10, fontSize: 13, color: '#166534', lineHeight: 1.5 }}>{note}</div>}
    </div>
  );
}

const CHECK_URL = 'https://www.vedicmindai.in/games/brain-skills-check';

// Facebook, LinkedIn and X take a link, not a picture, from a website. The post
// opens in that network for the person to check and post themselves.
function SocialLinks({ report }) {
  const line = `I scored ${report.total}/100 on the VedicMindAI Brain Skills Check. My top skill: ${report.top.name}. Can you beat it?`;
  const links = [
    { label: 'Facebook', bg: '#1877F2', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(CHECK_URL)}` },
    { label: 'LinkedIn', bg: '#0A66C2', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(CHECK_URL)}` },
    { label: 'X', bg: '#111827', href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(line)}&url=${encodeURIComponent(CHECK_URL)}` },
  ];
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginTop: 12 }}>
      <span style={{ fontSize: 13, color: '#6B7280' }}>Also post on</span>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" style={{
          background: l.bg, color: 'white', borderRadius: 10, padding: '7px 14px', fontSize: 13, fontWeight: 700, textDecoration: 'none',
        }}>{l.label}</a>
      ))}
    </div>
  );
}

// A compact share button for the saved-score card on the Games page.
export function BrainShareButton({ report, style }) {
  const made = useBrainShareFile(report);
  const onShare = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!made) return;
    const result = await shareBrainImage(report, made.file);
    if (result === 'unsupported') downloadImage(made.url, made.file.name);
  };
  return (
    <button type="button" onClick={onShare} disabled={!made} style={{
      background: '#25D366', color: 'white', border: 'none', borderRadius: 12, padding: '10px 16px',
      fontSize: 14, fontWeight: 800, cursor: made ? 'pointer' : 'default', opacity: made ? 1 : 0.6,
      fontFamily: 'inherit', touchAction: 'manipulation', whiteSpace: 'nowrap', ...style,
    }}>
      📤 Share
    </button>
  );
}

// Sound on/off for the result jingle. The choice is remembered on this device.
export function SoundToggle() {
  const [muted, setMuted] = useState(() => getSoundMuted());
  const toggle = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) { unlockResultSound(); playResultJingle({ force: true }); }
  };
  return (
    <button type="button" onClick={toggle} aria-pressed={!muted} aria-label={muted ? 'Turn result sound on' : 'Turn result sound off'} style={{
      background: 'white', border: '1px solid #D1D5DB', borderRadius: 20, padding: '5px 12px',
      fontSize: 13, fontWeight: 600, color: '#374151', cursor: 'pointer', fontFamily: 'inherit', touchAction: 'manipulation',
    }}>
      {muted ? '🔇 Sound off' : '🔊 Sound on'}
    </button>
  );
}
