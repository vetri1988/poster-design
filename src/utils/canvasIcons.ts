/**
 * Procedural Vector Drawing Helpers for HTML5 Canvas
 * Draws sharp, scalable, color-customizable icons directly onto the 2D context.
 * These are tailored for corporate business, agency, and marketing graphics.
 */

export type IconType =
  | 'logo'
  | 'target'
  | 'bulb'
  | 'chart'
  | 'megaphone'
  | 'monitor'
  | 'code'
  | 'nfc'
  | 'thumbs_up'
  | 'pencil'
  | 'search'
  | 'phone'
  | 'map_pin'
  | 'rocket'
  | 'mail'
  | 'globe'
  | 'user'
  | 'shield'
  | 'star'
  | 'award';

export function drawVectorIcon(
  ctx: CanvasRenderingContext2D,
  type: IconType,
  x: number,
  y: number,
  size: number,
  color: string,
  lineWidth = 2
) {
  ctx.save();
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const r = size / 2;
  const cx = x + r;
  const cy = y + r;

  switch (type) {
    case 'logo': {
      // Circle frame
      ctx.arc(cx, cy, r - lineWidth, 0, Math.PI * 2);
      ctx.stroke();

      // Rising chart bars inside
      const barColor = color;
      ctx.fillStyle = barColor;

      // Draw 3 rising columns
      const gap = size * 0.08;
      const colW = size * 0.12;
      const baseLine = cy + r * 0.4;

      // Column 1
      ctx.fillRect(cx - colW * 1.5 - gap, baseLine - size * 0.2, colW, size * 0.2);
      // Column 2
      ctx.fillRect(cx - colW * 0.5, baseLine - size * 0.35, colW, size * 0.35);
      // Column 3
      ctx.fillRect(cx + colW * 0.5 + gap, baseLine - size * 0.5, colW, size * 0.5);

      // Arrow path looping up
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.6, baseLine - size * 0.1);
      ctx.quadraticCurveTo(cx, baseLine - size * 0.4, cx + r * 0.6, cy - r * 0.4);
      ctx.strokeStyle = '#EF4444'; // Always a vibrant accent color for our logo arrow
      ctx.lineWidth = lineWidth * 1.5;
      ctx.stroke();

      // Arrowhead
      ctx.beginPath();
      ctx.moveTo(cx + r * 0.6 - size * 0.15, cy - r * 0.4);
      ctx.lineTo(cx + r * 0.6, cy - r * 0.4);
      ctx.lineTo(cx + r * 0.6, cy - r * 0.4 + size * 0.15);
      ctx.fillStyle = '#EF4444';
      ctx.fill();
      break;
    }

    case 'target': {
      // Outer bullseye ring
      ctx.arc(cx, cy, r - lineWidth, 0, Math.PI * 2);
      ctx.stroke();

      // Middle ring
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.6, 0, Math.PI * 2);
      ctx.stroke();

      // Center solid core
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.25, 0, Math.PI * 2);
      ctx.fill();

      // Arrow diagonal pierce
      ctx.beginPath();
      ctx.moveTo(cx - r * 1.1, cy + r * 1.1);
      ctx.lineTo(cx + r * 0.3, cy - r * 0.3);
      ctx.stroke();
      break;
    }

    case 'bulb': {
      // Lightbulb glass body
      ctx.moveTo(cx - r * 0.4, cy + r * 0.3);
      ctx.bezierCurveTo(cx - r * 0.8, cy - r * 0.2, cx - r * 0.6, cy - r * 0.8, cx, cy - r * 0.8);
      ctx.bezierCurveTo(cx + r * 0.6, cy - r * 0.8, cx + r * 0.8, cy - r * 0.2, cx + r * 0.4, cy + r * 0.3);
      // Neck
      ctx.lineTo(cx + r * 0.25, cy + r * 0.5);
      ctx.lineTo(cx - r * 0.25, cy + r * 0.5);
      ctx.closePath();
      ctx.stroke();

      // Filament
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.15, cy + r * 0.2);
      ctx.lineTo(cx - r * 0.15, cy - r * 0.2);
      ctx.lineTo(cx + r * 0.15, cy - r * 0.2);
      ctx.lineTo(cx + r * 0.15, cy + r * 0.2);
      ctx.stroke();

      // Screw base threads
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.2, cy + r * 0.58);
      ctx.lineTo(cx + r * 0.2, cy + r * 0.58);
      ctx.moveTo(cx - r * 0.15, cy + r * 0.68);
      ctx.lineTo(cx + r * 0.15, cy + r * 0.68);
      ctx.stroke();
      break;
    }

    case 'chart': {
      // Axes lines
      ctx.moveTo(cx - r * 0.8, cy + r * 0.7);
      ctx.lineTo(cx - r * 0.8, cy - r * 0.7);
      ctx.moveTo(cx - r * 0.8, cy + r * 0.7);
      ctx.lineTo(cx + r * 0.8, cy + r * 0.7);
      ctx.stroke();

      // Floating lines with markers
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.6, cy + r * 0.4);
      ctx.lineTo(cx - r * 0.1, cy - r * 0.1);
      ctx.lineTo(cx + r * 0.3, cy + r * 0.2);
      ctx.lineTo(cx + r * 0.7, cy - r * 0.5);
      ctx.stroke();

      // Solid circles on vertices
      const vertices = [
        [cx - r * 0.6, cy + r * 0.4],
        [cx - r * 0.1, cy - r * 0.1],
        [cx + r * 0.3, cy + r * 0.2],
        [cx + r * 0.7, cy - r * 0.5],
      ];
      ctx.fillStyle = color;
      vertices.forEach(([vx, vy]) => {
        ctx.beginPath();
        ctx.arc(vx, vy, size * 0.08, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }

    case 'megaphone': {
      // Megaphone body cone
      ctx.moveTo(cx - r * 0.5, cy - r * 0.15);
      ctx.lineTo(cx + r * 0.25, cy - r * 0.45);
      ctx.lineTo(cx + r * 0.25, cy + r * 0.45);
      ctx.lineTo(cx - r * 0.5, cy + r * 0.15);
      ctx.closePath();
      ctx.stroke();

      // Handle
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.2, cy + r * 0.1);
      ctx.lineTo(cx - r * 0.2, cy + r * 0.45);
      ctx.lineTo(cx - r * 0.05, cy + r * 0.45);
      ctx.lineTo(cx - r * 0.05, cy + r * 0.1);
      ctx.stroke();

      // Rounded cap-end (back piece)
      ctx.beginPath();
      ctx.ellipse(cx - r * 0.5, cy, r * 0.08, r * 0.15, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Mouth opening oval
      ctx.beginPath();
      ctx.ellipse(cx + r * 0.25, cy, r * 0.12, r * 0.45, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Audio broadcast waves in front
      ctx.beginPath();
      ctx.arc(cx + r * 0.45, cy, r * 0.25, -Math.PI / 4, Math.PI / 4);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + r * 0.55, cy, r * 0.45, -Math.PI / 4, Math.PI / 4);
      ctx.stroke();
      break;
    }

    case 'monitor': {
      // Monitor screen frame
      const w = size * 0.85;
      const h = size * 0.55;
      ctx.rect(cx - w / 2, cy - h / 1.6, w, h);
      ctx.stroke();

      // Stand neck
      ctx.beginPath();
      ctx.moveTo(cx - size * 0.1, cy - h / 1.6 + h);
      ctx.lineTo(cx - size * 0.15, cy + r * 0.6);
      ctx.lineTo(cx + size * 0.15, cy + r * 0.6);
      ctx.lineTo(cx + size * 0.1, cy - h / 1.6 + h);
      ctx.stroke();

      // Stand base
      ctx.beginPath();
      ctx.moveTo(cx - size * 0.3, cy + r * 0.6);
      ctx.lineTo(cx + size * 0.3, cy + r * 0.6);
      ctx.stroke();

      // Inside layout detail wireframe
      ctx.beginPath();
      const topY = cy - h / 1.6;
      ctx.moveTo(cx - w / 2 + size * 0.1, topY + size * 0.15);
      ctx.lineTo(cx + w / 2 - size * 0.1, topY + size * 0.15);
      ctx.moveTo(cx - w / 2 + size * 0.1, topY + size * 0.3);
      ctx.lineTo(cx - w / 2 + size * 0.4, topY + size * 0.3);
      ctx.moveTo(cx - w / 2 + size * 0.1, topY + size * 0.4);
      ctx.lineTo(cx - w / 2 + size * 0.35, topY + size * 0.4);
      ctx.stroke();
      break;
    }

    case 'code': {
      // Circle backdrop frame
      ctx.arc(cx, cy, r - lineWidth, 0, Math.PI * 2);
      ctx.stroke();

      // Left bracket `<`
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.15, cy - r * 0.4);
      ctx.lineTo(cx - r * 0.45, cy);
      ctx.lineTo(cx - r * 0.15, cy + r * 0.4);
      ctx.stroke();

      // Right bracket `>`
      ctx.beginPath();
      ctx.moveTo(cx + r * 0.15, cy - r * 0.4);
      ctx.lineTo(cx + r * 0.45, cy);
      ctx.lineTo(cx + r * 0.15, cy + r * 0.4);
      ctx.stroke();

      // Center slash `/`
      ctx.beginPath();
      ctx.moveTo(cx + r * 0.1, cy - r * 0.5);
      ctx.lineTo(cx - r * 0.1, cy + r * 0.5);
      ctx.stroke();
      break;
    }

    case 'nfc': {
      // Two overlapping rounded transaction card profiles
      const cw = size * 0.55;
      const ch = size * 0.4;

      // Card 1 (back, slightly offset)
      ctx.roundRect(cx - cw * 0.7, cy - ch * 0.7, cw, ch, size * 0.06);
      ctx.stroke();

      // Card 2 (front)
      ctx.beginPath();
      ctx.roundRect(cx - cw * 0.3, cy - ch * 0.3, cw, ch, size * 0.06);
      ctx.fillStyle = ctx.strokeStyle;
      ctx.stroke();

      // Wireless signal indicator on card 2
      ctx.beginPath();
      ctx.arc(cx + cw * 0.1, cy - ch * 0.1, size * 0.12, -Math.PI / 3, Math.PI / 3);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + cw * 0.1, cy - ch * 0.1, size * 0.22, -Math.PI / 3, Math.PI / 3);
      ctx.stroke();
      break;
    }

    case 'thumbs_up': {
      // Thumbs up hand silhouette
      ctx.moveTo(cx - r * 0.7, cy + r * 0.1);
      ctx.lineTo(cx - r * 0.7, cy + r * 0.7);
      ctx.lineTo(cx - r * 0.4, cy + r * 0.7);
      ctx.lineTo(cx - r * 0.4, cy + r * 0.1);
      ctx.closePath();
      ctx.stroke();

      // Thumb
      ctx.moveTo(cx - r * 0.4, cy);
      ctx.bezierCurveTo(cx - r * 0.3, cy - r * 0.5, cx, cy - r * 0.7, cx + r * 0.1, cy - r * 0.5);
      ctx.bezierCurveTo(cx + r * 0.15, cy - r * 0.3, cx - r * 0.1, cy - r * 0.1, cx, cy);

      // Four fingers
      ctx.lineTo(cx + r * 0.6, cy);
      ctx.bezierCurveTo(cx + r * 0.7, cy, cx + r * 0.7, cy + r * 0.15, cx + r * 0.5, cy + r * 0.15);
      ctx.lineTo(cx + r * 0.55, cy + r * 0.15);
      ctx.bezierCurveTo(cx + r * 0.65, cy + r * 0.15, cx + r * 0.65, cy + r * 0.3, cx + r * 0.45, cy + r * 0.3);
      ctx.lineTo(cx + r * 0.5, cy + r * 0.3);
      ctx.bezierCurveTo(cx + r * 0.6, cy + r * 0.3, cx + r * 0.6, cy + r * 0.45, cx + r * 0.38, cy + r * 0.45);
      ctx.lineTo(cx + r * 0.4, cy + r * 0.45);
      ctx.bezierCurveTo(cx + r * 0.5, cy + r * 0.45, cx + r * 0.5, cy + r * 0.6, cx - r * 0.4, cy + r * 0.6);
      ctx.stroke();
      break;
    }

    case 'pencil': {
      // Slanted writing pencil
      ctx.moveTo(cx - r * 0.6, cy + r * 0.6);
      ctx.lineTo(cx - r * 0.7, cy + r * 0.7); // tip
      ctx.lineTo(cx - r * 0.6, cy + r * 0.6);

      // Pencil block
      ctx.lineTo(cx + r * 0.4, cy - r * 0.4);
      ctx.lineTo(cx + r * 0.7, cy - r * 0.1);
      ctx.lineTo(cx - r * 0.4, cy + r * 1.0);
      ctx.closePath();
      ctx.stroke();

      // Sharp tip area
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.4, cy + r * 0.4);
      ctx.lineTo(cx - r * 0.55, cy + r * 0.4);
      ctx.lineTo(cx - r * 0.4, cy + r * 0.55);
      ctx.closePath();
      ctx.fill();

      // Small creative sparks or lines underneath
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.8, cy + r * 0.5);
      ctx.quadraticCurveTo(cx - r * 0.9, cy + r * 0.8, cx - r * 0.5, cy + r * 0.8);
      ctx.stroke();
      break;
    }

    case 'search': {
      // Loop lens ring
      ctx.arc(cx - r * 0.15, cy - r * 0.15, r * 0.5 - lineWidth, 0, Math.PI * 2);
      ctx.stroke();

      // Slanted handle
      ctx.beginPath();
      ctx.moveTo(cx + r * 0.2, cy + r * 0.2);
      ctx.lineTo(cx + r * 0.75, cy + r * 0.75);
      ctx.stroke();

      // Reflection spark inside lens
      ctx.beginPath();
      ctx.arc(cx - r * 0.35, cy - r * 0.35, size * 0.05, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      break;
    }

    case 'phone': {
      // Clean modern mobile/smartphone outline that cannot be confused with text "+1"
      const pw = size * 0.44;
      const ph = size * 0.78;
      ctx.roundRect(cx - pw / 2, cy - ph / 2, pw, ph, size * 0.08);
      ctx.stroke();

      // Speaker line on top
      ctx.beginPath();
      ctx.moveTo(cx - size * 0.08, cy - ph / 2 + size * 0.08);
      ctx.lineTo(cx + size * 0.08, cy - ph / 2 + size * 0.08);
      ctx.stroke();

      // Home button or indicator circle at bottom
      ctx.beginPath();
      ctx.arc(cx, cy + ph / 2 - size * 0.1, size * 0.04, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'map_pin': {
      // Map teardrop pin
      ctx.moveTo(cx, cy + r * 0.75);
      ctx.bezierCurveTo(cx - r * 0.75, cy - r * 0.1, cx - r * 0.6, cy - r * 0.7, cx, cy - r * 0.7);
      ctx.bezierCurveTo(cx + r * 0.6, cy - r * 0.7, cx + r * 0.75, cy - r * 0.1, cx, cy + r * 0.75);
      ctx.closePath();
      ctx.stroke();

      // Center hollow point
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.15, r * 0.22, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'rocket': {
      // Rocket angled upward right
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-Math.PI / 4);

      // Rocket body cap capsule
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.85);
      ctx.bezierCurveTo(-r * 0.35, -r * 0.4, -r * 0.35, r * 0.4, -r * 0.35, r * 0.5);
      ctx.lineTo(r * 0.35, r * 0.5);
      ctx.bezierCurveTo(r * 0.35, r * 0.4, r * 0.35, -r * 0.4, 0, -r * 0.85);
      ctx.closePath();
      ctx.stroke();

      // Left wing
      ctx.beginPath();
      ctx.moveTo(-r * 0.35, r * 0.1);
      ctx.lineTo(-r * 0.65, r * 0.5);
      ctx.lineTo(-r * 0.35, r * 0.4);
      ctx.closePath();
      ctx.stroke();

      // Right wing
      ctx.beginPath();
      ctx.moveTo(r * 0.35, r * 0.1);
      ctx.lineTo(r * 0.65, r * 0.5);
      ctx.lineTo(r * 0.35, r * 0.4);
      ctx.closePath();
      ctx.stroke();

      // Thruster base + orange flame
      ctx.beginPath();
      ctx.moveTo(-r * 0.15, r * 0.5);
      ctx.lineTo(-r * 0.15, r * 0.6);
      ctx.lineTo(r * 0.15, r * 0.6);
      ctx.lineTo(r * 0.15, r * 0.5);
      ctx.closePath();
      ctx.stroke();

      // Custom hot orange booster fire
      ctx.beginPath();
      ctx.moveTo(-r * 0.15, r * 0.6);
      ctx.bezierCurveTo(-r * 0.25, r * 0.9, 0, r * 1.15, 0, r * 1.15);
      ctx.bezierCurveTo(0, r * 1.15, r * 0.25, r * 0.9, r * 0.15, r * 0.6);
      ctx.closePath();
      ctx.fillStyle = '#FBBF24'; // beautiful gold orange fire
      ctx.fill();

      // Little rocket cabin window
      ctx.beginPath();
      ctx.arc(0, -r * 0.1, r * 0.16, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
      break;
    }

    case 'mail': {
      // Message envelope
      ctx.rect(cx - r * 0.8, cy - r * 0.5, r * 1.6, r * 1.0);
      ctx.stroke();

      // Flap folds
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.8, cy - r * 0.5);
      ctx.lineTo(cx, cy + r * 0.05);
      ctx.lineTo(cx + r * 0.8, cy - r * 0.5);
      ctx.stroke();
      break;
    }

    case 'globe': {
      // Globe grid structure
      ctx.arc(cx, cy, r - lineWidth, 0, Math.PI * 2);
      ctx.stroke();

      // Horizontal equator
      ctx.beginPath();
      ctx.moveTo(cx - r, cy);
      ctx.lineTo(cx + r, cy);
      ctx.stroke();

      // Longitudinal lines (ellipses)
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 0.4, r - lineWidth, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 0.75, r - lineWidth, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'user': {
      // User outline profile silhouette
      // Head circle
      ctx.arc(cx, cy - r * 0.2, r * 0.35 - lineWidth, 0, Math.PI * 2);
      ctx.stroke();

      // Shoulder neck harness arc
      ctx.beginPath();
      ctx.arc(cx, cy + r * 0.9, r * 0.75, -Math.PI + 0.3, -0.3);
      ctx.stroke();
      break;
    }

    case 'shield': {
      // Shield outline
      ctx.moveTo(cx, cy - r * 0.75);
      ctx.lineTo(cx + r * 0.65, cy - r * 0.75);
      ctx.quadraticCurveTo(cx + r * 0.65, cy + r * 0.1, cx, cy + r * 0.85);
      ctx.quadraticCurveTo(cx - r * 0.65, cy + r * 0.1, cx - r * 0.65, cy - r * 0.75);
      ctx.closePath();
      ctx.stroke();

      // Star emblem inside
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.35);
      ctx.lineTo(cx + r * 0.09, cy - r * 0.12);
      ctx.lineTo(cx + r * 0.3, cy - r * 0.12);
      ctx.lineTo(cx + r * 0.14, cy + r * 0.05);
      ctx.lineTo(cx + r * 0.2, cy + r * 0.3);
      ctx.lineTo(cx, cy + r * 0.15);
      ctx.lineTo(cx - r * 0.2, cy + r * 0.3);
      ctx.lineTo(cx - r * 0.14, cy + r * 0.05);
      ctx.lineTo(cx - r * 0.3, cy - r * 0.12);
      ctx.lineTo(cx - r * 0.09, cy - r * 0.12);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      break;
    }

    case 'star': {
      // Star rating badge
      ctx.moveTo(cx, cy - r * 0.8);
      ctx.lineTo(cx + r * 0.24, cy - r * 0.24);
      ctx.lineTo(cx + r * 0.8, cy - r * 0.24);
      ctx.lineTo(cx + r * 0.36, cy + r * 0.12);
      ctx.lineTo(cx + r * 0.52, cy + r * 0.72);
      ctx.lineTo(cx, cy + r * 0.36);
      ctx.lineTo(cx - r * 0.52, cy + r * 0.72);
      ctx.lineTo(cx - r * 0.36, cy + r * 0.12);
      ctx.lineTo(cx - r * 0.8, cy - r * 0.24);
      ctx.lineTo(cx - r * 0.24, cy - r * 0.24);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'award': {
      // Ribbon award rosette
      ctx.arc(cx, cy - r * 0.15, r * 0.5 - lineWidth, 0, Math.PI * 2);
      ctx.stroke();

      // Inner star / check
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.15, r * 0.3, 0, Math.PI * 2);
      ctx.stroke();

      // Ribbon tails
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.22, cy + r * 0.25);
      ctx.lineTo(cx - r * 0.42, cy + r * 0.85);
      ctx.lineTo(cx - r * 0.12, cy + r * 0.7);
      ctx.lineTo(cx + r * 0.12, cy + r * 0.7);
      ctx.lineTo(cx + r * 0.42, cy + r * 0.85);
      ctx.lineTo(cx + r * 0.22, cy + r * 0.25);
      ctx.stroke();
      break;
    }

    default: {
      // Fallback simple circle bullet
      ctx.arc(cx, cy, size * 0.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }

  ctx.restore();
}
