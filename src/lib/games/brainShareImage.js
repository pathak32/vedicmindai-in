// Draws a branded picture of a Brain Skills Check result, sized for a phone
// status (1080 × 1920), and shares it through the phone's share sheet.
// A picture (not just text) is what lets people post it as a WhatsApp or
// Instagram status and add their own music there.

import { brainShareText } from './brainSkills';

const W = 1080;
const H = 1920;
const FONT = '"DM Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const DARK = '#0A1628';
const SAFFRON = '#F59E0B';
const GREEN = '#22C55E';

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

export async function drawBrainShareImage(report) {
  await fontsReady();
  const logo = await loadImage('/icons/icon-512.png');

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Background
  const bg = ctx.createLinearGradient(0, 0, W * 0.4, H);
  bg.addColorStop(0, DARK);
  bg.addColorStop(0.55, '#1E3A8A');
  bg.addColorStop(1, '#4338CA');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft glow behind the score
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

  // Score
  text(ctx, 'MY BRAIN SKILLS SCORE', W / 2, 320, { size: 40, weight: 800, color: SAFFRON, spacing: 6 });
  ctx.font = `800 300px ${FONT}`;
  const scoreStr = String(report.total);
  const scoreW = ctx.measureText(scoreStr).width;
  ctx.font = `600 96px ${FONT}`;
  const outOfW = ctx.measureText('/100').width;
  const sx = (W - scoreW - outOfW - 8) / 2;
  text(ctx, scoreStr, sx, 610, { size: 300, weight: 800, align: 'left' });
  text(ctx, '/100', sx + scoreW + 8, 610, { size: 96, weight: 600, color: 'rgba(255,255,255,0.6)', align: 'left' });

  // Band pill
  ctx.font = `800 44px ${FONT}`;
  const bandW = ctx.measureText(report.band).width + 80;
  roundRect(ctx, (W - bandW) / 2, 660, bandW, 84, 42);
  ctx.fillStyle = SAFFRON;
  ctx.fill();
  text(ctx, report.band, W / 2, 717, { size: 44, weight: 800, color: DARK });

  // White card: skill bars, or top skill and skill to grow for older saved results
  const cardX = 80;
  const cardY = 800;
  const cardW = W - 160;
  const cardH = report.skills ? 640 : 400;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.25)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 12;
  roundRect(ctx, cardX, cardY, cardW, cardH, 40);
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.restore();

  const padX = cardX + 56;
  const innerW = cardW - 112;
  if (report.skills) {
    let y = cardY + 92;
    for (const s of report.skills) {
      const colour = s.id === report.top.id ? '#16A34A' : s.id === report.grow.id ? SAFFRON : '#1E40AF';
      text(ctx, s.name, padX, y, { size: 38, weight: 700, color: DARK, align: 'left' });
      text(ctx, String(s.score), padX + innerW, y, { size: 38, weight: 800, color: DARK, align: 'right' });
      roundRect(ctx, padX, y + 22, innerW, 22, 11);
      ctx.fillStyle = '#E5E7EB';
      ctx.fill();
      const fill = Math.max(22, (innerW * Math.max(0, Math.min(100, s.score))) / 100);
      roundRect(ctx, padX, y + 22, fill, 22, 11);
      ctx.fillStyle = colour;
      ctx.fill();
      y += 112;
    }
  } else {
    text(ctx, 'Top skill', padX, cardY + 110, { size: 34, weight: 600, color: '#6B7280', align: 'left' });
    text(ctx, report.top.name, padX, cardY + 168, { size: 50, weight: 800, color: '#16A34A', align: 'left' });
    text(ctx, 'Skill to grow', padX, cardY + 270, { size: 34, weight: 600, color: '#6B7280', align: 'left' });
    text(ctx, report.grow.name, padX, cardY + 328, { size: 50, weight: 800, color: '#B45309', align: 'left' });
  }

  // Top skill line under the card (only needed when the bars are shown)
  if (report.skills) {
    text(ctx, `Top skill: ${report.top.name}`, W / 2, cardY + cardH + 90, { size: 44, weight: 700, color: GREEN });
  }

  // Call to action
  text(ctx, 'Can you beat my score?', W / 2, H - 230, { size: 64, weight: 800 });
  text(ctx, 'Free brain test · No sign-up', W / 2, H - 160, { size: 38, weight: 500, color: 'rgba(255,255,255,0.75)' });
  ctx.font = `800 44px ${FONT}`;
  const url = 'vedicmindai.in/games';
  const urlW = ctx.measureText(url).width + 80;
  roundRect(ctx, (W - urlW) / 2, H - 120, urlW, 80, 40);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fill();
  text(ctx, url, W / 2, H - 65, { size: 44, weight: 800, color: SAFFRON });

  return canvas;
}

export async function makeBrainShareFile(report) {
  const canvas = await drawBrainShareImage(report);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) return null;
  const file = new File([blob], `vedicmindai-brain-score-${report.total}.png`, { type: 'image/png' });
  return { file, url: URL.createObjectURL(blob) };
}

export function canShareFiles(file) {
  try {
    return !!(file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] }));
  } catch {
    return false;
  }
}

// Opens the phone's share sheet with the picture and the text (WhatsApp shows the
// text as the caption). Returns 'shared', 'cancelled' or 'unsupported'.
export async function shareBrainImage(report, file) {
  const text = brainShareText(report);
  if (canShareFiles(file)) {
    try {
      await navigator.share({ files: [file], text });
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
