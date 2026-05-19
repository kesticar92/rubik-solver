import { cubeStateToFaceString, faceStringToCubeState } from '../src/domain/cubeMapper';
import type { CubeState } from '../src/types/cube';

const solved: CubeState = {
  U: Array(9).fill('W') as CubeState['U'],
  R: Array(9).fill('R') as CubeState['R'],
  F: Array(9).fill('G') as CubeState['F'],
  D: Array(9).fill('Y') as CubeState['D'],
  L: Array(9).fill('O') as CubeState['L'],
  B: Array(9).fill('B') as CubeState['B'],
};

describe('cubeMapper', () => {
  it('convierte CubeState a string de 54 caracteres URFDLB', () => {
    const str = cubeStateToFaceString(solved);
    expect(str).toHaveLength(54);
    expect(str.slice(0, 9)).toBe('WWWWWWWWW');
    expect(str.slice(9, 18)).toBe('RRRRRRRRR');
  });

  it('reconstruye CubeState desde string', () => {
    const str = cubeStateToFaceString(solved);
    const restored = faceStringToCubeState(str);
    expect(restored.U).toEqual(solved.U);
    expect(restored.F).toEqual(solved.F);
  });

  it('lanza error si el string no tiene 54 caracteres', () => {
    expect(() => faceStringToCubeState('ABC')).toThrow();
  });
});
