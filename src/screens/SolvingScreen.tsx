import { useEffect } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
import type { RootStackScreenProps } from '../types/navigation';
import { theme } from '../constants/theme';
import { assertCubeValid } from '../services/cubeValidationService';
import { solveCube } from '../services/rubikSolverService';
import { useCubeStore } from '../store/useCubeStore';
import { useHistoryStore } from '../store/useHistoryStore';
import { useSolutionStore } from '../store/useSolutionStore';
import { getErrorMessage } from '../utils/errors';

export function SolvingScreen({ navigation }: RootStackScreenProps<'Solving'>) {
  const cubeState = useCubeStore((s) => s.cubeState);
  const setSolution = useSolutionStore((s) => s.setSolution);
  const setError = useSolutionStore((s) => s.setError);
  const addFromSolution = useHistoryStore((s) => s.addFromSolution);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      if (!cubeState) {
        navigation.replace('Home');
        return;
      }

      try {
        assertCubeValid(cubeState);
        const solution = await solveCube(cubeState);
        if (cancelled) return;

        setSolution(solution);
        await addFromSolution(solution);
        navigation.replace('Solution', { solution });
      } catch (error) {
        if (cancelled) return;
        const message = getErrorMessage(error);
        setError(message);
        Alert.alert('No se pudo resolver', message, [
          { text: 'Revisar cubo', onPress: () => navigation.replace('CubeReview') },
        ]);
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [addFromSolution, cubeState, navigation, setError, setSolution]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      <Text style={styles.text}>Calculando solución...</Text>
      <Text style={styles.subtext}>Esto puede tardar unos segundos</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  text: {
    color: theme.colors.text,
    fontSize: theme.fontSize.lg,
    fontWeight: '600',
  },
  subtext: {
    color: theme.colors.textMuted,
  },
});
