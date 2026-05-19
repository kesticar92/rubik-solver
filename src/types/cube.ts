/** Colores estándar del cubo Rubik 3x3 (notación de una letra). */
export type CubeColor = 'W' | 'Y' | 'R' | 'O' | 'B' | 'G';

/** Identificadores de cara según notación internacional. */
export type CubeFaceId = 'U' | 'D' | 'L' | 'R' | 'F' | 'B';

/** Nueve stickers por cara, índices 0-8 en orden fila por fila. */
export type CubeFace = CubeColor[];

/** Estado completo del cubo: 6 caras × 9 stickers. */
export type CubeState = Record<CubeFaceId, CubeFace>;

export type ColorSource = 'manual' | 'camera' | 'auto';

export type FaceCapture = {
  faceId: CubeFaceId;
  imageUri?: string;
  stickers: CubeFace;
  source: ColorSource;
};

/** Celda editable durante captura (null = sin asignar). */
export type EditableSticker = CubeColor | null;

export type EditableFace = EditableSticker[];
