import type { CubeFaceId } from '../types/cube';
import type { RubikMove, SolutionStep } from '../types/solution';

const MOVE_REGEX = /^(U|D|L|R|F|B)(['2]?)$/;

const MOVE_DESCRIPTIONS: Record<RubikMove, string> = {
  U: 'Gira la capa superior 90° en sentido horario',
  "U'": 'Gira la capa superior 90° en sentido antihorario',
  U2: 'Gira la capa superior 180°',
  D: 'Gira la capa inferior 90° en sentido horario',
  "D'": 'Gira la capa inferior 90° en sentido antihorario',
  D2: 'Gira la capa inferior 180°',
  L: 'Gira la capa izquierda 90° en sentido horario',
  "L'": 'Gira la capa izquierda 90° en sentido antihorario',
  L2: 'Gira la capa izquierda 180°',
  R: 'Gira la capa derecha 90° en sentido horario',
  "R'": 'Gira la capa derecha 90° en sentido antihorario',
  R2: 'Gira la capa derecha 180°',
  F: 'Gira la cara frontal 90° en sentido horario',
  "F'": 'Gira la cara frontal 90° en sentido antihorario',
  F2: 'Gira la cara frontal 180°',
  B: 'Gira la cara trasera 90° en sentido horario',
  "B'": 'Gira la cara trasera 90° en sentido antihorario',
  B2: 'Gira la cara trasera 180°',
};

export function parseMoveToken(token: string): RubikMove | null {
  const normalized = token.trim().replace(/2/g, '2');
  const match = MOVE_REGEX.exec(normalized);
  if (!match) return null;
  const face = match[1];
  const suffix = match[2] ?? '';
  const move = `${face}${suffix}` as RubikMove;
  if (move in MOVE_DESCRIPTIONS) {
    return move;
  }
  return null;
}

/** Parsea una secuencia tipo "R U R' U2" a array de movimientos. */
export function parseSolutionString(solution: string): RubikMove[] {
  const tokens = solution.trim().split(/\s+/);
  const moves: RubikMove[] = [];
  for (const token of tokens) {
    const move = parseMoveToken(token);
    if (move) moves.push(move);
  }
  return moves;
}

export function getAffectedFace(move: RubikMove): CubeFaceId {
  return move[0] as CubeFaceId;
}

export function buildSolutionSteps(moves: RubikMove[]): SolutionStep[] {
  return moves.map((move, index) => ({
    index,
    move,
    description: MOVE_DESCRIPTIONS[move],
    affectedFace: getAffectedFace(move),
  }));
}

export function formatMoves(moves: RubikMove[]): string {
  return moves.join(' ');
}
