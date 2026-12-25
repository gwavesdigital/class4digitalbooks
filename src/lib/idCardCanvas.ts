import type {StudentProfile} from '../hooks/useStudentProfile';
import {BRAND} from './brand';

export const ID_CARD_WIDTH = 1080;
export const ID_CARD_HEIGHT = 1920;

const TELUGU_MONTHS = [
  'జనవరి',
  'ఫిబ్రవరి',
  'మార్చి',
  'ఏప్రిల్',
  'మే',
  'జూన్',
  'జూలై',
  'ఆగస్టు',
  'సెప్టెంబర్',
  'అక్టోబర్',
  'నవంబర్',
  'డిసెంబర్',
] as const;

const GENDER_LABEL_TEXT = {
  boy: 'బాలుడు',
  girl: 'బాలిక',
  other: 'విద్యార్థి',
} as const;

export function formatStudentDob(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = parts[0];
  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  if (Number.isNaN(monthIdx) || Number.isNaN(day) || monthIdx < 0 || monthIdx > 11) {
    return isoDate;
  }
  return `${day} ${TELUGU_MONTHS[monthIdx]} ${year}`;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    if (!src.startsWith('data:') && !src.startsWith('blob:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 3,
): string[] {
  const clean = text.trim();
  if (!clean) return [];
  const words = clean.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      if (lines.length === maxLines - 1) {
        current = word;
        break;
      }
      current = word;
    }
  }
  if (current) lines.push(current);

  if (lines.length > maxLines) {
    lines.length = maxLines;
  }

  // Ellipsize last line if still overflowing
  const lastIdx = lines.length - 1;
  if (lastIdx >= 0 && ctx.measureText(lines[lastIdx]).width > maxWidth) {
    let trimmed = lines[lastIdx];
    while (trimmed.length > 1 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
      trimmed = trimmed.slice(0, -1);
    }
    lines[lastIdx] = `${trimmed}…`;
  }
  return lines;
}

