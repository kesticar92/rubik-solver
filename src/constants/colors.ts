import type { CubeColor } from '../types/cube';

/** Colores hex visuales para cada sticker del cubo. */
export const CUBE_COLOR_HEX: Record<CubeColor, string> = {
  W: '#FFFFFF',
  Y: '#FFD500',
  R: '#B71234',
  O: '#FF5800',
  B: '#0046AD',
  G: '#009B48',
};

export const CUBE_COLOR_LABELS: Record<CubeColor, string> = {
  W: 'Blanco',
  Y: 'Amarillo',
  R: 'Rojo',
  O: 'Naranja',
  B: 'Azul',
  G: 'Verde',
};

export const ALL_CUBE_COLORS: CubeColor[] = ['W', 'Y', 'R', 'O', 'B', 'G'];
