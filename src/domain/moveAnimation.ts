import type { RubikMove } from '../types/solution';

export type MoveRotationDegrees = 90 | 180 | -90;

export type MoveRotationConfig = {
  degrees: MoveRotationDegrees;
  directionLabel: string;
  arrowSymbol: string;
};

/** Configuración de rotación para la visualización animada de un movimiento. */
export function getMoveRotationConfig(move: RubikMove): MoveRotationConfig {
  const isPrime = move.includes("'");
  const isDouble = move.includes('2');

  if (isDouble) {
    return {
      degrees: 180,
      directionLabel: '↻↻ 180°',
      arrowSymbol: '↻↻',
    };
  }

  if (isPrime) {
    return {
      degrees: -90,
      directionLabel: '↺ 90°',
      arrowSymbol: '↺',
    };
  }

  return {
    degrees: 90,
    directionLabel: '↻ 90°',
    arrowSymbol: '↻',
  };
}
