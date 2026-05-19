import { hexToRgb, mapRgbToCubeColor } from '../src/utils/colorDistance';

describe('colorDistance', () => {
  it('convierte hex a RGB', () => {
    expect(hexToRgb('#FF0000')).toEqual({ r: 255, g: 0, b: 0 });
  });

  it('mapea rojo al color R del cubo', () => {
    expect(mapRgbToCubeColor({ r: 183, g: 18, b: 52 })).toBe('R');
  });

  it('mapea blanco al color W del cubo', () => {
    expect(mapRgbToCubeColor({ r: 255, g: 255, b: 255 })).toBe('W');
  });
});
