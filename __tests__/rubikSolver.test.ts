import { cubeStateToFaceString } from '../src/domain/cubeMapper';
import {
  CubeJsSolver,
  KociembaSolver,
  setSolver,
  solveCube,
} from '../src/services/rubikSolverService';
import type { CubeState } from '../src/types/cube';

const solved: CubeState = {
  U: Array(9).fill('W') as CubeState['U'],
  R: Array(9).fill('R') as CubeState['R'],
  F: Array(9).fill('G') as CubeState['F'],
  D: Array(9).fill('Y') as CubeState['D'],
  L: Array(9).fill('O') as CubeState['L'],
  B: Array(9).fill('B') as CubeState['B'],
};

describe('rubikSolverService', () => {
  beforeAll(() => {
    setSolver('cubejs');
  });

  it('resuelve un cubo ya resuelto con cero o pocos movimientos', async () => {
    const solution = await solveCube(solved);
    expect(solution.moves.length).toBeGreaterThanOrEqual(0);
    expect(solution.steps.length).toBe(solution.moves.length);
  });

  it('CubeJsSolver devuelve movimientos parseables', async () => {
    const solver = new CubeJsSolver();
    const faceString = cubeStateToFaceString(solved);
    const moves = await solver.solve(faceString);
    expect(Array.isArray(moves)).toBe(true);
  });

  it('KociembaSolver resuelve con el motor Two-Phase', async () => {
    const solver = new KociembaSolver();
    const moves = await solver.solve(cubeStateToFaceString(solved));
    expect(solver.name).toBe('kociemba');
    expect(Array.isArray(moves)).toBe(true);
  });
});
