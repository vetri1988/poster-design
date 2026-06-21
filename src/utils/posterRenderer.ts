import { PosterState } from '../types';
import { drawVectorIcon } from './canvasIcons';
import { drawFallbackAvatar, BACKGROUND_THEMES, FONT_PRESETS } from './presets';
import QRCode from 'qrcode';

// Draw formatted text with bold modifiers like `Let's Grow **Your Business**`
export function drawRichText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  fontSize: number,
  lineHeight: number,
  maxWidth: number,
  defaultColor: string,
  accentColor: string,
  fontFamily: string,
  align: 'left' | 'center' | 'right' = 'left',
  defaultWeight = '500',
  accentWeight = 'bold'
): number {
  ctx.save();
  ctx.textBaseline = 'top';

  // Parse words with ** marks
  const segments: { text: string; isBold: boolean }[] = [];
  const parts = text.split('**');
  for (let i = 0; i < parts.length; i++) {
    segments.push({
      text: parts[i],
      isBold: i % 2 !== 0,
    });
  }

  // Group into wrapped lines
  const lines: { text: string; isBold: boolean }[][] = [[]];
  let currentLineWidth = 0;

  segments.forEach((seg) => {
    // split by blank spaces but preserve them
    const words = seg.text.split(/(\s+)/);

    words.forEach((word) => {
      // Measure word with appropriate font
      ctx.font = `${seg.isBold ? accentWeight : defaultWeight} ${fontSize}px ${fontFamily}`;
      const wordWidth = ctx.measureText(word).width;

      if (currentLineWidth + wordWidth > maxWidth && currentLineWidth > 0 && word.trim() !== '') {
        // Start new line
        lines.push([]);
        currentLineWidth = 0;
      }

      lines[lines.length - 1].push({ text: word, isBold: seg.isBold });
      currentLineWidth += wordWidth;
    });
  });

  // Draw lines
  let currentY = y;
  lines.forEach((line) => {
    // Calculate total line width for alignments
    let totalLineWidth = 0;
    line.forEach((item) => {
      ctx.font = `${item.isBold ? accentWeight : defaultWeight} ${fontSize}px ${fontFamily}`;
      totalLineWidth += ctx.measureText(item.text).width;
    });

    let currentX = x;
    if (align === 'center') {
      currentX = x - totalLineWidth / 2;
    } else if (align === 'right') {
      currentX = x - totalLineWidth;
    }

    line.forEach((item) => {
      ctx.font = `${item.isBold ? accentWeight : defaultWeight} ${fontSize}px ${fontFamily}`;
      ctx.fillStyle = item.isBold ? accentColor : defaultColor;
      ctx.fillText(item.text, currentX, currentY);
      currentX += ctx.measureText(item.text).width;
    });

    currentY += lineHeight;
  });

  ctx.restore();
  return currentY; // returns next available Y position
}

// Helper to draw a custom logo image or fallback vector logo icon
export function drawLogoOrIcon(
  ctx: CanvasRenderingContext2D,
  logoImgElement: HTMLImageElement | null,
  x: number,
  y: number,
  size: number,
  fallbackColor: string,
  strokeWidth: number
) {
  if (logoImgElement) {
    ctx.save();
    ctx.drawImage(logoImgElement, x, y, size, size);
    ctx.restore();
  } else {
    drawVectorIcon(ctx, 'logo', x, y, size, fallbackColor, strokeWidth);
  }
}