function drawCoverImageInCircle(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cx: number,
  cy: number,
  radius: number,
  mode: 'cover' | 'contain',
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  ctx.fillStyle = '#f4fbf6';
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  const diameter = radius * 2;
  const imgRatio = img.width / (img.height || 1);

  let drawW = diameter;
  let drawH = diameter;

  if (mode === 'cover') {
    if (imgRatio > 1) {
      drawH = diameter;
      drawW = diameter * imgRatio;
    } else {
      drawW = diameter;
      drawH = diameter / imgRatio;
    }
  } else {
    const pad = radius * 0.14;
    const inner = diameter - pad * 2;
    if (imgRatio > 1) {
      drawW = inner;
      drawH = inner / imgRatio;
    } else {
      drawH = inner;
      drawW = inner * imgRatio;
    }
  }

  ctx.drawImage(img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
  ctx.restore();
}

export async function renderStudentIdCardCanvas(profile: StudentProfile): Promise<HTMLCanvasElement> {
  // Ensure Telugu & display web fonts are ready before drawing
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts if needed
    }
  }

  const [logoImg, photoImg] = await Promise.all([
    loadImage(BRAND.logoImg),
    loadImage(profile.photoDataUrl || BRAND.suriSubbuImg),
  ]);

  const canvas = document.createElement('canvas');
  canvas.width = ID_CARD_WIDTH;
  canvas.height = ID_CARD_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context unavailable');
  }

  const fontStack = '"Noto Sans Telugu", "Outfit", sans-serif';

  // 1. Soft Light-Green Studio Backdrop (9:16 outer frame)
  const bgGrad = ctx.createLinearGradient(0, 0, ID_CARD_WIDTH, ID_CARD_HEIGHT);
  bgGrad.addColorStop(0, '#eaf7ee');
  bgGrad.addColorStop(0.5, '#f6fbf7');
  bgGrad.addColorStop(1, '#dff2e5');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, ID_CARD_WIDTH, ID_CARD_HEIGHT);

  // Subtle decorative background circles
  ctx.save();
  ctx.fillStyle = 'rgba(27, 122, 69, 0.06)';
  ctx.beginPath();
  ctx.arc(980, 140, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(100, 1780, 280, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Main Real School ID Card Frame
  const cardX = 64;
  const cardY = 76;
  const cardW = ID_CARD_WIDTH - cardX * 2; // 952
  const cardH = ID_CARD_HEIGHT - cardY * 2; // 1768
  const cardR = 54;

  // Card drop shadow
  ctx.save();
  ctx.shadowColor = 'rgba(17, 82, 46, 0.22)';
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 20;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  // Clip everything inside the rounded card
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.clip();

  // White-to-soft-mint card body fill
  const bodyGrad = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
  bodyGrad.addColorStop(0, '#ffffff');
  bodyGrad.addColorStop(0.75, '#fcfffd');
  bodyGrad.addColorStop(1, '#eef8f1');
  ctx.fillStyle = bodyGrad;
  ctx.fillRect(cardX, cardY, cardW, cardH);

  // 3. Top Forest Green Branded Header
  const headerH = 448;
  const headerGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + headerH);
  headerGrad.addColorStop(0, '#0f4c2a');
  headerGrad.addColorStop(0.55, '#1b7a45');
  headerGrad.addColorStop(1, '#238f54');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(cardX, cardY, cardW, headerH);

  // Subtle geometric sheen streaks on header
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.beginPath();
  ctx.moveTo(cardX + cardW - 260, cardY);
  ctx.lineTo(cardX + cardW, cardY);
  ctx.lineTo(cardX + cardW, cardY + 320);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cardX + 90, cardY + 410, 160, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Authentic Lanyard Punch Slot at top center
  const slotW = 148;
  const slotH = 24;
  const slotX = ID_CARD_WIDTH / 2 - slotW / 2;
  const slotY = cardY + 30;
  drawRoundedRect(ctx, slotX, slotY, slotW, slotH, slotH / 2);
  ctx.fillStyle = '#09311a';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255, 224, 130, 0.45)';
  ctx.stroke();

  // Digital Mana Badi Logo in crisp white circular seal
  const logoCx = ID_CARD_WIDTH / 2;
  const logoCy = cardY + 158;
  const logoR = 78;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  ctx.beginPath();
  ctx.arc(logoCx, logoCy, logoR + 7, 0, Math.PI * 2);
  ctx.fillStyle = '#f5c84c';
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(logoCx, logoCy, logoR + 2, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  if (logoImg) {
    drawCoverImageInCircle(ctx, logoImg, logoCx, logoCy, logoR - 4, 'contain');
  }

  // Brand Title: డిజిటల్ మన బడి
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 58px ${fontStack}`;
  ctx.fillText(BRAND.appName, ID_CARD_WIDTH / 2, cardY + 290);

  // Class Name
  ctx.fillStyle = '#d7f4e2';
  ctx.font = `700 30px ${fontStack}`;
  ctx.fillText(BRAND.appSubtitle, ID_CARD_WIDTH / 2, cardY + 344);

  // Gold Student ID Pill inside Header
  const idPillW = 456;
  const idPillH = 48;
  const idPillX = ID_CARD_WIDTH / 2 - idPillW / 2;
  const idPillY = cardY + 374;
  drawRoundedRect(ctx, idPillX, idPillY, idPillW, idPillH, idPillH / 2);
  ctx.fillStyle = 'rgba(255, 224, 130, 0.2)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#ffe082';
  ctx.stroke();

  ctx.fillStyle = '#ffe699';
  ctx.font = `800 22px ${fontStack}`;
  ctx.fillText('విద్యార్థి ఐడి కార్డ్  •  STUDENT ID', ID_CARD_WIDTH / 2, idPillY + idPillH / 2 + 1);

  // Gold Accent Divider Stripe below Header
  const stripeY = cardY + headerH;
  const stripeH = 12;
  const goldGrad = ctx.createLinearGradient(cardX, stripeY, cardX + cardW, stripeY);
  goldGrad.addColorStop(0, '#c89211');
  goldGrad.addColorStop(0.5, '#ffe082');
  goldGrad.addColorStop(1, '#c89211');
  ctx.fillStyle = goldGrad;
  ctx.fillRect(cardX, stripeY, cardW, stripeH);

  // Subtle watermark Digital Mana Badi logo in body center
  if (logoImg) {
    ctx.save();
    ctx.globalAlpha = 0.045;
    const wmSize = 500;
    const wmRatio = logoImg.width / (logoImg.height || 1);
    const wmW = wmRatio >= 1 ? wmSize : wmSize * wmRatio;
    const wmH = wmRatio >= 1 ? wmSize / wmRatio : wmSize;
    ctx.drawImage(logoImg, ID_CARD_WIDTH / 2 - wmW / 2, cardY + 960 - wmH / 2, wmW, wmH);
    ctx.restore();
  }

  // 4. Student Photo Frame (Circular with green + gold double ring)
  const photoCx = ID_CARD_WIDTH / 2;
  const photoR = 148;
  const photoCy = stripeY + stripeH + 178;

  ctx.save();
  ctx.shadowColor = 'rgba(20, 90, 50, 0.2)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  ctx.beginPath();
  ctx.arc(photoCx, photoCy, photoR + 13, 0, Math.PI * 2);
  ctx.fillStyle = '#1b7a45';
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(photoCx, photoCy, photoR + 6, 0, Math.PI * 2);
  ctx.fillStyle = '#f5c84c';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(photoCx, photoCy, photoR + 2, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  if (photoImg) {
    drawCoverImageInCircle(
      ctx,
      photoImg,
      photoCx,
      photoCy,
      photoR - 2,
      profile.photoDataUrl ? 'cover' : 'contain',
    );
  }

  // 5. Student Name
  const nameY = photoCy + photoR + 58;
  const displayName = profile.name.trim() || 'విద్యార్థి';
  let nameFontSize = 56;
  ctx.font = `800 ${nameFontSize}px ${fontStack}`;
  while (ctx.measureText(displayName).width > cardW - 120 && nameFontSize > 34) {
    nameFontSize -= 2;
    ctx.font = `800 ${nameFontSize}px ${fontStack}`;
  }
  ctx.fillStyle = '#143326';
  ctx.textAlign = 'center';
  ctx.fillText(displayName, ID_CARD_WIDTH / 2, nameY);

  // Class & Gender Pills Row
  const pillRowY = nameY + 42;
  const classText = '4వ తరగతి';
  const genderText = profile.gender ? GENDER_LABEL_TEXT[profile.gender] : '';

  ctx.font = `800 26px ${fontStack}`;
  const classPillW = ctx.measureText(classText).width + 60;
  const pillH = 52;

  if (genderText) {
    const genderPillW = ctx.measureText(genderText).width + 54;
    const gap = 18;
    const totalW = classPillW + gap + genderPillW;
    const startX = ID_CARD_WIDTH / 2 - totalW / 2;

    drawRoundedRect(ctx, startX, pillRowY, classPillW, pillH, pillH / 2);
    ctx.fillStyle = '#1b7a45';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(classText, startX + classPillW / 2, pillRowY + pillH / 2 + 1);

    const gX = startX + classPillW + gap;
    drawRoundedRect(ctx, gX, pillRowY, genderPillW, pillH, pillH / 2);
    ctx.fillStyle = '#e6f4ea';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#9fd0b1';
    ctx.stroke();
    ctx.fillStyle = '#145a32';
    ctx.fillText(genderText, gX + genderPillW / 2, pillRowY + pillH / 2 + 1);
  } else {
    const cX = ID_CARD_WIDTH / 2 - classPillW / 2;
    drawRoundedRect(ctx, cX, pillRowY, classPillW, pillH, pillH / 2);
    ctx.fillStyle = '#1b7a45';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(classText, cX + classPillW / 2, pillRowY + pillH / 2 + 1);
  }

  // 6 & 7. Auto-fit Details Panel + Dream Banner strictly above Footer
  const footerH = 152;
  const footerY = cardY + cardH - footerH;

  const formattedDob = formatStudentDob(profile.dob);
  const rows: {label: string; value: string}[] = [];
  if (formattedDob) rows.push({label: 'పుట్టిన తేదీ', value: formattedDob});
  if (profile.motherName.trim()) rows.push({label: 'అమ్మ పేరు', value: profile.motherName.trim()});
  if (profile.fatherName.trim()) rows.push({label: 'నాన్న పేరు', value: profile.fatherName.trim()});
  if (profile.address.trim()) rows.push({label: 'చిరునామా', value: profile.address.trim()});

  const panelX = cardX + 54;
  const panelW = cardW - 108;
  const contentTopY = pillRowY + pillH + 34;
  const bottomLimitY = footerY - 26;
  const availableH = Math.max(0, bottomLimitY - contentTopY);
  const dreamText = profile.dream.trim();

  // Compute balanced layout metrics; shrink slightly only if content is very tall
  const computeLayout = (density: number) => {
    const labelFont = Math.round(28 * density);
    const valueFont = Math.round(30 * density);
    const lineH = Math.round(40 * density);
    const rowPad = Math.round(20 * density);
    const labelColW = 224;
    const valueMaxW = panelW - labelColW - 84;

    ctx.font = `700 ${valueFont}px ${fontStack}`;
    const computedRows = rows.map((row) => ({
      ...row,
      lines: wrapText(ctx, row.value, valueMaxW, row.label === 'చిరునామా' ? 3 : 2),
    }));

    const panelH =
      computedRows.length > 0
        ? computedRows.reduce((acc, r) => acc + Math.max(1, r.lines.length) * lineH + rowPad * 2, 0) +
          16
        : 0;

    let dreamLines: string[] = [];
    let dreamFont = Math.round(34 * density);
    const dreamLabelFont = Math.round(22 * density);
    const dreamLineH = Math.round(42 * density);
    const dreamPadV = Math.round(20 * density);
    let dreamH = 0;

    if (dreamText) {
      // Find largest legible font that fits cleanly within 2 lines
      ctx.font = `800 ${dreamFont}px ${fontStack}`;
      if (ctx.measureText(dreamText).width <= panelW - 72) {
        dreamLines = [dreamText];
      } else {
        while (dreamFont > 22 && wrapText(ctx, dreamText, panelW - 72, 10).length > 2) {
          dreamFont -= 2;
          ctx.font = `800 ${dreamFont}px ${fontStack}`;
        }
        dreamLines = wrapText(ctx, dreamText, panelW - 72, 2);
      }
      dreamH = dreamPadV * 2 + dreamLabelFont + 16 + dreamLines.length * dreamLineH;
    }

    const gap = computedRows.length > 0 && dreamText ? Math.round(24 * density) : 0;
    const totalH = panelH + gap + dreamH;

    return {
      labelFont,
      valueFont,
      lineH,
      rowPad,
      labelColW,
      computedRows,
      panelH,
      dreamLines,
      dreamFont,
      dreamLabelFont,
      dreamLineH,
      dreamPadV,
      dreamH,
      gap,
      totalH,
    };
  };

  let layout = computeLayout(1.0);
  if (layout.totalH > availableH) {
    const densities = [0.92, 0.85, 0.78, 0.72, 0.66];
    for (const d of densities) {
      layout = computeLayout(d);
      if (layout.totalH <= availableH) break;
    }
  }

  // Gently center the combined Details + Dream block in the remaining space above the footer
  const extraSpace = Math.max(0, availableH - layout.totalH);
  let cursorY = contentTopY + Math.min(34, Math.floor(extraSpace / 2));

  if (layout.computedRows.length > 0) {
    drawRoundedRect(ctx, panelX, cursorY, panelW, layout.panelH, 30);
    ctx.fillStyle = '#f3faf5';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#c8e4d1';
    ctx.stroke();

    let rowY = cursorY + 8;
    layout.computedRows.forEach((row, index) => {
      const rowH = Math.max(1, row.lines.length) * layout.lineH + layout.rowPad * 2;
      const centerFirstLineY = rowY + layout.rowPad + layout.lineH / 2;

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#1b7a45';
      ctx.font = `800 ${layout.labelFont}px ${fontStack}`;
      ctx.fillText(row.label, panelX + 34, centerFirstLineY);

      ctx.fillStyle = '#6da082';
      ctx.fillText(':', panelX + layout.labelColW + 16, centerFirstLineY);

      ctx.fillStyle = '#17302b';
      ctx.font = `700 ${layout.valueFont}px ${fontStack}`;
      row.lines.forEach((line, lIdx) => {
        ctx.fillText(line, panelX + layout.labelColW + 44, centerFirstLineY + lIdx * layout.lineH);
      });

      if (index < layout.computedRows.length - 1) {
        ctx.strokeStyle = '#d7ecde';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(panelX + 30, rowY + rowH);
        ctx.lineTo(panelX + panelW - 30, rowY + rowH);
        ctx.stroke();
      }
      rowY += rowH;
    });

    cursorY += layout.panelH + layout.gap;
  }

  // Highlighted Dream Banner (strictly bounded above footerY)
  if (dreamText && layout.dreamH > 0) {
    const safeDreamH = Math.min(layout.dreamH, Math.max(0, bottomLimitY - cursorY));
    if (safeDreamH >= 72) {
      drawRoundedRect(ctx, panelX, cursorY, panelW, safeDreamH, 28);
      const dreamGrad = ctx.createLinearGradient(panelX, cursorY, panelX + panelW, cursorY + safeDreamH);
      dreamGrad.addColorStop(0, '#fff9e0');
      dreamGrad.addColorStop(1, '#ffefc0');
      ctx.fillStyle = dreamGrad;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#f5c84c';
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const contentH = layout.dreamLabelFont + 14 + layout.dreamLines.length * layout.dreamLineH;
      const startContentY = cursorY + (safeDreamH - contentH) / 2;

      ctx.fillStyle = '#805700';
      ctx.font = `800 ${layout.dreamLabelFont}px ${fontStack}`;
      ctx.fillText('నా కల  •  MY DREAM', ID_CARD_WIDTH / 2, startContentY + layout.dreamLabelFont / 2);

      ctx.fillStyle = '#3f2800';
      ctx.font = `800 ${layout.dreamFont}px ${fontStack}`;
      const textStartY = startContentY + layout.dreamLabelFont + 14 + layout.dreamLineH / 2;
      layout.dreamLines.forEach((line, idx) => {
        ctx.fillText(line, ID_CARD_WIDTH / 2, textStartY + idx * layout.dreamLineH);
      });
    }
  }

  // 8. Official Light-Green Bottom Footer with Signature
  ctx.fillStyle = '#e6f4ea';
  ctx.fillRect(cardX, footerY, cardW, footerH);

  ctx.strokeStyle = '#b9dfc6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cardX, footerY);
  ctx.lineTo(cardX + cardW, footerY);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#1b7a45';
  ctx.font = `700 26px ${fontStack}`;
  ctx.fillText(BRAND.tagline, ID_CARD_WIDTH / 2, footerY + 52);

  // Subtle decorative hairline
  ctx.strokeStyle = 'rgba(27, 122, 69, 0.2)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 180, footerY + 84);
  ctx.lineTo(cardX + cardW - 180, footerY + 84);
  ctx.stroke();

  ctx.fillStyle = '#145a32';
  ctx.font = `800 28px ${fontStack}`;
  ctx.fillText('A work by Godavari Creative Space', ID_CARD_WIDTH / 2, footerY + 114);

  // End clipping inside card
  ctx.restore();

  // Outer crisp green card border
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#1b7a45';
  ctx.stroke();

  return canvas;
}
