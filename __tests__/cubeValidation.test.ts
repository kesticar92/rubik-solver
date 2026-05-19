import { validateCubeState } from '../src/services/cubeValidationService';
import type { CubeState } from '../src/types/cube';

function makeState(overrides: Partial<CubeState> = {}): CubeState {
  const base: CubeState = {
    U: Array(9).fill('W') as CubeState['U'],
    R: Array(9).fill('R') as CubeState['R'],
    F: Array(9).fill('G') as CubeState['F'],
    D: Array(9).fill('Y') as CubeState['D'],
    L: Array(9).fill('O') as CubeState['L'],
    B: Array(9).fill('B') as CubeState['B'],
  };
  return { ...base, ...overrides };
}

describe('cubeValidationService', () => {
  it('acepta un cubo resuelto válido', () => {
    const result = validateCubeState(makeState());
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('rechaza conteo incorrecto de colores', () => {
    const invalid = makeState({
      U: Array(9).fill('R') as CubeState['U'],
    });
    const result = validateCubeState(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.code === 'INVALID_COLOR_COUNT')).toBe(true);
  });

  it('rechaza centros duplicados', () => {
    const invalid = makeState({
      U: Array(9).fill('W') as CubeState['U'],
      D: Array(9).fill('W') as CubeState['D'],
    });
    const result = validateCubeState(invalid);
    expect(result.valid).toBe(false);
  });
});
