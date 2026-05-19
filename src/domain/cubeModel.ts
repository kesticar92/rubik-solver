import type { CubeColor, CubeFace, CubeFaceId, CubeState, EditableFace } from '../types/cube';
import { SCAN_FACE_ORDER } from '../constants/faces';

export function createEmptyCubeState(): CubeState {
  const emptyFace = (): CubeFace => Array(9).fill('W') as CubeFace;
  return {
    U: emptyFace(),
    D: emptyFace(),
    L: emptyFace(),
    R: emptyFace(),
    F: emptyFace(),
    B: emptyFace(),
  };
}

export function createEmptyEditableFace(): EditableFace {
  return Array(9).fill(null);
}

export function isFaceComplete(face: EditableFace): boolean {
  return face.every((sticker) => sticker !== null);
}

export function editableFaceToCubeFace(face: EditableFace): CubeFace {
  return face.map((c) => c ?? 'W') as CubeFace;
}

export function buildCubeStateFromCaptures(
  captures: Partial<Record<CubeFaceId, CubeFace>>,
): CubeState {
  const state = createEmptyCubeState();
  for (const faceId of SCAN_FACE_ORDER) {
    if (captures[faceId]) {
      state[faceId] = [...captures[faceId]!];
    }
  }
  return state;
}

export function getAllStickers(state: CubeState): CubeColor[] {
  const stickers: CubeColor[] = [];
  for (const faceId of SCAN_FACE_ORDER) {
    stickers.push(...state[faceId]);
  }
  return stickers;
}

export function countColors(state: CubeState): Record<CubeColor, number> {
  const counts: Record<CubeColor, number> = {
    W: 0,
    Y: 0,
    R: 0,
    O: 0,
    B: 0,
    G: 0,
  };
  for (const sticker of getAllStickers(state)) {
    counts[sticker] += 1;
  }
  return counts;
}

export function isCubeComplete(state: CubeState): boolean {
  return SCAN_FACE_ORDER.every((faceId) => state[faceId]?.length === 9);
}
