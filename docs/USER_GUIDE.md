# Guía de usuario — Rubik Solver

## Qué hace la app

Te ayuda a **resolver un cubo Rubik 3×3** indicando los movimientos en notación estándar (U, R', F2, etc.), paso a paso, con visualización del cubo en 3D.

## Primer uso

1. Abre la app (Expo Go o build instalado).
2. En la pantalla de inicio elige:
   - **Escanear cubo** — usa la cámara para las 6 caras.
   - **Entrada manual** — toca cada sticker para elegir el color.
3. Sigue el orden de caras: Frente → Derecha → Izquierda → Arriba → Abajo → Atrás.
4. Revisa los colores detectados; corrige si hace falta.
5. En **Revisión del cubo**, confirma que coincide con tu cubo físico.
6. Pulsa **Resolver cubo**.
7. En **Solución**, usa **Anterior** / **Siguiente** / **Reiniciar pasos**.

## Consejos para escanear

- Buena iluminación, sin sombras fuertes.
- Centra la cara en el recuadro de la cámara.
- Si la detección falla, corrige manualmente en la cuadrícula 3×3.

## Colores estándar

| Color | Letra |
|-------|-------|
| Blanco | W |
| Amarillo | Y |
| Rojo | R |
| Naranja | O |
| Azul | B |
| Verde | G |

Orientación de referencia: cara **Frente verde**, **Arriba blanca** (convención occidental).

## Notación de movimientos

| Símbolo | Significado |
|---------|-------------|
| R | Gira la cara derecha 90° horario |
| R' | Gira la cara derecha 90° antihorario |
| R2 | Gira la cara derecha 180° |

Igual para U (arriba), D (abajo), L (izquierda), F (frente), B (atrás).

## Historial

La app guarda localmente los últimos cubos resueltos. No se envían datos a internet.

## Errores frecuentes

| Mensaje | Qué hacer |
|---------|-----------|
| Cubo no válido | Revisa que cada color aparezca 9 veces |
| No se pudo resolver | Colores mal asignados; vuelve a escanear |
| Permiso de cámara | Actívalo en Ajustes del teléfono |

## Modo prueba

**Guía de escaneo** → **Cargar cubo de prueba** — cubo resuelto de demostración sin fotografiar.
