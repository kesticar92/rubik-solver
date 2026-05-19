import { cubeStateToCubies, cubeColorToHex } from '../src/domain/cube3dMapper';
import type { CubeState } from '../src/types/cube';

const solved: CubeState = {
  U: Array(9).fill('W') as CubeState['U'],
  D: Array(9).fill('Y') as CubeState['D'],
  L: Array(9).fill('O') as CubeState['L'],
  R: Array(9).fill('R') as CubeState['R'],
  F: Array(9).fill('G') as CubeState['F'],
  B: Array(9).fill('B') as CubeState['B'],
};

describe('cube3dMapper', () => {
  it('genera 26 cubies para un cubo resuelto', () => {
    expect(cubeStateToCubies(solved)).toHaveLength(26);
  });

  it('asigna color verde a la cara frontal visible', () => {
    const frontCenter = cubeStateToCubies(solved).find(
      (c) => c.position.x === 0 && c.position.y === 0 && c.position.z === 1,
    );
    expect(frontCenter?.colors.pz).toBe('G');
    expect(cubeColorToHex('G')).toBe('#009B48');
  });
});
