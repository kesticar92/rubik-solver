import type { CubeColor } from '../types/cube';
import { ALL_CUBE_COLORS, CUBE_COLOR_HEX } from '../constants/colors';

export type Rgb = { r: number; g: number; b: number };

export function hexToRgb(hex: string): Rgb {
  const normalized = hex.replace('#', '');
  const value = parseInt(normalized, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

export function rgbToHsv({ r, g, b }: Rgb): { h: number; s: number; v: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === rn) {
      h = ((gn - bn) / delta) % 6;
    } else if (max === gn) {
      h = (bn - rn) / delta + 2;
    } else {
      h = (rn - gn) / delta + 4;
    }
    h *= 60;
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : delta / max;
  return { h, s, v: max };
}

function colorDistance(rgb1: Rgb, rgb2: Rgb): number {
  const hsv1 = rgbToHsv(rgb1);
  const hsv2 = rgbToHsv(rgb2);

  const dh = Math.min(Math.abs(hsv1.h - hsv2.h), 360 - Math.abs(hsv1.h - hsv2.h)) / 180;
  const ds = hsv1.s - hsv2.s;
  const dv = hsv1.v - hsv2.v;

  const dr = rgb1.r - rgb2.r;
  const dg = rgb1.g - rgb2.g;
  const db = rgb1.b - rgb2.b;
  const rgbDist = (dr * dr + dg * dg + db * db) / (255 * 255 * 3);

  return dh * 0.35 + Math.abs(ds) * 0.25 + Math.abs(dv) * 0.15 + rgbDist * 0.25;
}

/** Mapea un color RGB al color estándar del cubo más cercano. */
export function mapRgbToCubeColor(rgb: Rgb): CubeColor {
  let best: CubeColor = 'W';
  let bestDistance = Number.POSITIVE_INFINITY;

  for (const color of ALL_CUBE_COLORS) {
    const reference = hexToRgb(CUBE_COLOR_HEX[color]);
    const distance = colorDistance(rgb, reference);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = color;
    }
  }

  return best;
}

export function parseHexColor(hex: string): Rgb | null {
  const match = /^#?([0-9A-Fa-f]{6})$/.exec(hex.trim());
  if (!match) return null;
  return hexToRgb(`#${match[1]}`);
}
