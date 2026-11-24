import { segmentGraphemes } from './unicode';

export const frameWidth = 640;
export const frameHeight = 240;
export const fps = 20;
export type Motion = 'Glow' | 'Wave' | 'Typewriter';
export type Lettering = { text: string; motion: Motion; ink: string; background: string; seconds: number };

export function drawLettering(ctx: CanvasRenderingContext2D, settings: Lettering, phase: number) {
  const { text, motion, ink, background } = settings;
  ctx.save();
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, frameWidth, frameHeight);
  ctx.font = 'bold 82px system-ui, sans-serif';
  const chars = segmentGraphemes(text);
  const width = motion === 'Wave'
    ? chars.reduce((sum, char) => sum + ctx.measureText(char).width, 0)
    : ctx.measureText(text).width;
  const scale = Math.min(1, (frameWidth - 64) / Math.max(1, width));
  ctx.translate(frameWidth / 2, frameHeight / 2);
  ctx.scale(scale, scale);
  ctx.fillStyle = ink;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  let x = -width / 2;
  const angle = phase * Math.PI * 2;
  if (motion === 'Wave') {
    for (const [i, char] of chars.entries()) {
      ctx.fillText(char, x, 16 * Math.sin(angle + i * 0.6));
      x += ctx.measureText(char).width;
    }
  } else if (motion === 'Glow') {
    ctx.shadowColor = ink;
    ctx.shadowBlur = 13 + 12 * Math.sin(angle);
    ctx.globalAlpha = 0.8 + 0.2 * Math.sin(angle);
    ctx.fillText(text, x, 0);
  } else {
    ctx.fillText(chars.slice(0, Math.min(chars.length, Math.floor(phase * 1.4 * chars.length) + 1)).join(''), x, 0);
  }
  ctx.restore();
}
