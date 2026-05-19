# Guía de desarrollo

## Requisitos

| Herramienta | Versión |
|-------------|---------|
| Node.js | 20 LTS (recomendado) |
| npm | 9+ |
| Expo Go | Última versión en dispositivo físico |

Opcional: Xcode (iOS), Android Studio (Android), [EAS CLI](https://docs.expo.dev/build/setup/) para builds de producción.

## Configuración inicial

```bash
git clone https://github.com/kesticar92/rubik-solver.git
cd rubik-solver
npm install
npm start
```

## Scripts

| Script | Descripción |
|--------|-------------|
| `npm start` | Servidor Expo (QR para Expo Go) |
| `npm run ios` | Abre simulador iOS |
| `npm run android` | Abre emulador Android |
| `npm run web` | Vista web (limitada) |
| `npm test` | 24 tests unitarios |
| `npm run test:watch` | Jest en modo watch |
| `npm run typecheck` | `tsc --noEmit` |

## Estructura del código

```
src/
├── screens/          # 8 pantallas del flujo
├── components/
│   ├── cube/         # Cube3DView, FaceGrid, MoveVisualizer…
│   ├── camera/       # FaceOverlay
│   └── ui/           # Button, Card, ProgressBar
├── navigation/       # RootNavigator + tipos
├── store/            # useCubeStore, useSolutionStore, useHistoryStore
├── services/         # camera, color, validation, solver, storage
├── domain/           # cubeEngine, cubeMapper, moveParser, cube3dMapper
├── utils/            # errors, colorDistance, imageGrid
├── constants/        # theme, colors, faces, cube
└── types/            # cube, solution, navigation
```

## Flujo de pantallas

```
Home → ScanGuide → CameraCapture → FaceReview → (×6 caras)
     → CubeReview → Solving → Solution
Home → History
```

## Convenciones

- **Estado:** Zustand; sin Context API global.
- **Errores:** lanzar `AppError` con código tipado (`src/utils/errors.ts`).
- **Solver / colores:** usar interfaces `IRubikSolver` e `IColorDetectionProvider` para extensiones.
- **String del cubo:** 54 caracteres, orden `URFDLB` (`src/constants/cube.ts`).

## Probar sin cubo físico

En **Guía de escaneo** → **Cargar cubo de prueba** → **Resolver cubo**.

## Depuración

- **Metro:** `npx expo start --clear` si hay caché corrupta.
- **Puerto ocupado:** `kill $(lsof -t -i:8081)` y reiniciar.
- **3D no visible:** probar en dispositivo físico; web no soporta `expo-gl` correctamente.

## Añadir un solver

1. Implementar `IRubikSolver` en `src/services/rubikSolverService.ts`.
2. Registrar en `setSolver('mi-solver')`.
3. Añadir test en `__tests__/rubikSolver.test.ts`.

## Añadir detección de color ML

1. Implementar `IColorDetectionProvider` en `colorDetectionService.ts`.
2. `setColorDetectionProvider(new MiProvider())` en `App.tsx` o config.

## Tests

```bash
npm test
npm run typecheck
```

Cobertura actual: mapper, validación, parser, solver, motor 3D, distancia de color.
