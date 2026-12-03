/* ==========================================================================
   THE CA SORTER — Official Downloadable CA House ID Card (1200x700 PNG)
   ========================================================================== */

const TRAIT_LABELS = [
  { key: 'intellect', label: 'INTELLECT' },
  { key: 'artistry', label: 'ARTISTRY' },
  { key: 'ambition', label: 'AMBITION' },
  { key: 'empathy', label: 'EMPATHY' },
  { key: 'adaptability', label: 'ADAPTABILITY' }
];

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawHouseEmblem(ctx, house, cx, cy) {
  ctx.save();
  // Shield silhouette
  ctx.beginPath();
  ctx.moveTo(cx - 72, cy - 84);
  ctx.lineTo(cx, cy - 98);
  ctx.lineTo(cx + 72, cy - 84);
  ctx.lineTo(cx + 72, cy + 4);
  ctx.bezierCurveTo(cx + 72, cy + 54, cx + 38, cy + 84, cx, cy + 100);
  ctx.bezierCurveTo(cx - 38, cy + 84, cx - 72, cy + 54, cx - 72, cy + 4);
  ctx.closePath();

  const grad = ctx.createLinearGradient(cx - 70, cy - 90, cx + 70, cy + 95);
  grad.addColorStop(0, house.secondary);
  grad.addColorStop(1, '#100a14');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = house.accent;
  ctx.stroke();

  // Inner shield outline
  ctx.beginPath();
  ctx.moveTo(cx - 60, cy - 74);
  ctx.lineTo(cx, cy - 86);
  ctx.lineTo(cx + 60, cy - 74);
  ctx.lineTo(cx + 60, cy + 2);
  ctx.bezierCurveTo(cx + 60, cy + 44, cx + 30, cy + 70, cx, cy + 84);
  ctx.bezierCurveTo(cx - 30, cy + 70, cx - 60, cy + 44, cx - 60, cy + 2);
  ctx.closePath();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = house.primary;
  ctx.stroke();

  // Geometric house sigil
  ctx.strokeStyle = house.accent;
  ctx.fillStyle = house.accent;
  ctx.lineWidth = 3;

  if (house.id === 'aethelis') {
    ctx.beginPath();
    ctx.arc(cx, cy - 4, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? 44 : 14;
      const px = cx + Math.cos(a) * rad;
      const py = cy - 4 + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else if (house.id === 'bellatrix') {
    // Lyre + Star
    ctx.beginPath();
    ctx.arc(cx, cy + 4, 32, Math.PI * 0.85, Math.PI * 0.15, false);
    ctx.stroke();
    [-14, 0, 14].forEach((ox) => {
      ctx.beginPath();
      ctx.moveTo(cx + ox, cy - 26);
      ctx.lineTo(cx + ox, cy + 30);
      ctx.stroke();
    });
    ctx.fillStyle = house.primary;
    ctx.beginPath();
    ctx.arc(cx, cy - 36, 12, 0, Math.PI * 2);
    ctx.fill();
  } else if (house.id === 'corvus') {
    // Crown + Crossed Keys
    ctx.beginPath();
    ctx.moveTo(cx - 36, cy - 18);
    ctx.lineTo(cx - 22, cy - 42);
    ctx.lineTo(cx, cy - 26);
    ctx.lineTo(cx + 22, cy - 42);
    ctx.lineTo(cx + 36, cy - 18);
    ctx.closePath();
    ctx.fill();

    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy + 4);
    ctx.lineTo(cx + 28, cy + 40);
    ctx.moveTo(cx + 28, cy + 4);
    ctx.lineTo(cx - 28, cy + 40);
    ctx.stroke();
  } else if (house.id === 'maleficus') {
    // Wicked horned sigil
    ctx.fillStyle = house.primary;
    ctx.beginPath();
    ctx.moveTo(cx - 38, cy - 42);
    ctx.quadraticCurveTo(cx - 28, cy - 12, cx, cy - 10);
    ctx.quadraticCurveTo(cx + 28, cy - 12, cx + 38, cy - 42);
    ctx.quadraticCurveTo(cx + 34, cy + 4, cx + 16, cy + 12);
    ctx.lineTo(cx + 20, cy + 44);
    ctx.lineTo(cx, cy + 56);
    ctx.lineTo(cx - 20, cy + 44);
    ctx.lineTo(cx - 16, cy + 12);
    ctx.quadraticCurveTo(cx - 34, cy + 4, cx - 38, cy - 42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Lantern Flame
    ctx.beginPath();
    ctx.moveTo(cx, cy - 46);
    ctx.lineTo(cx + 24, cy - 16);
    ctx.lineTo(cx + 24, cy + 24);
    ctx.lineTo(cx, cy + 46);
    ctx.lineTo(cx - 24, cy + 24);
    ctx.lineTo(cx - 24, cy - 16);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = house.primary;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 24);
    ctx.quadraticCurveTo(cx + 16, cy + 4, cx, cy + 24);
    ctx.quadraticCurveTo(cx - 16, cy + 4, cx, cy - 24);
    ctx.fill();
  }

  ctx.restore();
}

export function renderIDCard(canvas, payload) {
  const { studentName, campus, house, archetypeTitle, traits, isHatstall, runnerUpName } = payload;
  const W = 1200;
  const H = 700;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 1. Rich obsidian + house atmospheric gradient
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, house.id === 'maleficus' ? '#160407' : '#130d18');
  bg.addColorStop(0.55, house.id === 'maleficus' ? '#24070d' : '#1c1322');
  bg.addColorStop(1, '#0c090e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Radial glow behind crest
  const glow = ctx.createRadialGradient(230, 320, 10, 230, 320, 280);
  glow.addColorStop(0, house.glow);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative stars
  ctx.fillStyle = 'rgba(240, 211, 148, 0.28)';
  for (let i = 0; i < 42; i++) {
    const sx = (i * 197 + 83) % W;
    const sy = (i * 131 + 47) % H;
    ctx.beginPath();
    ctx.arc(sx, sy, (i % 3) * 0.7 + 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Gilded Double Frame
  drawRoundedRect(ctx, 22, 22, W - 44, H - 44, 24);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = house.accent;
  ctx.stroke();

  drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 16);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(216, 179, 106, 0.35)';
  ctx.stroke();

  // Header Strip
  ctx.fillStyle = house.accent;
  ctx.font = '600 18px "Cinzel", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    house.id === 'maleficus'
      ? 'THE COLLEGE ACADEMY AT BROWARD COLLEGE  •  FORBIDDEN REGISTRY'
      : 'THE COLLEGE ACADEMY AT BROWARD COLLEGE  •  OFFICIAL HOUSE REGISTRY',
    72,
    86
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(244, 236, 224, 0.65)';
  ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
  const campusLabel = campus === 'north' ? 'NORTH CAMPUS · BLDG 47' : 'CENTRAL CAMPUS · BLDG 5';
  ctx.fillText(campusLabel, W - 72, 86);

  // Horizontal rule
  ctx.strokeStyle = 'rgba(216, 179, 106, 0.28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(72, 106);
  ctx.lineTo(W - 72, 106);
  ctx.stroke();

  // 3. Left Column: Crest + Motto
  drawHouseEmblem(ctx, house, 226, 286);

  ctx.textAlign = 'center';
  ctx.fillStyle = house.primary;
  ctx.font = '700 20px "Cinzel", Georgia, serif';
  ctx.fillText(house.order.toUpperCase(), 226, 434);

  ctx.fillStyle = '#cbbda9';
  ctx.font = 'italic 22px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`“${house.motto}”`, 226, 468);

  // Gold Seal Stamp bottom-left
  ctx.save();
  ctx.beginPath();
  ctx.arc(226, 566, 46, 0, Math.PI * 2);
  ctx.fillStyle = house.id === 'maleficus' ? 'rgba(230, 25, 46, 0.16)' : 'rgba(216, 179, 106, 0.12)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = house.accent;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(226, 566, 38, 0, Math.PI * 2);
  ctx.setLineDash([3, 3]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = house.accent;
  ctx.font = '700 13px "Cinzel", Georgia, serif';
  ctx.fillText(house.id === 'maleficus' ? 'FORBIDDEN' : 'CA SORTER', 226, 562);
  ctx.font = '600 11px "Cinzel", Georgia, serif';
  ctx.fillText(house.id === 'maleficus' ? 'ORDER V' : 'EST. 2002', 226, 580);
  ctx.restore();

  // Vertical divider
  ctx.strokeStyle = 'rgba(216, 179, 106, 0.22)';
  ctx.beginPath();
  ctx.moveTo(410, 140);
  ctx.lineTo(410, H - 72);
  ctx.stroke();

  // 4. Right Column: Student Identity + House + Traits
  const rx = 458;
  ctx.textAlign = 'left';

  ctx.fillStyle = '#cbbda9';
  ctx.font = '600 15px "Cinzel", Georgia, serif';
  ctx.fillText('SORTED SCHOLAR', rx, 168);

  ctx.fillStyle = '#f4ece0';
  ctx.font = '700 44px "Cinzel", Georgia, serif';
  const displayName = (studentName || 'CA Scholar').slice(0, 24);
  ctx.fillText(displayName, rx, 218);

  ctx.fillStyle = house.primary;
  ctx.font = '700 32px "Cinzel", Georgia, serif';
  ctx.fillText(house.name.toUpperCase(), rx, 266);

  ctx.fillStyle = house.accent;
  ctx.font = 'italic 25px "Cormorant Garamond", Georgia, serif';
  const titleLine = isHatstall
    ? `${archetypeTitle}  ·  Hatstall with ${runnerUpName}`
    : archetypeTitle;
  ctx.fillText(titleLine, rx, 304);

  // HQ Box
  drawRoundedRect(ctx, rx, 328, 668, 76, 12);
  ctx.fillStyle = 'rgba(12, 9, 14, 0.65)';
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(216, 179, 106, 0.26)';
  ctx.stroke();

  ctx.fillStyle = house.accent;
  ctx.font = '600 13px "Cinzel", Georgia, serif';
  ctx.fillText('CAMPUS HEADQUARTERS', rx + 20, 355);

  ctx.fillStyle = '#f4ece0';
  ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
  const hqText = campus === 'north' ? house.hqNorth : house.hqCentral;
  ctx.fillText(hqText, rx + 20, 386);

  // 5 Trait Bars
  ctx.fillStyle = house.accent;
  ctx.font = '600 14px "Cinzel", Georgia, serif';
  ctx.fillText('SCHOLAR TRAIT SIGNATURE', rx, 444);

  TRAIT_LABELS.forEach((t, idx) => {
    const val = Math.round(traits[t.key] || 0);
    const y = 468 + idx * 34;

    ctx.fillStyle = '#cbbda9';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(t.label, rx, y + 12);

    // Track
    const barX = rx + 148;
    const barW = 450;
    drawRoundedRect(ctx, barX, y, barW, 14, 7);
    ctx.fillStyle = 'rgba(12, 9, 14, 0.85)';
    ctx.fill();

    // Fill
    const fillW = Math.max(16, Math.round((val / 100) * barW));
    drawRoundedRect(ctx, barX, y, fillW, 14, 7);
    const barGrad = ctx.createLinearGradient(barX, y, barX + fillW, y);
    barGrad.addColorStop(0, house.primary);
    barGrad.addColorStop(1, house.accent);
    ctx.fillStyle = barGrad;
    ctx.fill();

    ctx.fillStyle = '#f4ece0';
    ctx.textAlign = 'right';
    ctx.fillText(`${val}%`, rx + 664, y + 12);
  });
}

export function downloadIDCardPNG(canvas, studentName, houseId) {
  const safeName = (studentName || 'scholar').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const link = document.createElement('a');
  link.download = `ca-sorter-${safeName}-${houseId}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
