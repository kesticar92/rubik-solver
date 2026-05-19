import { applyMove, getCubeStateAtStep } from '../src/domain/cubeEngine';
import { cubeStateToFaceString } from '../src/domain/cubeMapper';
import type { CubeState } from '../src/types/cube';

const solved: CubeState = {
  U: Array(9).fill('W') as CubeState['U'],
  D: Array(9).fill('Y') as CubeState['D'],
  L: Array(9).fill('O') as CubeState['L'],
  R: Array(9).fill('R') as CubeState['R'],
  F: Array(9).fill('G') as CubeState['F'],
  B: Array(9).fill('B') as CubeState['B'],
};

function statesEqual(a: CubeState, b: CubeState): boolean {
  return cubeStateToFaceString(a) === cubeStateToFaceString(b);
}

describe('cubeEngine', () => {
  it('un movimiento y su inverso restauran el cubo', () => {
    const scrambled = applyMove(solved, 'R');
    const restored = applyMove(scrambled, "R'");
    expect(statesEqual(restored, solved)).toBe(true);
  });

  it('un movimiento doble equivale a dos giros', () => {
    const once = applyMove(applyMove(solved, 'U'), 'U');
    const twice = applyMove(solved, 'U2');
    expect(statesEqual(once, twice)).toBe(true);
  });

  it('calcula el estado en el paso N', () => {
    const atStep2 = getCubeStateAtStep(solved, ['R', 'U'], 2);
    const manual = applyMove(applyMove(solved, 'R'), 'U');
    expect(statesEqual(atStep2, manual)).toBe(true);
  });
});
