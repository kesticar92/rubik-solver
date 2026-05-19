import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { CubeColor } from '../types/cube';
import type { RootStackScreenProps } from '../types/navigation';
import { Button } from '../components/ui/Button';
import { ColorPicker } from '../components/cube/ColorPicker';
import { FaceGrid } from '../components/cube/FaceGrid';
import { FACE_LABELS } from '../constants/faces';
import { theme } from '../constants/theme';
import { isFaceComplete } from '../domain/cubeModel';
import { useCubeStore } from '../store/useCubeStore';

export function FaceReviewScreen({
  navigation,
  route,
}: RootStackScreenProps<'FaceReview'>) {
  const { faceId, imageUri } = route.params;
  const editingFace = useCubeStore((s) => s.editingFace);
  const setEditingSticker = useCubeStore((s) => s.setEditingSticker);
  const confirmCurrentFace = useCubeStore((s) => s.confirmCurrentFace);
  const goToNextFace = useCubeStore((s) => s.goToNextFace);
  const mode = useCubeStore((s) => s.mode);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<CubeColor | null>(null);

  const applyColor = (color: CubeColor) => {
    setSelectedColor(color);
    if (selectedIndex !== null) {
      setEditingSticker(selectedIndex, color);
    }
  };

  const confirm = () => {
    if (!isFaceComplete(editingFace)) {
      Alert.alert('Cara incompleta', 'Asigna los 9 colores antes de continuar.');
      return;
    }

    const source = mode === 'camera' ? 'camera' : 'manual';
    const ok = confirmCurrentFace(source, imageUri);
    if (!ok) return;

    const hasMore = goToNextFace();
    if (hasMore) {
      navigation.replace('ScanGuide', { mode });
    } else {
      navigation.replace('CubeReview');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{FACE_LABELS[faceId]}</Text>
      <Text style={styles.subtitle}>Toca cada celda y corrige el color si es necesario.</Text>

      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.preview} resizeMode="cover" />
      ) : null}

      <FaceGrid
        stickers={editingFace}
        selectedIndex={selectedIndex}
        onSelectSticker={setSelectedIndex}
      />

      <ColorPicker selected={selectedColor} onSelect={applyColor} />

      <Button title="Confirmar cara" onPress={confirm} style={styles.confirm} />
      <Button
        title="Volver a capturar"
        variant="outline"
        onPress={() => navigation.goBack()}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  title: {
    fontSize: theme.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text,
  },
  subtitle: {
    color: theme.colors.textMuted,
  },
  preview: {
    width: '100%',
    height: 160,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surfaceLight,
  },
  confirm: {
    marginTop: theme.spacing.md,
  },
});
