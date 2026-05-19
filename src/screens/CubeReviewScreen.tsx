import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { RootStackScreenProps } from '../types/navigation';
import { Button } from '../components/ui/Button';
import { Cube3DView } from '../components/cube/Cube3DView';
import { CubeNetView } from '../components/cube/CubeNetView';
import { theme } from '../constants/theme';
import { validateCubeState } from '../services/cubeValidationService';
import { useCubeStore } from '../store/useCubeStore';

export function CubeReviewScreen({ navigation }: RootStackScreenProps<'CubeReview'>) {
  const cubeState = useCubeStore((s) => s.cubeState) ?? useCubeStore.getState().buildFinalCubeState();

  const solve = () => {
    const validation = validateCubeState(cubeState);
    if (!validation.valid) {
      Alert.alert(
        'Cubo no válido',
        validation.errors.map((e) => e.message).join('\n'),
        [
          { text: 'Revisar colores', style: 'cancel' },
          {
            text: 'Volver a escanear',
            onPress: () => {
              useCubeStore.getState().resetScan();
              navigation.navigate('Home');
            },
          },
        ],
      );
      return;
    }

    navigation.navigate('Solving');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Estado del cubo</Text>
      <Text style={styles.subtitle}>
        Revisa que los colores coincidan con tu cubo físico antes de resolver.
      </Text>

      <Cube3DView cubeState={cubeState} height={240} />
      <CubeNetView cubeState={cubeState} />

      <View style={styles.actions}>
        <Button title="Resolver cubo" onPress={solve} />
        <Button
          title="Escanear de nuevo"
          variant="outline"
          onPress={() => {
            useCubeStore.getState().resetScan();
            navigation.navigate('Home');
          }}
          style={styles.gap}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  title: {
    fontSize: theme.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text,
  },
  subtitle: {
    color: theme.colors.textMuted,
    lineHeight: 22,
  },
  actions: {
    marginTop: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  gap: {
    marginTop: theme.spacing.sm,
  },
});
