// Share pictures for "win moments": a finished lesson, today's daily quiz, a new
// account, a games result. Each win becomes a branded 1080 × 1920 picture that
// fits a WhatsApp or Instagram status, where people can add their own music.
//
// A win looks like:
//   {
//     id: 'lesson-l1_08',            // used in the file name
//     kicker: 'LESSON COMPLETE',      // small saffron line at the top
//     big: '90', bigSuffix: '%',      // the large number (optional)
//     headline: 'I started learning Vedic Maths', // large words when there is no number
//     pill: 'Level 1',                // saffron pill under the number (optional)
//     cardTitle: 'Multiplication by 11 and 12',   // white card (optional)
//     cardLines: ['9 of 10 correct'],
//     cta: 'Learn Vedic Maths free',  // line near the bottom
//     ctaSub: 'Fun, fast and in Hindi or English',
//     urlLabel: 'vedicmindai.in',
//     text: 'caption sent with the picture and on WhatsApp',
//     url: 'https://www.vedicmindai.in', // link for Facebook, LinkedIn and X
//     xText: 'shorter line for X',
//   }

const W = 1080;
const H = 1920;
const FONT = '"DM Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const DARK = '#0A1628';
const SAFFRON = '#F59E0B';

export const SITE = 'https://www.vedicmindai.in';

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function fontsReady() {
  try {
    if (document.fonts?.load) {
      await Promise.race([
        Promise.all([document.fonts.load(`800 100px ${FONT}`), document.fonts.load(`500 40px ${FONT}`)]),
        new Promise((r) => setTimeout(r, 1500)),
      ]);
    }
  } catch { /* fall back to the system font */ }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, { size, weight = 700, color = 'white', align = 'center', spacing = 0 }) {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${spacing}px`;
  ctx.fillText(str, x, y);
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
}

// Splits words into lines that fit maxW at the current font. Long single words stay whole.
function wrap(ctx, str, maxW, maxLines) {
  const words = String(str || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const w of words) {
    const tryLine = line ? `${line} ${w}` : w;
    if (ctx.measureText(tryLine).width <= maxW || !line) {
      line = tryLine;
    } else {
      lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (last.length > 1 && ctx.measureText(`${last}…`).width > maxW) last = last.slice(0, -1);
    kept[maxLines - 1] = `${last.trim()}…`;
    return kept;
  }
  return lines;
}

export async function drawWinImage(win) {
  await fontsReady();
  const logo = await loadImage('/icons/icon-512.png');

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, W * 0.4, H);
  bg.addColorStop(0, DARK);
  bg.addColorStop(0.55, '#1E3A8A');
  bg.addColorStop(1, '#4338CA');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W / 2, 560, 40, W / 2, 560, 500);
  glow.addColorStop(0, 'rgba(245,158,11,0.28)');
  glow.addColorStop(1, 'rgba(245,158,11,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 100, W, 1100);

  // Brand
  const brandY = 150;
  ctx.font = `800 58px ${FONT}`;
  const brandW = ctx.measureText('VedicMindAI').width;
  const logoSize = 96;
  const startX = (W - (logoSize + 24 + brandW)) / 2;
  if (logo) {
    ctx.save();
    roundRect(ctx, startX, brandY - 72, logoSize, logoSize, 24);
    ctx.clip();
    ctx.drawImage(logo, startX, brandY - 72, logoSize, logoSize);
    ctx.restore();
  }
  text(ctx, 'VedicMindAI', logo ? startX + logoSize + 24 : W / 2, brandY, { size: 58, weight: 800, align: logo ? 'left' : 'center' });

  // Kicker
  if (win.kicker) text(ctx, win.kicker, W / 2, 320, { size: 40, weight: 800, color: SAFFRON, spacing: 6 });

  // Big number, or a large headline when there is no number
  let y = 610;
  if (win.big != null && win.big !== '') {
    const bigStr = String(win.big);
    let size = 300;
    ctx.font = `800 ${size}px ${FONT}`;
    while (ctx.measureText(bigStr).width > W - 320 && size > 160) { size -= 20; ctx.font = `800 ${size}px ${FONT}`; }
    const bigW = ctx.measureText(bigStr).width;
    const suffix = win.bigSuffix || '';
    ctx.font = `600 96px ${FONT}`;
    const sufW = suffix ? ctx.measureText(suffix).width + 8 : 0;
    const sx = (W - bigW - sufW) / 2;
    text(ctx, bigStr, sx, y, { size, weight: 800, align: 'left' });
    if (suffix) text(ctx, suffix, sx + bigW + 8, y, { size: 96, weight: 600, color: 'rgba(255,255,255,0.6)', align: 'left' });
  } else if (win.headline) {
    ctx.font = `800 104px ${FONT}`;
    const lines = wrap(ctx, win.headline, W - 160, 3);
    const lh = 122;
    const top = lines.length === 1 ? 500 : 460;
    lines.forEach((l, i) => text(ctx, l, W / 2, top + i * lh, { size: 104, weight: 800 }));
    y = top + (lines.length - 1) * lh + 30;
  }

  // Pill
  let afterPill = y + 50;
  if (win.pill) {
    ctx.font = `800 44px ${FONT}`;
    let pill = win.pill;
    while (ctx.measureText(pill).width > W - 280 && pill.length > 4) pill = pill.slice(0, -2);
    if (pill !== win.pill) pill = `${pill.trim()}…`;
    const pillW = ctx.measureText(pill).width + 80;
    roundRect(ctx, (W - pillW) / 2, y + 50, pillW, 84, 42);
    ctx.fillStyle = SAFFRON;
    ctx.fill();
    text(ctx, pill, W / 2, y + 107, { size: 44, weight: 800, color: DARK });
    afterPill = y + 134;
  }

  // White card
  if (win.cardTitle || (win.cardLines && win.cardLines.length)) {
    const cardX = 80;
    const cardW = W - 160;
    const padX = cardX + 56;
    const innerW = cardW - 112;
    ctx.font = `800 54px ${FONT}`;
    const titleLines = win.cardTitle ? wrap(ctx, win.cardTitle, innerW, 3) : [];
    const body = (win.cardLines || []).slice(0, 3);
    const cardH = 70 + titleLines.length * 68 + (titleLines.length && body.length ? 24 : 0) + body.length * 60 + 50;
    // Centre the card in the space between the pill and the call to action.
    const spaceTop = Math.max(afterPill + 70, 800);
    const spaceBottom = H - 340;
    const cardY = Math.max(spaceTop, spaceTop + (spaceBottom - spaceTop - cardH) / 2);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.25)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 12;
    roundRect(ctx, cardX, cardY, cardW, cardH, 40);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.restore();
    let cy = cardY + 100;
    titleLines.forEach((l) => { text(ctx, l, padX, cy, { size: 54, weight: 800, color: DARK, align: 'left' }); cy += 68; });
    if (titleLines.length && body.length) cy += 24;
    body.forEach((l, i) => {
      text(ctx, l, padX, cy, { size: 40, weight: i === 0 ? 700 : 600, color: i === 0 ? '#16A34A' : '#4B5563', align: 'left' });
      cy += 60;
    });
  }

  // Call to action
  text(ctx, win.cta || 'Join me on VedicMindAI', W / 2, H - 230, { size: 64, weight: 800 });
  if (win.ctaSub) text(ctx, win.ctaSub, W / 2, H - 160, { size: 38, weight: 500, color: 'rgba(255,255,255,0.75)' });
  const urlLabel = win.urlLabel || 'vedicmindai.in';
  ctx.font = `800 44px ${FONT}`;
  const urlW = ctx.measureText(urlLabel).width + 80;
  roundRect(ctx, (W - urlW) / 2, H - 120, urlW, 80, 40);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fill();
  text(ctx, urlLabel, W / 2, H - 65, { size: 44, weight: 800, color: SAFFRON });

  return canvas;
}

export async function makeWinFile(win) {
  const canvas = await drawWinImage(win);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) return null;
  const safe = String(win.id || 'win').replace(/[^a-z0-9_-]+/gi, '-').toLowerCase();
  const file = new File([blob], `vedicmindai-${safe}.png`, { type: 'image/png' });
  return { file, url: URL.createObjectURL(blob) };
}

export function canShareFiles(file) {
  try {
    return !!(file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] }));
  } catch {
    return false;
  }
}

// Opens the phone's share sheet with the picture and caption.
// Returns 'shared', 'cancelled' or 'unsupported'.
export async function shareWinImage(win, file) {
  if (canShareFiles(file)) {
    try {
      await navigator.share({ files: [file], text: win.text });
      return 'shared';
    } catch (e) {
      if (e && e.name === 'AbortError') return 'cancelled';
    }
  }
  return 'unsupported';
}

export function downloadImage(url, name) {
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

// Links that open each network's own post screen. Facebook and LinkedIn take only
// a link from a website; X takes a line of text plus the link.
export function socialLinks(win) {
  const url = win.url || SITE;
  return [
    { id: 'whatsapp', label: 'WhatsApp', bg: '#25D366', href: `https://wa.me/?text=${encodeURIComponent(win.text || url)}` },
    { id: 'facebook', label: 'Facebook', bg: '#1877F2', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { id: 'linkedin', label: 'LinkedIn', bg: '#0A66C2', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { id: 'x', label: 'X', bg: '#111827', href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(win.xText || win.text || '')}&url=${encodeURIComponent(url)}` },
  ];
}

// The "share your win" pop-up shows at most once a day on this device,
// across every kind of win.
const POPUP_DAY_KEY = 'vm_share_popup_day';

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function winPopupDueToday() {
  try { return localStorage.getItem(POPUP_DAY_KEY) !== todayKey(); } catch { return false; }
}

export function markWinPopupShown() {
  try { localStorage.setItem(POPUP_DAY_KEY, todayKey()); } catch { /* ignore */ }
}

function plainTitle(t) {
  if (!t) return '';
  return typeof t === 'string' ? t : (t.en || t.hi || '');
}

// The share picture and caption for a passed Reasoning or Aptitude chapter quiz.
export function chapterWin({ subject, id, title, level, correct, total, pct }) {
  const name = plainTitle(title) || `a ${subject} chapter`;
  return {
    id: `${subject.toLowerCase()}-${id}`,
    kicker: 'CHAPTER COMPLETE',
    big: String(pct),
    bigSuffix: '%',
    pill: level ? `${subject} · Level ${level}` : subject,
    cardTitle: name,
    cardLines: [`${correct} of ${total} correct`],
    cta: 'Sharpen your brain with me',
    ctaSub: 'Free Reasoning, Aptitude and Vedic Maths',
    urlLabel: 'vedicmindai.in',
    text: `I just completed the ${subject} chapter "${name}" on VedicMindAI with ${pct}%! 🧠 Try it free: ${SITE}`,
    xText: `I just completed the ${subject} chapter "${name}" on VedicMindAI with ${pct}%! 🧠 Try it free:`,
    url: SITE,
  };
}
