import { getThemeById } from '../data/content';
import type { WishPayload } from './wishEncoding';

function isMostlyRtl(text: string): boolean {
  const rtlMatches = text.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g);
  const latinMatches = text.match(/[A-Za-z]/g);
  const rtlCount = rtlMatches ? rtlMatches.length : 0;
  const latinCount = latinMatches ? latinMatches.length : 0;
  return rtlCount > 0 && rtlCount >= latinCount;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const paragraphs = text.split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      if (lines.length < maxLines) lines.push('');
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
        if (lines.length >= maxLines) break;
      }
    }
    if (lines.length < maxLines) {
      lines.push(current);
    }
    if (lines.length >= maxLines) break;
  }

  return lines.slice(0, maxLines);
}

export function downloadWishCardPng(payload: WishPayload): void {
  const theme = getThemeById(payload.theme);
  const width = 1200;
  const height = 750;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Sky background gradient
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, theme.bgGradient[0]);
  bg.addColorStop(0.55, theme.bgGradient[1]);
  bg.addColorStop(1, theme.bgGradient[2]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // 2. Soft aurora ribbons
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const a1 = ctx.createRadialGradient(width * 0.25, height * 0.2, 40, width * 0.25, height * 0.2, 500);
  a1.addColorStop(0, theme.auroraOne);
  a1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = a1;
  ctx.fillRect(0, 0, width, height);

  const a2 = ctx.createRadialGradient(width * 0.72, height * 0.26, 40, width * 0.72, height * 0.26, 480);
  a2.addColorStop(0, theme.auroraTwo);
  a2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = a2;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  // 3. Deterministic starfield
  for (let i = 0; i < 68; i++) {
    const sx = ((i * 197 + 41) % (width - 80)) + 40;
    const sy = ((i * 131 + 29) % (height - 220)) + 30;
    const sr = (i % 5 === 0 ? 2.4 : i % 3 === 0 ? 1.6 : 1.0);
    ctx.fillStyle = `rgba(255, 248, 224, ${0.28 + ((i * 17) % 60) / 100})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Full glowing moon
  const moonX = width - 175;
  const moonY = 140;
  const halo = ctx.createRadialGradient(moonX, moonY, 32, moonX, moonY, 130);
  halo.addColorStop(0, 'rgba(255, 242, 200, 0.32)');
  halo.addColorStop(1, 'rgba(255, 242, 200, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 130, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = theme.moonColor;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 44, 0, Math.PI * 2);
  ctx.fill();

  // 5. Floating decorative lanterns
  const drawLantern = (x: number, y: number, scale: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    const lGlow = ctx.createRadialGradient(0, 0, 4, 0, 0, 48);
    lGlow.addColorStop(0, 'rgba(255, 210, 110, 0.45)');
    lGlow.addColorStop(1, 'rgba(255, 180, 90, 0)');
    ctx.fillStyle = lGlow;
    ctx.beginPath();
    ctx.arc(0, 0, 48, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffcb6b';
    ctx.beginPath();
    ctx.roundRect(-14, -20, 28, 36, 9);
    ctx.fill();
    ctx.fillStyle = '#fff3cc';
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  drawLantern(120, 155, 1.05);
  drawLantern(205, 235, 0.68);
  drawLantern(width - 105, 310, 0.72);

  // 6. Subtle skyline silhouette along bottom
  ctx.fillStyle = theme.cityColor;
  const buildings = [
    [0, 56, 120], [56, 90, 95], [146, 60, 145], [206, 85, 88],
    [291, 110, 118], [401, 70, 76], [471, 95, 102], [566, 80, 82],
    [646, 105, 112], [751, 72, 92], [823, 98, 134], [921, 75, 86],
    [996, 88, 110], [1084, 116, 96],
  ];
  for (const [bx, bw, bh] of buildings) {
    ctx.fillRect(bx, height - bh, bw + 1, bh);
    // Tiny warm windows
    ctx.fillStyle = theme.windowColor;
    ctx.globalAlpha = 0.45;
    for (let wy = height - bh + 18; wy < height - 24; wy += 24) {
      for (let wx = bx + 14; wx < bx + bw - 14; wx += 22) {
        if ((wx + wy) % 3 !== 0) {
          ctx.fillRect(wx, wy, 6, 9);
        }
      }
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = theme.cityColor;
  }

  // 7. Inner hairline celebration frame
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(42, 42, width - 84, height - 84, 24);
  ctx.stroke();

  // 8. Typography content
  const safeRecipient = payload.recipient.trim() || 'Dear Friend';
  const safeSender = payload.sender.trim() || 'Someone Special';
  const safeMessage = payload.message.trim() || 'Wishing you a magical, peaceful, and joyful 2027!';

  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('WISHORA', width / 2, 128);

  ctx.fillStyle = theme.textPrimary;
  ctx.font = '700 64px "Fraunces", Georgia, serif';
  ctx.fillText('Happy New Year 2027', width / 2, 206);

  // Subtle decorative divider line
  ctx.strokeStyle = theme.accent;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 90, 236);
  ctx.lineTo(width / 2 + 90, 236);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Recipient
  ctx.direction = isMostlyRtl(safeRecipient) ? 'rtl' : 'ltr';
  ctx.fillStyle = theme.accent;
  ctx.font = '600 30px "Fraunces", Georgia, "Noto Nastaliq Urdu", sans-serif';
  ctx.fillText(`For ${safeRecipient}`, width / 2, 294);

  // Message
  const msgRtl = isMostlyRtl(safeMessage);
  ctx.direction = msgRtl ? 'rtl' : 'ltr';
  ctx.fillStyle = theme.textPrimary;
  ctx.font = msgRtl
    ? '400 31px "Noto Nastaliq Urdu", "Plus Jakarta Sans", sans-serif'
    : '400 30px "Plus Jakarta Sans", system-ui, sans-serif';

  const lines = wrapText(ctx, safeMessage, 820, 5);
  const lineHeight = msgRtl ? 62 : 48;
  const startY = 390 - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, index) => {
    ctx.fillText(line, width / 2, startY + index * lineHeight);
  });

  // Sender
  ctx.direction = isMostlyRtl(safeSender) ? 'rtl' : 'ltr';
  ctx.fillStyle = theme.textMuted;
  ctx.font = '500 24px "Plus Jakarta Sans", "Noto Nastaliq Urdu", system-ui, sans-serif';
  ctx.fillText(`With warm wishes, ${safeSender}`, width / 2, 578);

  // Quiet bottom signature
  ctx.direction = 'ltr';
  ctx.fillStyle = theme.textMuted;
  ctx.globalAlpha = 0.72;
  ctx.font = '500 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('wishora  ·  2027', width / 2, height - 66);
  ctx.globalAlpha = 1;

  // Trigger download
  const link = document.createElement('a');
  link.download = 'wishora-2027-card.png';
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
