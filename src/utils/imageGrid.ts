/** Índices de celda 0-8 para una cuadrícula 3×3 (fila por fila). */
export function cellIndexToRowCol(index: number): { row: number; col: number } {
  return { row: Math.floor(index / 3), col: index % 3 };
}

export function rowColToCellIndex(row: number, col: number): number {
  return row * 3 + col;
}

/** Regiones de recorte normalizadas (0-1) para dividir una imagen en 3×3. */
export function getGridCropRegion(
  row: number,
  col: number,
  margin = 0.08,
): { originX: number; originY: number; width: number; height: number } {
  const cellW = 1 / 3;
  const cellH = 1 / 3;
  const inset = margin / 3;
  return {
    originX: col * cellW + inset,
    originY: row * cellH + inset,
    width: cellW - inset * 2,
    height: cellH - inset * 2,
  };
}
