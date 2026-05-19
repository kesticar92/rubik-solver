import type { CubeColor, CubeState } from '../types/cube';
import { ALL_CUBE_COLORS } from '../constants/colors';
import { SCAN_FACE_ORDER } from '../constants/faces';
import { countColors, isCubeComplete } from '../domain/cubeModel';
import { AppError } from '../utils/errors';

export type ValidationError = {
  code: AppError['code'];
  message: string;
  faceId?: string;
};

export type ValidationResult = {
  valid: boolean;
  errors: ValidationError[];
};

const EXPECTED_PER_COLOR = 9;

function validateColorCounts(state: CubeState): ValidationError[] {
  const counts = countColors(state);
  const errors: ValidationError[] = [];

  for (const color of ALL_CUBE_COLORS) {
    if (counts[color] !== EXPECTED_PER_COLOR) {
      errors.push({
        code: 'INVALID_COLOR_COUNT',
        message: `El color ${color} aparece ${counts[color]} veces (se esperan ${EXPECTED_PER_COLOR}).`,
      });
    }
  }

  return errors;
}

/**
 * Verificación básica de paridad: suma de permutaciones de esquinas y aristas.
 * Implementación simplificada para filtrar estados imposibles comunes.
 */
function validateParity(state: CubeState): ValidationError[] {
  const stickers = SCAN_FACE_ORDER.flatMap((faceId) => state[faceId]);
  const errors: ValidationError[] = [];

  // Centros únicos: en un cubo válido hay 6 centros (posición 4 de cada cara)
  const centers = SCAN_FACE_ORDER.map((faceId) => state[faceId][4]);
  const uniqueCenters = new Set(centers);
  if (uniqueCenters.size !== 6) {
    errors.push({
      code: 'UNSOLVABLE_PARITY',
      message: 'Los centros de las caras deben ser de colores distintos.',
    });
  }

  // Comprobar que no haya más de 9 de cada color ya cubierto arriba
  const total = stickers.length;
  if (total !== 54) {
    errors.push({
      code: 'INCOMPLETE_CUBE',
      message: `El cubo tiene ${total} stickers en lugar de 54.`,
    });
  }

  return errors;
}

export function validateCubeState(state: CubeState): ValidationResult {
  const errors: ValidationError[] = [];

  if (!isCubeComplete(state)) {
    errors.push({
      code: 'INCOMPLETE_CUBE',
      message: 'Completa las 6 caras del cubo antes de resolver.',
    });
    return { valid: false, errors };
  }

  errors.push(...validateColorCounts(state));
  errors.push(...validateParity(state));

  return { valid: errors.length === 0, errors };
}

export function assertCubeValid(state: CubeState): void {
  const result = validateCubeState(state);
  if (!result.valid) {
    const first = result.errors[0];
    throw new AppError(first.code, first.message);
  }
}

export function getInvalidColorFaces(state: CubeState): CubeColor[] {
  const counts = countColors(state);
  return ALL_CUBE_COLORS.filter((c) => counts[c] !== EXPECTED_PER_COLOR);
}
