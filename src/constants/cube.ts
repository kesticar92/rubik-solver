import type { CubeFaceId } from '../types/cube';

/** Orden URFDLB para string de 54 caracteres (compatible con cubejs / Kociemba). */
export const CUBE_STRING_FACE_ORDER: CubeFaceId[] = ['U', 'R', 'F', 'D', 'L', 'B'];

export const STORAGE_KEYS = {
  HISTORY: '@rubik_solver/history',
} as const;
