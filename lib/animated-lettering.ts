import { segmentGraphemes } from './unicode';

export const fps = 20;
export const formats = {
  Banner: [640, 240], Square: [480, 480], Story: [360, 640],
} as const;
export const typefaces = {
  Editorial: 'italic 700 SIZEpx Georgia, serif',
  Display: '400 SIZEpx Anton, Impact, sans-serif',
  Mono: '700 SIZEpx ui-monospace, monospace',
  Rounded: '400 SIZEpx "Luckiest Guy", system-ui, sans-serif',
  Sans: '700 SIZEpx system-ui, sans-serif',
};
export type Motion = 'Glow' | 'Wave' | 'Typewriter' | 'Echo' | 'Bounce' | 'Shimmer';
export type Backdrop = 'Solid' | 'Orbit' | 'Grid';
type Look = { motion: Motion; face: keyof typeof typefaces; ink: string; background: string; backdrop: Backdrop };
export type Lettering = Look & { text: string; seconds: number; format: keyof typeof formats; size: number };
export const presets: (Look & { name: string; sample: string })[] = [
  { name: 'Neon pulse', sample: 'After hours', motion: 'Glow', face: 'Editorial', ink: '#d5ecff', background: '#271653', backdrop: 'Orbit' },
  { name: 'Tidal wave', sample: 'Ripple', motion: 'Wave', face: 'Display', ink: '#084c46', background: '#99edd3', backdrop: 'Solid' },
  { name: 'Typewriter', sample: 'Terminal', motion: 'Typewriter', face: 'Mono', ink: '#ceffa6', background: '#153a2d', backdrop: 'Grid' },
  { name: 'Echo trail', sample: 'ECHO', motion: 'Echo', face: 'Display', ink: '#52234e', background: '#feb7ab', backdrop: 'Solid' },
  { name: 'Letter bounce', sample: 'Bounce!', motion: 'Bounce', face: 'Rounded', ink: '#482600', background: '#ffcf59', backdrop: 'Solid' },
  { name: 'Light sweep', sample: 'Gleam', motion: 'Shimmer', face: 'Editorial', ink: '#f4c9ff', background: '#511e46', backdrop: 'Grid' },
];
export const initialLettering: Lettering = { ...presets[0], text: 'After hours', seconds: 2, format: 'Banner', size: 100 };
export const fontSpec = (face: Lettering['face'], size: number) => typefaces[face].replace('SIZE', String(size));

function paintBackdrop(ctx: CanvasRenderingContext2D, look: Look, w: number, h: number) {
  ctx.fillStyle = look.background;
  ctx.fillRect(0, 0, w, h);
  if (look.backdrop === 'Solid') return;
  ctx.save();
  ctx.strokeStyle = look.ink;
  ctx.lineWidth = w / 900;
  ctx.globalAlpha = 0.15;
  ctx.beginPath();
  if (look.backdrop === 'Orbit') {
    const glow = ctx.createRadialGradient(w * 0.62, h * 0.56, 0, w * 0.62, h * 0.56, w * 0.65);
    glow.addColorStop(0, look.ink);
    glow.addColorStop(1, look.background);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.53, w * (0.48 + i * 0.05), h * (0.32 + i * 0.05), -0.23, 0, 2 * Math.PI);
      ctx.stroke();
    }
  } else {
    const step = w / 20;
    for (let x = 0; x <= w; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    for (let y = 0; y <= h; y += step) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();
  }
  ctx.restore();
}

export function drawLettering(ctx: CanvasRenderingContext2D, settings: Lettering, phase: number) {
  const { text, motion, ink } = settings;
  const { width: w, height: h } = ctx.canvas;
  ctx.save();
  paintBackdrop(ctx, settings, w, h);
  const size = Math.min(h * 0.46, w * 0.2) * settings.size / 100;
  ctx.font = fontSpec(settings.face, size);
  const chars = segmentGraphemes(text);
  const perLetter = motion === 'Wave' || motion === 'Bounce';
  const widths = perLetter ? chars.map(ch => ctx.measureText(ch).width) : [];
  const width = perLetter ? widths.reduce((sum, value) => sum + value, 0) : ctx.measureText(text).width;
  const scale = Math.min(1, w * 0.85 / Math.max(1, width));
  ctx.translate(w / 2, h / 2);
  ctx.scale(scale, scale);
  ctx.fillStyle = ink;
  ctx.textBaseline = 'middle';
  let x = -width / 2;
  const angle = phase * Math.PI * 2;
  if (perLetter) {
    chars.forEach((ch, i) => {
      const sway = Math.sin(angle - i * 0.65);
      const y = motion === 'Wave' ? size * 0.15 * sway : size * (0.1 - 0.33 * Math.max(0, sway));
      ctx.fillText(ch, x, y);
      x += widths[i];
    });
  } else if (motion === 'Typewriter') {
    const visible = chars.slice(0, Math.min(chars.length, Math.floor(phase * 1.4 * chars.length) + 1)).join('');
    ctx.fillText(visible, x, 0);
    if (text && phase % 0.5 < 0.32) ctx.fillRect(x + ctx.measureText(visible).width + size * 0.025, size * 0.33, size * 0.28, size * 0.06);
  } else {
    if (motion === 'Glow') {
      ctx.shadowColor = ink;
      ctx.shadowBlur = size * (0.15 + 0.12 * Math.sin(angle));
      ctx.globalAlpha = 0.87 + 0.13 * Math.sin(angle);
    } else if (motion === 'Echo') {
      for (let i = 3; i > 0; i--) {
        ctx.globalAlpha = 0.32 / i;
        ctx.fillText(text, x + size * 0.055 * i * Math.cos(angle), size * 0.055 * i * Math.sin(angle));
      }
      ctx.globalAlpha = 1;
    } else {
      const highlight = -width / 2 - size + (width + 2 * size) * phase;
      const beam = ctx.createLinearGradient(highlight - size * 0.5, 0, highlight + size * 0.5, -size * 0.3);
      beam.addColorStop(0, ink);
      beam.addColorStop(0.5, '#ffffff');
      beam.addColorStop(1, ink);
      ctx.fillStyle = beam;
    }
    ctx.fillText(text, x, 0);
  }
  ctx.restore();
}
