import type { CubeColor, CubeFaceId, CubeState } from '../types/cube';
import { CUBE_COLOR_HEX } from '../constants/colors';

export type CubiePosition = {
  x: -1 | 0 | 1;
  y: -1 | 0 | 1;
  z: -1 | 0 | 1;
};

export type Cubie3D = {
  position: CubiePosition;
  colors: {
    px?: CubeColor;
    nx?: CubeColor;
    py?: CubeColor;
    ny?: CubeColor;
    pz?: CubeColor;
    nz?: CubeColor;
  };
};

function stickerIndex(row: number, col: number): number {
  return row * 3 + col;
}

function colorAt(state: CubeState, face: CubeFaceId, row: number, col: number): CubeColor {
  return state[face][stickerIndex(row, col)];
}

/** Convierte CubeState a cubies 3D (excluye el núcleo invisible). */
export function cubeStateToCubies(state: CubeState): Cubie3D[] {
  const cubies: Cubie3D[] = [];

  for (let x = -1; x <= 1; x += 1) {
    for (let y = -1; y <= 1; y += 1) {
      for (let z = -1; z <= 1; z += 1) {
        if (x === 0 && y === 0 && z === 0) continue;

        const colors: Cubie3D['colors'] = {};

        if (x === 1) {
          colors.px = colorAt(state, 'R', 1 - y, z + 1);
        }
        if (x === -1) {
          colors.nx = colorAt(state, 'L', 1 - y, 1 - z);
        }
        if (y === 1) {
          colors.py = colorAt(state, 'U', 1 - z, x + 1);
        }
        if (y === -1) {
          colors.ny = colorAt(state, 'D', z + 1, x + 1);
        }
        if (z === 1) {
          colors.pz = colorAt(state, 'F', 1 - y, x + 1);
        }
        if (z === -1) {
          colors.nz = colorAt(state, 'B', 1 - y, 1 - x);
        }

        cubies.push({
          position: { x: x as -1 | 0 | 1, y: y as -1 | 0 | 1, z: z as -1 | 0 | 1 },
          colors,
        });
      }
    }
  }

  return cubies;
}

export function cubeColorToHex(color: CubeColor): string {
  return CUBE_COLOR_HEX[color];
}

export const CUBE_BLACK = '#1a1a1f';
