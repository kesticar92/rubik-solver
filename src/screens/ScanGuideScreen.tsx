import { useEffect } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import type { RootStackScreenProps } from '../types/navigation';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { FACE_HINTS, FACE_LABELS } from '../constants/faces';
import { theme } from '../constants/theme';
import { useCubeStore } from '../store/useCubeStore';

export function ScanGuideScreen({ navigation, route }: RootStackScreenProps<'ScanGuide'>) {
  const { mode } = route.params;
  const {
    getCurrentFaceId,
    getProgress,
    isScanComplete,
    setMode,
    loadFaceForEditing,
    captures,
  } = useCubeStore();

  useEffect(() => {
    setMode(mode);
  }, [mode, setMode]);

  const faceId = getCurrentFaceId();
  const progress = getProgress();

  useEffect(() => {
    if (isScanComplete()) {
      navigation.replace('CubeReview');
    }
  }, [captures, isScanComplete, navigation]);

  const continueFlow = () => {
    loadFaceForEditing(faceId);

    if (mode === 'camera') {
      navigation.navigate('CameraCapture', { faceId });
    } else {
      navigation.navigate('FaceReview', { faceId });
    }
  };

  const fillDemo = () => {
    Alert.alert(
      'Cubo de demostración',
      'Se cargará un cubo resuelto de ejemplo para probar el solver.',
      [
        {
          text: 'Cargar',
          onPress: () => {
            const { resetScan, buildFinalCubeState } = useCubeStore.getState();
            resetScan();
            const faces = [
              { id: 'F' as const, c: 'G' as const },
              { id: 'R' as const, c: 'R' as const },
              { id: 'L' as const, c: 'O' as const },
              { id: 'U' as const, c: 'W' as const },
              { id: 'D' as const, c: 'Y' as const },
              { id: 'B' as const, c: 'B' as const },
            ];
            const captures = { ...useCubeStore.getState().captures };
            for (const { id, c } of faces) {
              captures[id] = {
                faceId: id,
                stickers: Array(9).fill(c),
                source: 'manual',
              };
            }
            useCubeStore.setState({ captures, currentFaceIndex: 6 });
            buildFinalCubeState();
            navigation.replace('CubeReview');
          },
        },
        { text: 'Cancelar', style: 'cancel' },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <ProgressBar
        current={progress.current}
        total={progress.total}
        label="Progreso de captura"
      />

      <Card style={styles.card}>
        <Text style={styles.faceName}>{FACE_LABELS[faceId]}</Text>
        <Text style={styles.hint}>{FACE_HINTS[faceId]}</Text>
        <Text style={styles.mode}>
          Modo: {mode === 'camera' ? 'Cámara' : 'Manual'}
        </Text>
      </Card>

      <Button title="Continuar con esta cara" onPress={continueFlow} />
      <Button
        title="Cargar cubo de prueba"
        variant="outline"
        onPress={fillDemo}
        style={styles.gap}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  card: {
    gap: theme.spacing.sm,
  },
  faceName: {
    fontSize: theme.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text,
  },
  hint: {
    color: theme.colors.textMuted,
    lineHeight: 22,
  },
  mode: {
    color: theme.colors.primary,
    marginTop: theme.spacing.sm,
    fontWeight: '600',
  },
  gap: {
    marginTop: 'auto',
  },
});
