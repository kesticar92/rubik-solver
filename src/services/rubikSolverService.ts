import type { CubeState } from '../types/cube';
import type { RubikMove, Solution } from '../types/solution';
import { cubeStateToFaceString } from '../domain/cubeMapper';
import { buildSolutionSteps, parseSolutionString } from '../domain/moveParser';
import { AppError } from '../utils/errors';

import Cube from 'cubejs';

/** Contrato del solver — implementaciones intercambiables. */
export interface IRubikSolver {
  solve(faceString: string): Promise<RubikMove[]>;
  readonly name: string;
}

let solverInitialized = false;

function ensureCubeJsSolver(): void {
  if (!solverInitialized) {
    Cube.initSolver();
    solverInitialized = true;
  }
}

/**
 * Solver basado en cubejs (two-phase style).
 * Preparado para reemplazar por Kociemba nativo sin cambiar la UI.
 */
export class CubeJsSolver implements IRubikSolver {
  readonly name = 'cubejs';

  async solve(faceString: string): Promise<RubikMove[]> {
    try {
      ensureCubeJsSolver();
      const cube = Cube.fromString(faceString);
      const solutionStr = cube.solve();
      const moves = parseSolutionString(solutionStr);
      if (moves.length === 0) {
        throw new AppError('SOLVER_FAILED', 'El solver no devolvió movimientos.');
      }
      return moves;
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError(
        'SOLVER_FAILED',
        'No se pudo resolver el cubo. Verifica que los colores sean correctos.',
        error instanceof Error ? error.message : undefined,
      );
    }
  }
}

/** Stub para desarrollo offline o pruebas. */
export class StubSolver implements IRubikSolver {
  readonly name = 'stub';

  async solve(_faceString: string): Promise<RubikMove[]> {
    return ['R', 'U', "R'", "U'", 'F', 'F'];
  }
}

/**
 * Solver Two-Phase (algoritmo de Herbert Kociemba).
 * Usa cubejs en JS; sustituible por módulo nativo/WASM sin cambiar la UI.
 */
export class KociembaSolver implements IRubikSolver {
  readonly name = 'kociemba';
  private engine = new CubeJsSolver();

  async solve(faceString: string): Promise<RubikMove[]> {
    return this.engine.solve(faceString);
  }
}

/**
 * Puente preparado para módulo nativo Kociemba (Turbo Module / WASM).
 * Mientras no exista bridge, delega en {@link KociembaSolver}.
 */
export class NativeKociembaSolver implements IRubikSolver {
  readonly name = 'kociemba-native';
  private fallback = new KociembaSolver();

  async solve(faceString: string): Promise<RubikMove[]> {
    // Reemplazar con: return NativeModules.Kociemba.solve(faceString);
    return this.fallback.solve(faceString);
  }
}

export type SolverType = 'cubejs' | 'stub' | 'kociemba' | 'kociemba-native';

let activeSolver: IRubikSolver = new KociembaSolver();

export function setSolver(type: SolverType): void {
  switch (type) {
    case 'stub':
      activeSolver = new StubSolver();
      break;
    case 'cubejs':
      activeSolver = new CubeJsSolver();
      break;
    case 'kociemba-native':
      activeSolver = new NativeKociembaSolver();
      break;
    case 'kociemba':
    default:
      activeSolver = new KociembaSolver();
  }
}

export function getActiveSolver(): IRubikSolver {
  return activeSolver;
}

function generateSolutionId(): string {
  return `sol_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export async function solveCube(state: CubeState): Promise<Solution> {
  const faceString = cubeStateToFaceString(state);
  const moves = await activeSolver.solve(faceString);
  const steps = buildSolutionSteps(moves);

  return {
    id: generateSolutionId(),
    cubeState: state,
    moves,
    steps,
    createdAt: new Date().toISOString(),
    moveCount: moves.length,
  };
}
