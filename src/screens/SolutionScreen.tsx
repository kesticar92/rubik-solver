import { useEffect } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { RootStackScreenProps } from '../types/navigation';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Cube3DView } from '../components/cube/Cube3DView';
import { MoveVisualizer } from '../components/cube/MoveVisualizer';
import { theme } from '../constants/theme';
import { getCubeStateAtStep } from '../domain/cubeEngine';
import { formatMoves } from '../domain/moveParser';
import { useSolutionStore } from '../store/useSolutionStore';

export function SolutionScreen({ route }: RootStackScreenProps<'Solution'>) {
  const storeSolution = useSolutionStore((s) => s.solution);
  const solution = route.params.solution ?? storeSolution;
  const currentStepIndex = useSolutionStore((s) => s.currentStepIndex);
  const nextStep = useSolutionStore((s) => s.nextStep);
  const prevStep = useSolutionStore((s) => s.prevStep);
  const resetSteps = useSolutionStore((s) => s.resetSteps);
  const setSolution = useSolutionStore((s) => s.setSolution);

  useEffect(() => {
    if (route.params.solution) {
      setSolution(route.params.solution);
    }
  }, [route.params.solution, setSolution]);

  if (!solution) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No hay solución cargada.</Text>
      </View>
    );
  }

  const step = solution.steps[currentStepIndex];
  const isFirst = currentStepIndex === 0;
  const isLast = currentStepIndex === solution.steps.length - 1;
  const cubeAtStep = getCubeStateAtStep(solution.cubeState, solution.moves, currentStepIndex);

  return (
    <View style={styles.container}>
      <Cube3DView
        cubeState={cubeAtStep}
        highlightFace={step.affectedFace}
        height={260}
      />

      <Card>
        <Text style={styles.stepLabel}>
          Paso {currentStepIndex + 1} de {solution.steps.length}
        </Text>
        <Text style={styles.move}>{step.move}</Text>
        <Text style={styles.description}>{step.description}</Text>
        <MoveVisualizer move={step.move} />
      </Card>

      <View style={styles.controls}>
        <Button title="Anterior" variant="secondary" onPress={prevStep} disabled={isFirst} />
        <Button title="Siguiente" onPress={nextStep} disabled={isLast} />
      </View>

      <Button title="Reiniciar pasos" variant="outline" onPress={resetSteps} />

      <Text style={styles.fullSolution}>Secuencia completa:</Text>
      <Text style={styles.movesText}>{formatMoves(solution.moves)}</Text>

      <FlatList
        data={solution.steps}
        keyExtractor={(item) => `${item.index}-${item.move}`}
        style={styles.list}
        renderItem={({ item }) => (
          <View
            style={[
              styles.listItem,
              item.index === currentStepIndex && styles.listItemActive,
            ]}
          >
            <Text style={styles.listIndex}>{item.index + 1}.</Text>
            <Text style={styles.listMove}>{item.move}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  stepLabel: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm,
  },
  move: {
    fontSize: theme.fontSize.xxl,
    fontWeight: '800',
    color: theme.colors.primary,
    textAlign: 'center',
    marginVertical: theme.spacing.sm,
  },
  description: {
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  controls: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  fullSolution: {
    color: theme.colors.textMuted,
    marginTop: theme.spacing.sm,
  },
  movesText: {
    color: theme.colors.text,
    fontSize: theme.fontSize.sm,
    lineHeight: 20,
  },
  list: {
    maxHeight: 160,
  },
  listItem: {
    flexDirection: 'row',
    paddingVertical: 6,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.radius.sm,
  },
  listItemActive: {
    backgroundColor: theme.colors.surfaceLight,
  },
  listIndex: {
    color: theme.colors.textMuted,
    width: 28,
  },
  listMove: {
    color: theme.colors.text,
    fontWeight: '600',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: theme.colors.textMuted,
  },
});
