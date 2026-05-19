import type { CubeState } from '../types/cube';
import { CUBE_STRING_FACE_ORDER } from '../constants/cube';

/**
 * Convierte CubeState a string de 54 caracteres en orden URFDLB.
 * Compatible con cubejs y preparado para adaptadores Kociemba.
 */
export function cubeStateToFaceString(state: CubeState): string {
  return CUBE_STRING_FACE_ORDER.map((faceId) => state[faceId].join('')).join('');
}

/**
 * Parsea un string URFDLB de 54 caracteres a CubeState.
 */
export function faceStringToCubeState(faceString: string): CubeState {
  if (faceString.length !== 54) {
    throw new Error(`Se esperaban 54 caracteres, se recibieron ${faceString.length}`);
  }
  const state = {} as CubeState;
  CUBE_STRING_FACE_ORDER.forEach((faceId, faceIndex) => {
    const start = faceIndex * 9;
    state[faceId] = faceString.slice(start, start + 9).split('') as CubeState[typeof faceId];
  });
  return state;
}
