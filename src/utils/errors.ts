export type AppErrorCode =
  | 'PERMISSION_DENIED'
  | 'INCOMPLETE_CUBE'
  | 'INVALID_COLOR_COUNT'
  | 'UNSOLVABLE_PARITY'
  | 'SOLVER_FAILED'
  | 'SOLVER_TIMEOUT'
  | 'DETECTION_FAILED'
  | 'STORAGE_ERROR'
  | 'UNKNOWN';

export class AppError extends Error {
  constructor(
    public readonly code: AppErrorCode,
    message: string,
    public readonly details?: string,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const ERROR_MESSAGES: Record<AppErrorCode, string> = {
  PERMISSION_DENIED: 'Se necesita permiso de cámara para escanear el cubo.',
  INCOMPLETE_CUBE: 'Faltan caras o colores por completar.',
  INVALID_COLOR_COUNT: 'Cada color debe aparecer exactamente 9 veces.',
  UNSOLVABLE_PARITY: 'Este cubo no es resoluble. Revisa los colores capturados.',
  SOLVER_FAILED: 'No se pudo calcular la solución. Intenta de nuevo.',
  SOLVER_TIMEOUT: 'El solver tardó demasiado. Intenta de nuevo.',
  DETECTION_FAILED: 'No se pudieron detectar los colores. Corrígelos manualmente.',
  STORAGE_ERROR: 'Error al guardar o leer el historial.',
  UNKNOWN: 'Ocurrió un error inesperado.',
};

export function getErrorMessage(error: unknown): string {
  if (error instanceof AppError) {
    return error.details ? `${error.message} ${error.details}` : error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return ERROR_MESSAGES.UNKNOWN;
}
