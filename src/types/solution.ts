import type { CubeFaceId, CubeState } from './cube';

export type RubikMove =
  | 'U'
  | "U'"
  | 'U2'
  | 'D'
  | "D'"
  | 'D2'
  | 'L'
  | "L'"
  | 'L2'
  | 'R'
  | "R'"
  | 'R2'
  | 'F'
  | "F'"
  | 'F2'
  | 'B'
  | "B'"
  | 'B2';

export type SolutionStep = {
  index: number;
  move: RubikMove;
  description: string;
  affectedFace: CubeFaceId;
};

export type Solution = {
  id: string;
  cubeState: CubeState;
  moves: RubikMove[];
  steps: SolutionStep[];
  createdAt: string;
  moveCount: number;
};

export type HistoryEntry = {
  id: string;
  solvedAt: string;
  moveCount: number;
  thumbnail?: string;
  cubeSnapshot: CubeState;
  moves: RubikMove[];
};
