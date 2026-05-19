import type { CubeFaceId } from '../types/cube';

/** Orden de escaneo recomendado al sostener el cubo con F hacia la cámara. */
export const SCAN_FACE_ORDER: CubeFaceId[] = ['F', 'R', 'L', 'U', 'D', 'B'];

export const FACE_LABELS: Record<CubeFaceId, string> = {
  F: 'Frente',
  R: 'Derecha',
  L: 'Izquierda',
  U: 'Arriba',
  D: 'Abajo',
  B: 'Atrás',
};

export const FACE_HINTS: Record<CubeFaceId, string> = {
  F: 'Mantén la cara frontal hacia la cámara.',
  R: 'Gira el cubo para mostrar la cara derecha.',
  L: 'Gira el cubo para mostrar la cara izquierda.',
  U: 'Inclina el cubo para mostrar la cara superior.',
  D: 'Inclina el cubo para mostrar la cara inferior.',
  B: 'Gira el cubo para mostrar la cara trasera.',
};

/** Color de centro esperado por convención occidental (opcional, referencia). */
export const FACE_CENTER_REFERENCE: Record<CubeFaceId, string> = {
  U: 'W',
  D: 'Y',
  F: 'G',
  B: 'B',
  R: 'R',
  L: 'O',
};
