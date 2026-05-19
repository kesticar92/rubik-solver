import * as ImageManipulator from 'expo-image-manipulator';
import { getColors } from 'react-native-image-colors';
import type { CubeColor, CubeFace } from '../types/cube';
import { mapRgbToCubeColor, parseHexColor, type Rgb } from '../utils/colorDistance';
import { getGridCropRegion, rowColToCellIndex } from '../utils/imageGrid';
import { AppError } from '../utils/errors';

/** Contrato para proveedores de detección (manual, promedio, OpenCV, TFLite). */
export interface IColorDetectionProvider {
  detectFromImage(uri: string): Promise<CubeFace>;
}

function platformColorToRgb(color: string | undefined): Rgb | null {
  if (!color) return null;
  return parseHexColor(color.startsWith('#') ? color : `#${color}`);
}

/**
 * Proveedor MVP: divide la imagen en cuadrícula 3×3 y obtiene color dominante por celda.
 */
export class AverageColorProvider implements IColorDetectionProvider {
  async detectFromImage(uri: string): Promise<CubeFace> {
    try {
      const prepared = await ImageManipulator.manipulateAsync(
        uri,
        [{ resize: { width: 300, height: 300 } }],
        { compress: 0.9, format: ImageManipulator.SaveFormat.JPEG },
      );

      const { width, height } = prepared;
      const stickers: CubeColor[] = [];

      for (let row = 0; row < 3; row += 1) {
        for (let col = 0; col < 3; col += 1) {
          const region = getGridCropRegion(row, col);
          const crop = await ImageManipulator.manipulateAsync(
            prepared.uri,
            [
              {
                crop: {
                  originX: Math.round(region.originX * width),
                  originY: Math.round(region.originY * height),
                  width: Math.round(region.width * width),
                  height: Math.round(region.height * height),
                },
              },
            ],
            { compress: 0.9, format: ImageManipulator.SaveFormat.JPEG },
          );

          const colors = await getColors(crop.uri, {
            fallback: '#808080',
            cache: true,
            key: crop.uri,
          });

          let rgb: Rgb | null = null;
          if (colors.platform === 'android') {
            rgb = platformColorToRgb(colors.dominant);
          } else if (colors.platform === 'ios') {
            rgb = platformColorToRgb(colors.primary);
          } else if (colors.platform === 'web') {
            rgb = platformColorToRgb(colors.dominant);
          }

          stickers[rowColToCellIndex(row, col)] = rgb
            ? mapRgbToCubeColor(rgb)
            : 'W';
        }
      }

      return stickers as CubeFace;
    } catch (error) {
      throw new AppError(
        'DETECTION_FAILED',
        'No se pudieron detectar los colores automáticamente.',
        error instanceof Error ? error.message : undefined,
      );
    }
  }
}

/** Placeholder para integración futura con OpenCV / TensorFlow Lite. */
export class MlColorDetectionProvider implements IColorDetectionProvider {
  async detectFromImage(_uri: string): Promise<CubeFace> {
    throw new AppError(
      'DETECTION_FAILED',
      'La detección ML aún no está configurada. Usa corrección manual.',
    );
  }
}

let defaultProvider: IColorDetectionProvider = new AverageColorProvider();

export function setColorDetectionProvider(provider: IColorDetectionProvider): void {
  defaultProvider = provider;
}

export function getColorDetectionProvider(): IColorDetectionProvider {
  return defaultProvider;
}

export async function detectColorsFromImage(uri: string): Promise<CubeFace> {
  return defaultProvider.detectFromImage(uri);
}