// Synchronous QR-Code Drawing Helper using 'qrcode' structured data
export function drawSynchronousQRCode(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  renderSize: number,
  themeColor: string,
  logoBg: boolean,
  logoImgElement?: HTMLImageElement | null
) {
  if (!text || text.trim() === '') {
    return;
  }
  try {
    const qr = QRCode.create(text, { errorCorrectionLevel: 'M' });
    const { modules } = qr;
    const { size } = modules;
    const blockWidth = renderSize / size;

    ctx.save();
    // Background card white rounded box
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(x - 6, y - 6, renderSize + 12, renderSize + 12, 10);
    ctx.fill();

    // Loop through blocks
    ctx.fillStyle = themeColor;
    for (let r = 0; r < size; r++) {
      for (let c = 0; r < size && c < size; c++) {
        const isDark = modules.data[r * size + c] === 1;
        if (isDark) {
          // If in center 25% area and logoBg requested, skip drawing QR squares to clear space for nested logo
          if (logoBg) {
            const centerStart = size * 0.38;
            const centerEnd = size * 0.62;
            if (r >= centerStart && r <= centerEnd && c >= centerStart && c <= centerEnd) {
              continue;
            }
          }
          ctx.fillRect(x + c * blockWidth, y + r * blockWidth, blockWidth + 0.5, blockWidth + 0.5);
        }
      }
    }

    // Clean nested center logo bubble
    if (logoBg) {
      const centerSize = renderSize * 0.28;
      const cx = x + renderSize / 2;
      const cy = y + renderSize / 2;

      ctx.beginPath();
      ctx.arc(cx, cy, centerSize / 2, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
      ctx.shadowBlur = 4;
      ctx.fill();
      ctx.shadowBlur = 0; // reset

      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Custom business mini symbol in core center
      drawLogoOrIcon(ctx, logoImgElement || null, cx - centerSize * 0.35, cy - centerSize * 0.35, centerSize * 0.7, '#0F172A', 1.5);
    }

    ctx.restore();
  } catch (error) {
    console.error('Error drawing synchronous QR Code', error);
  }
}

// Master Poster Renderer
export function drawPoster(
  canvas: HTMLCanvasElement,
  state: PosterState,
  portraitImgElement: HTMLImageElement | null, // preloaded image
  logoImgElement: HTMLImageElement | null = null
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Set high-res fixed bounds: 1200 x 1200
  const W = 1200;
  const H = 1200;
  canvas.width = W;
  canvas.height = H;

  // Clean canvas context
  ctx.clearRect(0, 0, W, H);
  ctx.textBaseline = 'top';

  // Load configured themes & fonts
  const theme = BACKGROUND_THEMES.find((t) => t.id === state.backgroundThemeId) || BACKGROUND_THEMES[0];
  const font = FONT_PRESETS.find((f) => f.id === state.fontPresetId) || FONT_PRESETS[0];

  // Resolve color overrides
  const prColor = state.primaryHex || theme.primaryBg;
  const acColor = state.accentHex || theme.accentColor;

  // Let's draw based on layout configuration preset
  const layout = state.layoutPresetId;

  // DRAW GRID BACKGROUND PATTERNS (Tech Elements / Dots)
  const drawBackgroundDecoration = (bgCtx: CanvasRenderingContext2D, fillStyle: string) => {
    bgCtx.fillStyle = fillStyle;
    // Dot Matrix grid on margins
    bgCtx.save();
    bgCtx.globalAlpha = 0.14;
    for (let i = 0; i < 18; i++) {
      for (let j = 0; j < 6; j++) {
        bgCtx.beginPath();
        bgCtx.arc(W - 220 + j * 32, 50 + i * 32, 3, 0, Math.PI * 2);
        bgCtx.fill();
      }
    }
    // Abstract grid / technological traces
    bgCtx.strokeStyle = theme.highlightTextColor;
    bgCtx.lineWidth = 1;
    bgCtx.globalAlpha = 0.08;
    bgCtx.beginPath();
    // horizontal lines
    for (let y = 80; y < 800; y += 120) {
      bgCtx.moveTo(40, y);
      bgCtx.lineTo(W - 40, y);
    }
    // vertical lines
    for (let x = 80; x < W; x += 160) {
      bgCtx.moveTo(x, 40);
      bgCtx.lineTo(x, 760);
    }
    bgCtx.stroke();
    bgCtx.restore();
  };

  // LAYOUT 1: SPLIT RIGHT (Classic Corporate Style - Attachment A)
  if (layout === 'split-right' || (layout as string) === 'split-left') {
    const isRight = layout === 'split-right';

    // 1. Draw upper master halves
    // Base light background for content half
    ctx.fillStyle = theme.lightSectionBg;
    ctx.fillRect(0, 0, W, 820);

    // Dark sweeping curve block or angled panel on portrait side
    ctx.save();
    ctx.fillStyle = prColor;
    
    ctx.beginPath();
    if (isRight) {
      // Curve sweeping from top middle to bottom right
      ctx.moveTo(W * 0.54, 0);
      ctx.bezierCurveTo(W * 0.52, 440, W * 0.55, 620, W, 680);
      ctx.lineTo(W, 0);
    } else {
      // Sweep for left side layout
      ctx.moveTo(0, 0);
      ctx.lineTo(W * 0.46, 0);
      ctx.bezierCurveTo(W * 0.48, 440, W * 0.45, 620, 0, 680);
    }
    ctx.closePath();
    ctx.fill();

    // 2. Draw procedural dots/grids on dark section
    ctx.save();
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = '#FFFFFF';
    const dotStartX = isRight ? W - 250 : 50;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 8; c++) {
        ctx.beginPath();
        ctx.arc(dotStartX + c * 24, 60 + r * 24, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Subtle technological trace circuitry
    ctx.save();
    ctx.strokeStyle = acColor;
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.15;
    ctx.beginPath();
    if (isRight) {
      ctx.moveTo(W - 200, 300);
      ctx.lineTo(W - 80, 200);
      ctx.lineTo(W, 200);
      ctx.moveTo(W - 140, 250);
      ctx.arc(W - 140, 250, 4, 0, Math.PI * 2);
    } else {
      ctx.moveTo(200, 300);
      ctx.lineTo(80, 200);
      ctx.lineTo(0, 200);
      ctx.moveTo(140, 250);
      ctx.arc(140, 250, 4, 0, Math.PI * 2);
    }
    ctx.stroke();
    ctx.restore();

    // 3. Draw Profile Ring Frame
    // Center of circle frame
    const cx = isRight ? W - 260 : 260;
    const cy = 300;
    const radius = 195;

    // Outer warm gold decorative halo ring (Attachment A circular border)
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 15, 0, Math.PI * 2);
    ctx.fillStyle = acColor;
    ctx.fill();

    // White gap ring
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Portrait image draw (with clipping mask)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 6, 0, Math.PI * 2);
    ctx.clip();

    if (portraitImgElement && !state.useDefaultAvatar) {
      // Draw uploaded portrait
      ctx.drawImage(
        portraitImgElement,
        cx - (radius - 6),
        cy - (radius - 6),
        (radius - 6) * 2,
        (radius - 6) * 2
      );
    } else {
      // Draw our gorgeous business illustration fallback avatar
      drawFallbackAvatar(ctx, cx, cy, radius - 6);
    }
    ctx.restore();

    // 4. Draw Pill Card for Vetrivel (Profile metadata card)
    const cardX = isRight ? W - 410 : 80;
    const cardY = 540;
    const cardW = 300;
    const cardH = 180;

    // Beautiful rounded card under portrait
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.12)';
    ctx.shadowBlur = 15;
    ctx.shadowOffsetY = 6;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 20);
    ctx.fill();
    ctx.shadowBlur = 0; // reset shadow

    // Name text
    ctx.fillStyle = '#1E293B';
    ctx.font = `bold 36px ${font.titleFont}`;
    ctx.textAlign = 'center';
    ctx.fillText(state.profileName, cardX + cardW / 2, cardY + 25);

    // Divider line inside pill index card
    ctx.strokeStyle = acColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cardX + 60, cardY + 76);
    ctx.lineTo(cardX + cardW - 60, cardY + 76);
    ctx.stroke();

    // Title Designation
    ctx.fillStyle = '#475569';
    ctx.font = `600 21px ${font.bodyFont}`;
    ctx.fillText(state.profileTitle, cardX + cardW / 2, cardY + 88);

    // Call / Phone inside card
    const callY = cardY + 128;
    ctx.fillStyle = prColor;
    ctx.font = `bold 19px ${font.monoFont}`;
    ctx.fillText(state.profilePhone, cardX + cardW / 2 + 15, callY);

    // Procedural telephone vector mini-badge
    drawVectorIcon(ctx, 'phone', cardX + cardW / 2 - 110, callY - 3, 22, acColor, 2);

    ctx.restore();

    // 5. Left Branding Area (Logo on Content Side)
    const brandX = isRight ? 60 : W - 450;
    const brandY = 50;

    // Business Logo symbol
    drawLogoOrIcon(ctx, logoImgElement, brandX, brandY, 70, acColor, 2);

    // Logo Corporate Texts
    ctx.save();
    ctx.textAlign = 'left';
    ctx.fillStyle = prColor;
    ctx.font = `bold 22px ${font.titleFont}`;
    ctx.fillText(state.logoTextPrimary, brandX + 85, brandY + 8);
    ctx.fillStyle = acColor;
    ctx.font = `bold 17px ${font.monoFont}`;
    ctx.fillText(state.logoTextSecondary, brandX + 85, brandY + 36);
    ctx.restore();

    // 6. Slogan / Banner Headline Area
    const textW = 600;
    const titleX = isRight ? 60 : W - 660;

    // Headline
    const headNextY = drawRichText(
      ctx,
      state.headline,
      titleX,
      175,
      56,
      68,
      textW,
      prColor,
      acColor,
      font.titleFont,
      'left',
      '800',
      'bold'
    );

    // Subtext Paragraph
    const subtextY = drawRichText(
      ctx,
      state.subtext,
      titleX,
      headNextY + 18,
      22,
      32,
      580,
      '#475569',
      prColor,
      font.bodyFont,
      'left',
      '500',
      'bold'
    );

    // 7. Mini 3 highlight horizontal bullet badges (Smart Strategies...)
    const highlightY = 650;
    const itemGap = 190;
    
    const hData = [
      { text: state.highlight1Text, icon: state.highlight1Icon },
      { text: state.highlight2Text, icon: state.highlight2Icon },
      { text: state.highlight3Text, icon: state.highlight3Icon }
    ];

    ctx.save();
    hData.forEach((h, hIdx) => {
      const hxx = titleX + hIdx * itemGap;
      // Draw micro outline card
      ctx.strokeStyle = '#E2E8F0';
      ctx.fillStyle = '#FFFFFF';
      ctx.lineWidth = 1;
      
      ctx.beginPath();
      ctx.roundRect(hxx, highlightY, 175, 105, 12);
      ctx.fill();
      ctx.stroke();

      // Draw vector micro icon in centered bubble
      drawVectorIcon(ctx, h.icon, hxx + 62, highlightY + 15, 38, prColor, 2);

      // Label
      ctx.fillStyle = '#0F172A';
      ctx.font = `bold 14px ${font.bodyFont}`;
      ctx.textAlign = 'center';
      ctx.fillText(h.text, hxx + 175/2, highlightY + 70);
    });
    ctx.restore();

    // 8. Bottom Services Layout Half (Y: 800 to 1090)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 800, W, 290);
    
    // Left services section title badge
    const pillarX = 60;
    const pillarY = 825;
    
    ctx.save();
    ctx.fillStyle = prColor;
    ctx.beginPath();
    ctx.roundRect(pillarX, pillarY, 210, 42, 10);
    ctx.fill();

    // Slogan Text "OUR SERVICES"
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 16px ${font.monoFont}`;
    ctx.textAlign = 'center';
    ctx.fillText('OUR SERVICES', pillarX + 105, pillarY + 11);
    ctx.restore();

    // List out services dynamically (usually 6-8 items listed in 2 columns)
    const listX1 = 60;
    const listX2 = 360;
    const listYStart = 890;
    const serviceYGap = 52;

    ctx.save();
    ctx.textAlign = 'left';
    state.services.forEach((srv, sIndex) => {
      // decide column
      const inCol2 = sIndex >= 4;
      const colX = inCol2 ? listX2 : listX1;
      const rowY = listYStart + (sIndex % 4) * serviceYGap;

      if (rowY < 1080) { // check boundaries safely
        // Draw service colored icon bullet
        ctx.fillStyle = '#0284C7';
        drawVectorIcon(ctx, srv.icon, colX, rowY + 3, 24, prColor, 2);

        // Service item title text
        ctx.fillStyle = '#1E293B';
        ctx.font = `bold 18px ${font.bodyFont}`;
        ctx.fillText(srv.title, colX + 38, rowY + 3);
      }
    });
    ctx.restore();

    // Vertical visual division line
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(W * 0.54, 825);
    ctx.lineTo(W * 0.54, 1065);
    ctx.stroke();

    // Draw Partnership Content Stack (Right Section of services)
    const partnerX = W * 0.58;
    const partnerY = 835;

    // "Your Partner in Digital Success!"
    const nextPartnerY = drawRichText(
      ctx,
      state.sideCalloutHeading,
      partnerX,
      partnerY,
      38,
      46,
      W * 0.38,
      prColor,
      acColor,
      font.titleFont,
      'left',
      '700',
      'bold'
    );

    // Callout body bullets text
    drawRichText(
      ctx,
      state.sideCalloutText,
      partnerX,
      nextPartnerY + 12,
      18,
      26,
      W * 0.38,
      '#475569',
      prColor,
      font.bodyFont,
      'left',
      '500',
      'bold'
    );

  }
  // LAYOUT 2: MINIMAL BENTO GRID
  else if ((layout as string) === 'bento-grid') {
    // Elegant uniform solid layout
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, W, H);

    // Dot grid ambient background
    drawBackgroundDecoration(ctx, '#000000');

    // Bento blocks coordinate frames
    ctx.save();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 3;

    // Block 1: Brand & Logo (top-left block)
    const b1x = 40, b1y = 40, b1w = 540, b1h = 140;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.roundRect(b1x, b1y, b1w, b1h, 16); ctx.fill(); ctx.stroke();

    drawLogoOrIcon(ctx, logoImgElement, b1x + 25, b1y + 35, 70, acColor, 2.5);
    ctx.fillStyle = prColor;
    ctx.font = `bold 24px ${font.titleFont}`;
    ctx.fillText(state.logoTextPrimary, b1x + 110, b1y + 42);
    ctx.fillStyle = acColor;
    ctx.font = `bold 16px ${font.monoFont}`;
    ctx.fillText(state.logoTextSecondary, b1x + 110, b1y + 76);

    // Block 2: Portrait Avatar (top-right bento block)
    const b2x = 610, b2y = 40, b2w = 550, b2h = 390;
    ctx.fillStyle = prColor;
    ctx.beginPath(); ctx.roundRect(b2x, b2y, b2w, b2h, 16); ctx.fill(); ctx.stroke();

    // Center circular portrait in Bento box
    const pcx = b2x + 160;
    const pcy = b2y + 195;
    const prd = 140;
    ctx.save();
    ctx.beginPath();
    ctx.arc(pcx, pcy, prd + 8, 0, Math.PI * 2);
    ctx.fillStyle = acColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(pcx, pcy, prd, 0, Math.PI * 2);
    ctx.clip();
    if (portraitImgElement && !state.useDefaultAvatar) {
      ctx.drawImage(portraitImgElement, pcx - prd, pcy - prd, prd * 2, prd * 2);
    } else {
      drawFallbackAvatar(ctx, pcx, pcy, prd);
    }
    ctx.restore();

    // Name labels on the right inside dark bento block
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.font = `bold 32px ${font.titleFont}`;
    ctx.fillText(state.profileName, b2x + 330, b2y + 110);
    ctx.fillStyle = acColor;
    ctx.font = `bold 18px ${font.monoFont}`;
    ctx.fillText(state.profileTitle, b2x + 330, b2y + 160);
    ctx.fillStyle = '#94A3B8';
    ctx.font = `700 16px ${font.bodyFont}`;
    ctx.fillText(state.profilePhone, b2x + 330, b2y + 240);
    drawVectorIcon(ctx, 'phone', b2x + 330, b2y + 200, 22, acColor, 2);

    // Block 3: Primary Copy (left-middle large bento block)
    const b3x = 40, b3y = 200, b3w = 540, b3h = 520;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.roundRect(b3x, b3y, b3w, b3h, 16); ctx.fill(); ctx.stroke();

    const hnY = drawRichText(ctx, state.headline, b3x + 30, b3y + 40, 48, 58, b3w - 60, prColor, acColor, font.titleFont, 'left', '800', 'bold');
    drawRichText(ctx, state.subtext, b3x + 30, hnY + 20, 20, 30, b3w - 60, '#475569', prColor, font.bodyFont, 'left', '500', 'bold');

    // Horizontal grid separator
    ctx.strokeStyle = '#F1F5F9';
    ctx.beginPath(); ctx.moveTo(b3x + 30, b3y + 350); ctx.lineTo(b3x + b3w - 30, b3y + 350); ctx.stroke();

    // Dotted key highlights in block 3
    const keyHighlights = [state.highlight1Text, state.highlight2Text, state.highlight3Text];
    const keyIcons = [state.highlight1Icon, state.highlight2Icon, state.highlight3Icon];
    keyHighlights.forEach((txt, idx) => {
      const hy = b3y + 380 + idx * 42;
      drawVectorIcon(ctx, keyIcons[idx], b3x + 35, hy, 24, acColor, 2);
      ctx.fillStyle = prColor;
      ctx.font = `600 16px ${font.bodyFont}`;
      ctx.fillText(txt, b3x + 75, hy + 2);
    });

    // Block 4: Services Block (bottom large row)
    const b4x = 610, b4y = 450, b4w = 550, b4h = 440;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.roundRect(b4x, b4y, b4w, b4h, 16); ctx.fill(); ctx.stroke();

    ctx.fillStyle = prColor;
    ctx.font = `bold 22px ${font.titleFont}`;
    ctx.fillText('CORE SOLUTIONS', b4x + 30, b4y + 35);

    // List of services
    ctx.save();
    state.services.forEach((srv, sIdx) => {
      const ix = b4x + 30 + (sIdx % 2) * 260;
      const iy = b4y + 90 + Math.floor(sIdx / 2) * 65;
      if (iy < b4y + b4h - 30) {
        drawVectorIcon(ctx, srv.icon, ix, iy, 32, prColor, 2);
        ctx.fillStyle = '#0F172A';
        ctx.font = `bold 16px ${font.bodyFont}`;
        ctx.fillText(srv.title, ix + 45, iy + 5);
      }
    });
    ctx.restore();

    // Block 5: Callout Stack (bottom-left card)
    const b5x = 40, b5y = 740, b5w = 540, b5h = 150;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.roundRect(b5x, b5y, b5w, b5h, 16); ctx.fill(); ctx.stroke();

    drawRichText(ctx, state.sideCalloutHeading, b5x + 30, b5y + 25, 24, 32, b5w - 60, prColor, acColor, font.titleFont, 'left', '700', 'bold');
    drawRichText(ctx, state.sideCalloutText, b5x + 30, b5y + 68, 15, 22, b5w - 60, '#475569', prColor, font.bodyFont, 'left', '500', 'bold');

    ctx.restore();
  }
  // LAYOUT 3: DYNAMIC DIAGONAL SLASH (Sports / Creative Agency)
  else if ((layout as string) === 'diagonal-slash') {
    // Beautiful dynamic visual structure split diagonally
    ctx.fillStyle = theme.lightSectionBg;
    ctx.fillRect(0, 0, W, H);

    // Primary slash color block
    ctx.save();
    ctx.fillStyle = prColor;
    ctx.beginPath();
    ctx.moveTo(W * 0.45, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W, 780);
    ctx.lineTo(W * 0.28, 780);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Slanted golden accent stripes
    ctx.save();
    ctx.strokeStyle = acColor;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(W * 0.45 - 20, 0);
    ctx.lineTo(W * 0.28 - 20, 780);
    ctx.stroke();
    ctx.restore();

    // Left Branding logo
    const lX = 50;
    const lY = 50;
    drawLogoOrIcon(ctx, logoImgElement, lX, lY, 68, prColor, 2);
    ctx.fillStyle = prColor;
    ctx.font = `bold 24px ${font.titleFont}`;
    ctx.fillText(state.logoTextPrimary, lX + 85, lY + 6);
    ctx.fillStyle = acColor;
    ctx.font = `bold 16px ${font.monoFont}`;
    ctx.fillText(state.logoTextSecondary, lX + 85, lY + 36);

    // Left Headline Details
    const textNextY = drawRichText(
      ctx,
      state.headline,
      50,
      175,
      52,
      64,
      560,
      prColor,
      acColor,
      font.titleFont,
      'left',
      '850',
      'bold'
    );

    drawRichText(
      ctx,
      state.subtext,
      50,
      textNextY + 15,
      21,
      32,
      540,
      '#475569',
      prColor,
      font.bodyFont,
      'left',
      '500',
      'bold'
    );

    // Three horizontal bullets at Y=540
    const bulletsY = 520;
    const bX = [50, 240, 430];
    const bTexts = [state.highlight1Text, state.highlight2Text, state.highlight3Text];
    const bIcons = [state.highlight1Icon, state.highlight2Icon, state.highlight3Icon];

    ctx.save();
    bTexts.forEach((txt, idx) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(0,0,0,0.06)';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.roundRect(bX[idx], bulletsY, 175, 100, 12);
      ctx.fill();
      ctx.shadowBlur = 0;

      drawVectorIcon(ctx, bIcons[idx], bX[idx] + 62, bulletsY + 12, 36, prColor, 2);
      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'center';
      ctx.font = `bold 13px ${font.bodyFont}`;
      ctx.fillText(txt, bX[idx] + 175 / 2, bulletsY + 65);
    });
    ctx.restore();

    // Right Portrait setup nested in the dark side
    const scaleCX = W - 250;
    const scaleCY = 310;
    const scaleR = 190;

    // Golden frame shield behind portrait
    ctx.save();
    ctx.beginPath();
    ctx.arc(scaleCX, scaleCY, scaleR + 10, 0, Math.PI * 2);
    ctx.fillStyle = acColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(scaleCX, scaleCY, scaleR, 0, Math.PI * 2);
    ctx.clip();
    if (portraitImgElement && !state.useDefaultAvatar) {
      ctx.drawImage(portraitImgElement, scaleCX - scaleR, scaleCY - scaleR, scaleR * 2, scaleR * 2);
    } else {
      drawFallbackAvatar(ctx, scaleCX, scaleCY, scaleR);
    }
    ctx.restore();

    // Floating nameplate below profile inside dark side
    ctx.save();
    const platX = W - 390;
    const platY = 550;
    const platW = 280;
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0,0,0,0.15)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.roundRect(platX, platY, platW, 140, 16);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#0F172A';
    ctx.textAlign = 'center';
    ctx.font = `bold 30px ${font.titleFont}`;
    ctx.fillText(state.profileName, platX + platW / 2, platY + 18);
    ctx.fillStyle = acColor;
    ctx.font = `bold 16px ${font.monoFont}`;
    ctx.fillText(state.profileTitle, platX + platW / 2, platY + 58);
    ctx.fillStyle = '#475569';
    ctx.font = `700 15px ${font.bodyFont}`;
    ctx.fillText(state.profilePhone, platX + platW / 2, platY + 98);
    ctx.restore();

    // Lower section splits (Y: 760+)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 760, W, 330);

    // OUR SERVICES Title
    ctx.fillStyle = prColor;
    ctx.font = `bold 24px ${font.titleFont}`;
    ctx.fillText('EXPERTISE SOLUTIONS', 50, 792);

    // Draw expertise services
    ctx.save();
    const scX1 = 50, scX2 = 340;
    const scY = 850;
    state.services.forEach((srv, sIdx) => {
      const isC2 = sIdx >= 3;
      const xPos = isC2 ? scX2 : scX1;
      const yPos = scY + (sIdx % 3) * 62;
      if (yPos < 1080) {
        drawVectorIcon(ctx, srv.icon, xPos, yPos + 3, 22, prColor, 2);
        ctx.fillStyle = '#1E293B';
        ctx.font = `bold 18px ${font.bodyFont}`;
        ctx.fillText(srv.title, xPos + 36, yPos + 3);
      }
    });
    ctx.restore();

    // Slogan Partnership card on right bottom corner
    const cardSX = W * 0.54;
    const cardSY = 790;
    ctx.fillStyle = theme.lightSectionBg;
    ctx.beginPath();
    ctx.roundRect(cardSX, cardSY, W * 0.41, 260, 16);
    ctx.fill();

    drawRichText(ctx, state.sideCalloutHeading, cardSX + 25, cardSY + 30, 28, 38, W * 0.35, prColor, acColor, font.titleFont, 'left', '800', 'bold');
    drawRichText(ctx, state.sideCalloutText, cardSX + 25, cardSY + 120, 16, 24, W * 0.35, '#475569', prColor, font.bodyFont, 'left', '500', 'bold');
  }
  // LAYOUT 4: CENTERED DOME (Symmetrical Headshot)
  else {
    // Elegant uniform solid layout
    ctx.fillStyle = theme.lightSectionBg;
    ctx.fillRect(0, 0, W, H);

    // Decorative arch backdrop
    ctx.fillStyle = prColor;
    ctx.beginPath();
    ctx.arc(W / 2, 280, 240, Math.PI, 0);
    ctx.lineTo(W / 2 + 240, 680);
    ctx.lineTo(W / 2 - 240, 680);
    ctx.closePath();
    ctx.fill();

    // Centered Circle Frame inside deep backdrop
    const sCX = W / 2;
    const sCY = 280;
    const sR = 170;

    ctx.beginPath();
    ctx.arc(sCX, sCY, sR + 10, 0, Math.PI * 2);
    ctx.fillStyle = acColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(sCX, sCY, sR, 0, Math.PI * 2);
    ctx.clip();
    if (portraitImgElement && !state.useDefaultAvatar) {
      ctx.drawImage(portraitImgElement, sCX - sR, sCY - sR, sR * 2, sR * 2);
    } else {
      drawFallbackAvatar(ctx, sCX, sCY, sR);
    }
    ctx.restore();

    // Floating centered tag plate directly under portrait (Y=480)
    ctx.save();
    const labelW = 420;
    const labelX = W / 2 - labelW / 2;
    const labelY = 480;

    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0,0,0,0.12)';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.roundRect(labelX, labelY, labelW, 150, 15);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#0F172A';
    ctx.textAlign = 'center';
    ctx.font = `bold 32px ${font.titleFont}`;
    ctx.fillText(state.profileName, W / 2, labelY + 22);
    ctx.fillStyle = acColor;
    ctx.font = `bold 16px ${font.monoFont}`;
    ctx.fillText(state.profileTitle, W / 2, labelY + 65);
    ctx.fillStyle = '#475569';
    ctx.font = `600 16px ${font.bodyFont}`;
    ctx.fillText(state.profilePhone, W / 2, labelY + 105);
    ctx.restore();

    // Brand and logo on top left
    const bxx = 50;
    const byy = 50;
    drawLogoOrIcon(ctx, logoImgElement, bxx, byy, 60, acColor, 2);
    ctx.fillStyle = prColor;
    ctx.font = `bold 22px ${font.titleFont}`;
    ctx.fillText(state.logoTextPrimary, bxx + 75, byy + 6);
    ctx.fillStyle = acColor;
    ctx.font = `bold 14px ${font.monoFont}`;
    ctx.fillText(state.logoTextSecondary, bxx + 75, byy + 32);

    // Center Slogans Below Centered Plate
    const hY = drawRichText(
      ctx,
      state.headline,
      W / 2,
      655,
      44,
      54,
      750,
      prColor,
      acColor,
      font.titleFont,
      'center',
      '800',
      'bold'
    );

    drawRichText(
      ctx,
      state.subtext,
      W / 2,
      hY + 12,
      18,
      28,
      750,
      '#475569',
      prColor,
      font.bodyFont,
      'center',
      '500',
      'bold'
    );

    // Center Services Panel at very bottom container
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 810, W, 280);

    // Services Grid listed center-symmetrically (two columns)
    const gdX1 = 180, gdX2 = 680;
    const gdY = 875;
    state.services.forEach((srv, sIdx) => {
      const isCol2 = sIdx >= 3;
      const x = isCol2 ? gdX2 : gdX1;
      const y = gdY + (sIdx % 3) * 60;
      if (y < 1080) {
        drawVectorIcon(ctx, srv.icon, x, y + 2, 24, prColor, 2);
        ctx.fillStyle = '#1E293B';
        ctx.font = `bold 18px ${font.bodyFont}`;
        ctx.fillText(srv.title, x + 38, y + 2);
      }
    });

    // Separators
    ctx.strokeStyle = '#F1F5F9';
    ctx.beginPath();
    ctx.moveTo(W / 2, 850);
    ctx.lineTo(W / 2, 1070);
    ctx.stroke();
  }

  // 9. SOLID FOOTER INFO ROW BAR (Y: 1090 to 1200) - Shared by all designs!
  // Solid colored footer bar banner
  ctx.fillStyle = prColor;
  ctx.fillRect(0, 1090, W, 110);

  // Little footer accent ribbon strip
  ctx.fillStyle = acColor;
  ctx.fillRect(0, 1192, W, 8);

  // Address text on bottom footer
  const adX = 40;
  const footerCenterY = 1090 + 55; // 1145 (center of 1090 to 1200)
  const iconSize = 26;

  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  // Map Pin
  drawVectorIcon(ctx, 'map_pin', adX, footerCenterY - iconSize / 2, iconSize, acColor, 2.5);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold 15px ${font.bodyFont}`;
  ctx.fillText(state.footerAddress, adX + iconSize + 10, footerCenterY);
  ctx.restore();

  // Telephone contact (Middle column - positioned dynamically to prevent collision)
  const pX = 510;
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  // Telephone Icon
  drawVectorIcon(ctx, 'phone', pX, footerCenterY - iconSize / 2, iconSize, acColor, 2.5);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold 16px ${font.monoFont}`;
  ctx.fillText(state.profilePhone, pX + iconSize + 10, footerCenterY);
  ctx.restore();

  // QR Code on Right
  const qrX = W - 142;
  const qrY = 960; // sits in services area pointing to scanning banner
  const qrSize = 82;

  // Draw Scan badge above QR or under QR
  ctx.save();
  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  // Draw scan connector box
  ctx.roundRect(W - 160, 935, 110, 135, 12);
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#E2E8F0';
  ctx.stroke();

  // Scan text
  ctx.fillStyle = '#475569';
  ctx.textAlign = 'center';
  ctx.font = `bold 10px ${font.monoFont}`;
  ctx.fillText('Scan to', W - 105, 950);
  ctx.fillText('Connect', W - 105, 963);
  ctx.fillText('With Us', W - 105, 976);

  // Render QR Code symmetrically
  drawSynchronousQRCode(ctx, state.qrText, W - 150, 1000, 75, prColor, state.qrLogoBg, logoImgElement);
  ctx.restore();

  // Draw Bottom-most Slogan (Rocket icon) inside solid blue bar
  const rgX = 770;
  const sloganIconSize = 28;
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  drawVectorIcon(ctx, 'rocket', rgX - sloganIconSize - 8, footerCenterY - sloganIconSize / 2, sloganIconSize, acColor, 2.5);
  ctx.restore();

  // Highlight "Digital Success" or some text inside bottom slogan
  const sloganFontSize = 16;
  drawRichText(
    ctx,
    state.footerSlogan,
    rgX + 10,
    footerCenterY - sloganFontSize / 2, // Vertically center within textBaseline 'top'
    sloganFontSize,
    22,
    W - rgX - 40,
    '#FFFFFF',
    acColor,
    font.bodyFont,
    'left',
    'bold',
    'bold'
  );
}
