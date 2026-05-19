import type { CubeFace, CubeFaceId, CubeState } from '../types/cube';
import type { RubikMove } from '../types/solution';

function cloneState(state: CubeState): CubeState {
  return {
    U: [...state.U],
    D: [...state.D],
    L: [...state.L],
    R: [...state.R],
    F: [...state.F],
    B: [...state.B],
  };
}

function rotateFaceCw(face: CubeFace): CubeFace {
  return [
    face[6],
    face[3],
    face[0],
    face[7],
    face[4],
    face[1],
    face[8],
    face[5],
    face[2],
  ];
}

function rotateFaceCcw(face: CubeFace): CubeFace {
  return rotateFaceCw(rotateFaceCw(rotateFaceCw(face)));
}

function setFaceStickers(state: CubeState, face: CubeFaceId, indices: number[], values: CubeFace): void {
  indices.forEach((index, i) => {
    state[face][index] = values[i];
  });
}

function getFaceStickers(state: CubeState, face: CubeFaceId, indices: number[]): CubeFace {
  return indices.map((index) => state[face][index]) as CubeFace;
}

/** Aplica un giro de 90° horario sobre la cara indicada. */
function turnFaceCw(state: CubeState, face: CubeFaceId): void {
  state[face] = rotateFaceCw(state[face]);
}

function turnFaceCcw(state: CubeState, face: CubeFaceId): void {
  state[face] = rotateFaceCcw(state[face]);
}

function applyUCw(state: CubeState): void {
  turnFaceCw(state, 'U');
  const temp = getFaceStickers(state, 'F', [0, 1, 2]);
  setFaceStickers(state, 'F', [0, 1, 2], getFaceStickers(state, 'L', [0, 1, 2]));
  setFaceStickers(state, 'L', [0, 1, 2], getFaceStickers(state, 'B', [0, 1, 2]));
  setFaceStickers(state, 'B', [0, 1, 2], getFaceStickers(state, 'R', [0, 1, 2]));
  setFaceStickers(state, 'R', [0, 1, 2], temp);
}

function applyDCw(state: CubeState): void {
  turnFaceCw(state, 'D');
  const temp = getFaceStickers(state, 'F', [6, 7, 8]);
  setFaceStickers(state, 'F', [6, 7, 8], getFaceStickers(state, 'R', [6, 7, 8]));
  setFaceStickers(state, 'R', [6, 7, 8], getFaceStickers(state, 'B', [6, 7, 8]));
  setFaceStickers(state, 'B', [6, 7, 8], getFaceStickers(state, 'L', [6, 7, 8]));
  setFaceStickers(state, 'L', [6, 7, 8], temp);
}

function applyRCw(state: CubeState): void {
  turnFaceCw(state, 'R');
  const temp = getFaceStickers(state, 'U', [2, 5, 8]);
  setFaceStickers(state, 'U', [2, 5, 8], getFaceStickers(state, 'F', [2, 5, 8]));
  setFaceStickers(state, 'F', [2, 5, 8], getFaceStickers(state, 'D', [2, 5, 8]));
  setFaceStickers(
    state,
    'D',
    [2, 5, 8],
    [state.B[6], state.B[3], state.B[0]],
  );
  setFaceStickers(state, 'B', [0, 3, 6], [temp[2], temp[1], temp[0]]);
}

function applyLCw(state: CubeState): void {
  turnFaceCw(state, 'L');
  const temp = getFaceStickers(state, 'U', [0, 3, 6]);
  setFaceStickers(state, 'U', [0, 3, 6], getFaceStickers(state, 'B', [8, 5, 2]));
  setFaceStickers(state, 'B', [2, 5, 8], [state.D[0], state.D[3], state.D[6]]);
  setFaceStickers(state, 'D', [0, 3, 6], getFaceStickers(state, 'F', [0, 3, 6]));
  setFaceStickers(state, 'F', [0, 3, 6], temp);
}

function applyFCw(state: CubeState): void {
  turnFaceCw(state, 'F');
  const temp = getFaceStickers(state, 'U', [6, 7, 8]);
  setFaceStickers(state, 'U', [6, 7, 8], getFaceStickers(state, 'L', [8, 5, 2]));
  setFaceStickers(state, 'L', [2, 5, 8], getFaceStickers(state, 'D', [0, 1, 2]));
  setFaceStickers(state, 'D', [0, 1, 2], getFaceStickers(state, 'R', [6, 7, 8]));
  setFaceStickers(state, 'R', [6, 7, 8], temp);
}

function applyBCw(state: CubeState): void {
  turnFaceCw(state, 'B');
  const temp = getFaceStickers(state, 'U', [0, 1, 2]);
  setFaceStickers(state, 'U', [0, 1, 2], getFaceStickers(state, 'R', [0, 3, 6]));
  setFaceStickers(state, 'R', [0, 3, 6], getFaceStickers(state, 'D', [8, 7, 6]));
  setFaceStickers(state, 'D', [6, 7, 8], getFaceStickers(state, 'L', [0, 3, 6]));
  setFaceStickers(state, 'L', [0, 3, 6], temp);
}

const CW_APPLIERS: Record<CubeFaceId, (state: CubeState) => void> = {
  U: applyUCw,
  D: applyDCw,
  R: applyRCw,
  L: applyLCw,
  F: applyFCw,
  B: applyBCw,
};

/** Aplica un movimiento sobre una copia del estado del cubo. */
export function applyMove(state: CubeState, move: RubikMove): CubeState {
  const next = cloneState(state);
  const face = move[0] as CubeFaceId;
  const suffix = move.slice(1);
  const turns = suffix === '2' ? 2 : suffix === "'" ? 3 : 1;
  const applyCw = CW_APPLIERS[face];

  for (let i = 0; i < turns; i += 1) {
    applyCw(next);
  }

  return next;
}

/** Estado del cubo tras aplicar los primeros `stepCount` movimientos. */
export function getCubeStateAtStep(
  initial: CubeState,
  moves: RubikMove[],
  stepCount: number,
): CubeState {
  let state = cloneState(initial);
  const limit = Math.min(stepCount, moves.length);

  for (let i = 0; i < limit; i += 1) {
    state = applyMove(state, moves[i]);
  }

  return state;
}

export function cloneCubeState(state: CubeState): CubeState {
  return cloneState(state);
}
