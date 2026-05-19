# Arquitectura — Rubik Solver

## Pantallas

| Pantalla | Archivo | Función |
|----------|---------|---------|
| Inicio | `HomeScreen.tsx` | Entrada al flujo, historial |
| Guía de escaneo | `ScanGuideScreen.tsx` | Wizard de 6 caras |
| Cámara | `CameraCaptureScreen.tsx` | Captura de foto |
| Revisión de cara | `FaceReviewScreen.tsx` | Corrección manual 3×3 |
| Revisión del cubo | `CubeReviewScreen.tsx` | Vista 3D + red 2D |
| Resolviendo | `SolvingScreen.tsx` | Validación + solver |
| Solución | `SolutionScreen.tsx` | Pasos + 3D animado |
| Historial | `HistoryScreen.tsx` | Cubos resueltos |

## Capas

```
Screens → Stores (Zustand) → Services → Domain → Utils
```

Las pantallas no importan `cubejs` ni AsyncStorage directamente; usan servicios y stores.

## Flujo de datos del cubo

1. `useCubeStore` acumula `FaceCapture` por cara.
2. `buildFinalCubeState()` produce `CubeState`.
3. `cubeStateToFaceString()` genera string URFDLB.
4. `rubikSolverService.solveCube()` devuelve `Solution`.
5. `useHistoryStore` persiste vía `storageService`.

## Solver

| Clase | Uso |
|-------|-----|
| `KociembaSolver` | Two-Phase JS (cubejs) — **por defecto** |
| `CubeJsSolver` | Mismo motor, alias explícito |
| `NativeKociembaSolver` | Puente para Turbo Module / WASM |
| `StubSolver` | Pruebas offline |

```typescript
// NativeKociembaSolver.solve() — sustituir cuando exista bridge:
// return NativeModules.Kociemba.solve(faceString);
```

## Visualización 3D

- `src/domain/cubeEngine.ts` — aplica movimientos sobre `CubeState`.
- `src/domain/cube3dMapper.ts` — `CubeState` → 26 cubies con colores por cara.
- `src/components/cube/cube3dScene.ts` — escena Three.js (luces, materiales).
- `src/components/cube/Cube3DView.tsx` — `GLView` + gestos de rotación.

## Animaciones

- `src/domain/moveAnimation.ts` — grados y etiquetas por movimiento (testeable).
- `src/components/cube/MoveVisualizer.tsx` — Reanimated al cambiar `move`.

## EAS Build

- `eas.json` — perfiles development / preview / production.
- Identificadores en `app.json`: `com.danielanupan.rubiksolver`.

## Extensión de detección de color

```typescript
// src/services/colorDetectionService.ts
export class OpenCVColorProvider implements IColorDetectionProvider {
  async detectFromImage(uri: string): Promise<CubeFace> { ... }
}
setColorDetectionProvider(new OpenCVColorProvider());
```

## Decisiones clave

| Tema | Decisión |
|------|----------|
| Estado global | Zustand (3 stores) |
| Navegación | Native Stack tipado |
| Solver MVP | cubejs + adapter Kociemba |
| Colores MVP | Promedio por celda + corrección manual |
| Persistencia | AsyncStorage, máx. 50 entradas |
