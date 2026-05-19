import { getMoveRotationConfig } from '../src/domain/moveAnimation';

describe('moveAnimation', () => {
  it('configura rotación horaria de 90°', () => {
    expect(getMoveRotationConfig('R')).toEqual({
      degrees: 90,
      directionLabel: '↻ 90°',
      arrowSymbol: '↻',
    });
  });

  it('configura rotación antihoraria de 90°', () => {
    expect(getMoveRotationConfig("U'")).toEqual({
      degrees: -90,
      directionLabel: '↺ 90°',
      arrowSymbol: '↺',
    });
  });

  it('configura rotación de 180°', () => {
    expect(getMoveRotationConfig('F2')).toEqual({
      degrees: 180,
      directionLabel: '↻↻ 180°',
      arrowSymbol: '↻↻',
    });
  });
});
