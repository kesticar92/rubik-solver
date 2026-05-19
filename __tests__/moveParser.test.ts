import { buildSolutionSteps, parseMoveToken, parseSolutionString } from '../src/domain/moveParser';

describe('moveParser', () => {
  it('parsea tokens de movimiento válidos', () => {
    expect(parseMoveToken("R'")).toBe("R'");
    expect(parseMoveToken('U2')).toBe('U2');
    expect(parseMoveToken('F')).toBe('F');
  });

  it('rechaza tokens inválidos', () => {
    expect(parseMoveToken('X')).toBeNull();
    expect(parseMoveToken('')).toBeNull();
  });

  it('parsea una secuencia completa', () => {
    const moves = parseSolutionString("R U R' U' F2");
    expect(moves).toEqual(['R', 'U', "R'", "U'", 'F2']);
  });

  it('genera pasos con descripción', () => {
    const steps = buildSolutionSteps(['R', "U'"]);
    expect(steps).toHaveLength(2);
    expect(steps[0].affectedFace).toBe('R');
    expect(steps[0].description).toContain('derecha');
  });
});
