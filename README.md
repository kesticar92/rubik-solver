# Rubik Solver

[![Expo SDK](https://img.shields.io/badge/Expo-54-000020?logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?logo=react)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Aplicación móvil cross-platform (Android e iOS) construida con **React Native**, **Expo** y **TypeScript**. Permite capturar o ingresar manualmente las 6 caras de un cubo Rubik 3×3, validar el estado y obtener una secuencia de movimientos en notación estándar (U, R', F2, etc.).

**Repositorio:** [github.com/kesticar92/rubik-solver](https://github.com/kesticar92/rubik-solver)

## Documentación

| Documento | Contenido |
|-----------|-----------|
| [README.md](README.md) | Instalación, scripts, visión general |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Capas, flujo de datos, decisiones técnicas |
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | Guía para desarrolladores |
| [docs/USER_GUIDE.md](docs/USER_GUIDE.md) | Guía de usuario final |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | GitHub, EAS Build, publicación |

## Requisitos

- Node.js 20+ (recomendado; evita Node 23 en CI si hay warnings de engine)
- npm o yarn
- Expo Go en dispositivo físico, o simulador Android/iOS

## Instalación y ejecución

```bash
cd rubik-solver
npm install
npm start
```

### Opción recomendada: teléfono con Expo Go

1. Instala **Expo Go** en tu iPhone o Android ([iOS](https://apps.apple.com/app/expo-go/id982107779) · [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)).
2. Asegúrate de que el Mac y el teléfono estén en la **misma red Wi‑Fi**.
3. Ejecuta `npm start` y escanea el **código QR** que aparece en la terminal.
4. La app se abrirá en Expo Go (no hace falta emulador).

> Si `a` o `i` fallan con *“No devices found”*, es normal: no tienes emulador/simulador abierto. Usa el QR con Expo Go.

### Simulador (opcional)

- **iOS:** instala Xcode → abre Simulator.app → luego `npm start` y pulsa `i`.
- **Android:** instala Android Studio → crea un AVD → inícialo → luego pulsa `a`.

### Web (limitado)

La cámara y el cubo 3D no funcionan bien en web. Solo para revisar pantallas básicas:

```bash
npx expo install react-dom react-native-web
npm run web
```

### Scripts disponibles

| Comando        | Descripción                          |
|----------------|--------------------------------------|
| `npm start`    | Inicia el servidor de desarrollo     |
| `npm run ios`  | Abre en simulador iOS                |
| `npm run android` | Abre en emulador Android          |
| `npm test`     | Ejecuta pruebas unitarias            |
| `npm run test:watch` | Jest en modo watch           |
| `npm run typecheck`  | Verificación TypeScript      |
| `npm run build:preview:android` | APK de prueba (EAS)   |
| `npm run build:preview:ios`     | Build iOS interno (EAS) |
| `npm run build:production`      | Build de producción (EAS) |

## Flujo de la aplicación

1. **Inicio** — Escanear cubo (cámara) o entrada manual.
2. **Guía de escaneo** — Orden: Frente → Derecha → Izquierda → Arriba → Abajo → Atrás.
3. **Captura / edición** — Foto con detección automática de colores o selección manual en cuadrícula 3×3.
4. **Revisión del cubo** — Vista en red (net) y validación combinatoria.
5. **Resolución** — Solver (cubejs / preparado para Kociemba).
6. **Solución paso a paso** — Navegación anterior/siguiente/reiniciar + visualización del movimiento.
7. **Historial** — Últimos 50 cubos resueltos en AsyncStorage.

## Arquitectura

```
src/
├── screens/       # Pantallas del flujo
├── components/    # UI, cubo, cámara
├── navigation/    # React Navigation
├── store/         # Zustand (cubo, solución, historial)
├── services/      # Cámara, colores, validación, solver, storage
├── domain/        # Modelo, mapeo URFDLB, parser de movimientos
├── utils/         # Errores, distancia de color, grid de imagen
├── constants/     # Tema, colores, caras
└── types/         # TypeScript
```

### Servicios principales

| Servicio | Responsabilidad |
|----------|-----------------|
| `cameraService` | Permisos y galería |
| `colorDetectionService` | `IColorDetectionProvider` — promedio por celda (extensible a OpenCV/ML) |
| `cubeValidationService` | Conteo de colores, centros, paridad básica |
| `rubikSolverService` | `IRubikSolver` — cubejs, stub, placeholder Kociemba |
| `storageService` | Historial en AsyncStorage |

## Convención de colores y orientación

| Letra | Cara   | Color de referencia (centro) |
|-------|--------|------------------------------|
| U     | Arriba | Blanco (W)                   |
| D     | Abajo  | Amarillo (Y)                 |
| F     | Frente | Verde (G)                    |
| B     | Atrás  | Azul (B)                     |
| R     | Derecha| Rojo (R)                     |
| L     | Izquierda | Naranja (O)              |

String de 54 caracteres: orden **URFDLB** (compatible con cubejs).

## Pruebas

```bash
npm test
```

Cubre: mapeo del cubo, parser de movimientos, validación, distancia de color y solver.

## Solver Kociemba (Two-Phase)

Por defecto la app usa **`KociembaSolver`**, que implementa el algoritmo Two-Phase de Herbert Kociemba vía **cubejs** (JavaScript puro, compatible con Expo Go).

```typescript
import { setSolver } from './src/services/rubikSolverService';

setSolver('kociemba');        // Two-Phase JS (por defecto)
setSolver('cubejs');          // Mismo motor, nombre explícito
setSolver('kociemba-native'); // Puente para módulo nativo (delega hasta integrar)
```

## Integrar Kociemba nativo (producción)

El proyecto incluye `NativeKociembaSolver` como adaptador listo para sustituir:

1. **Módulo nativo (recomendado en producción)**  
   - Compilar librería C de Kociemba con Expo Dev Client / prebuild.  
   - Exponer `solve(faceString: string): string` vía Turbo Module.  
   - Implementar en `KociembaSolver.solve()` sin cambiar pantallas.

2. **WASM**  
   - Compilar two-phase a WebAssembly y cargar con `expo-file-system` + runtime WASM.

3. **min2phase (JS)**  
   - Alternativa sin código nativo; sustituir `CubeJsSolver` en `setSolver('cubejs')`.

4. **API remota**  
   - Solo si se acepta latencia y dependencia de red.

Ejemplo de cambio de solver en código:

```typescript
import { setSolver } from './src/services/rubikSolverService';

// En App.tsx o configuración
setSolver('kociemba'); // cuando el bridge esté implementado
```

## Detección de color avanzada

Implementar `IColorDetectionProvider`:

```typescript
import { setColorDetectionProvider, MlColorDetectionProvider } from './src/services/colorDetectionService';

setColorDetectionProvider(new MlColorDetectionProvider());
```

Opciones: OpenCV (homografía + grid), TensorFlow Lite (clasificación de stickers).

## Errores habituales

| Código | Significado |
|--------|-------------|
| `INVALID_COLOR_COUNT` | No hay exactamente 9 stickers de cada color |
| `UNSOLVABLE_PARITY` | Centros duplicados o paridad imposible |
| `SOLVER_FAILED` | cubejs no pudo resolver (colores mal asignados) |
| `DETECTION_FAILED` | Falló la detección automática — usar corrección manual |

## Publicar con EAS Build

El proyecto incluye `eas.json` con perfiles **development**, **preview** (APK interno en Android) y **production**.

### Requisitos

- Cuenta en [expo.dev](https://expo.dev)
- CLI: `npm install -g eas-cli`
- Inicio de sesión: `eas login`

### Primera vez

```bash
cd rubik-solver
eas init          # vincula el proyecto y genera projectId en app.json
eas build:configure # opcional, valida perfiles
```

### Generar builds

```bash
# APK para probar en Android (sin Play Store)
npm run build:preview:android

# Build interno iOS (requiere cuenta Apple Developer para dispositivo físico)
npm run build:preview:ios

# Producción (AAB/IPA para tiendas)
npm run build:production
```

Los identificadores configurados son:

- **iOS:** `com.danielanupan.rubiksolver`
- **Android:** `com.danielanupan.rubiksolver`

Cambia `bundleIdentifier` / `package` en `app.json` si usas otro dominio.

### Enviar a tiendas

```bash
eas submit --platform android
eas submit --platform ios
```

## Visualización 3D

`Cube3DView` renderiza el cubo con **expo-gl + Three.js**:

- Vista interactiva (arrastrar para rotar la cámara).
- En **Solución**, el cubo refleja el estado tras cada paso y resalta la cara del movimiento actual.
- En **Revisión**, vista 3D junto a la red 2D.

Motor de giros en `src/domain/cubeEngine.ts` (aplica U/R/F/… sobre `CubeState`).

## Animaciones de movimientos

`MoveVisualizer` usa **react-native-reanimated** para animar la rotación de la cara afectada (90°, 180° o antihorario) al cambiar de paso en la solución.

## Próximos pasos sugeridos

- [x] Animaciones de movimiento con Reanimated
- [x] Configuración EAS Build (APK/IPA)
- [x] Visualización 3D del cubo (expo-gl + Three.js)
- [x] Solver Kociemba Two-Phase (JS, por defecto)
- [ ] Calibración de iluminación para detección de color
- [ ] Módulo nativo Kociemba
- [ ] Tests E2E con Maestro

## Tecnologías

- **Expo 54** · React Native · TypeScript
- **Zustand** (estado) · **React Navigation** (navegación)
- **expo-camera** · **expo-gl** + **Three.js** (vista 3D)
- **react-native-reanimated** (animaciones)
- **cubejs** (solver Two-Phase / Kociemba en JS)
- **AsyncStorage** (historial local)

## Licencia

[MIT](LICENSE) — Copyright (c) 2026 Daniela Nupan
