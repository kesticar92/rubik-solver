import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import type { RootStackScreenProps } from '../types/navigation';
import { Button } from '../components/ui/Button';
import { FaceOverlay } from '../components/camera/FaceOverlay';
import { FACE_HINTS, FACE_LABELS } from '../constants/faces';
import { theme } from '../constants/theme';
import { pickImageFromGallery } from '../services/cameraService';
import { detectColorsFromImage } from '../services/colorDetectionService';
import { useCubeStore } from '../store/useCubeStore';
import { getErrorMessage } from '../utils/errors';

export function CameraCaptureScreen({
  navigation,
  route,
}: RootStackScreenProps<'CameraCapture'>) {
  const { faceId } = route.params;
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [capturing, setCapturing] = useState(false);
  const loadFaceForEditing = useCubeStore((s) => s.loadFaceForEditing);
  const setEditingFace = useCubeStore((s) => s.setEditingFace);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const processImage = async (uri: string) => {
    setCapturing(true);
    try {
      const detected = await detectColorsFromImage(uri);
      loadFaceForEditing(faceId, detected);
      navigation.replace('FaceReview', { faceId, imageUri: uri });
    } catch (error) {
      Alert.alert('Detección fallida', getErrorMessage(error), [
        {
          text: 'Corregir manualmente',
          onPress: () => {
            loadFaceForEditing(faceId);
            navigation.replace('FaceReview', { faceId, imageUri: uri });
          },
        },
        { text: 'Reintentar', style: 'cancel' },
      ]);
    } finally {
      setCapturing(false);
    }
  };

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    setCapturing(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.9 });
      if (photo?.uri) {
        await processImage(photo.uri);
      }
    } catch (error) {
      Alert.alert('Error', getErrorMessage(error));
    } finally {
      setCapturing(false);
    }
  };

  const pickGallery = async () => {
    try {
      const uri = await pickImageFromGallery();
      if (uri) await processImage(uri);
    } catch (error) {
      Alert.alert('Error', getErrorMessage(error));
    }
  };

  if (!permission) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Button title="Permitir cámara" onPress={requestPermission} />
        <Button
          title="Usar galería"
          variant="outline"
          onPress={pickGallery}
          style={styles.gap}
        />
        <Button
          title="Entrada manual"
          variant="secondary"
          onPress={() => {
            loadFaceForEditing(faceId);
            setEditingFace(useCubeStore.getState().editingFace);
            navigation.replace('FaceReview', { faceId });
          }}
          style={styles.gap}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing="back">
        <FaceOverlay hint={`${FACE_LABELS[faceId]}: ${FACE_HINTS[faceId]}`} />
      </CameraView>
      <View style={styles.controls}>
        <Button
          title={capturing ? 'Procesando...' : 'Capturar'}
          onPress={takePhoto}
          loading={capturing}
        />
        <Button title="Galería" variant="outline" onPress={pickGallery} style={styles.gap} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  controls: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
  },
  gap: {
    marginTop: theme.spacing.sm,
  },
});
