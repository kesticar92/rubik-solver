import { Camera } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { AppError } from '../utils/errors';

export type CameraPermissionStatus = 'granted' | 'denied' | 'undetermined';

export async function requestCameraPermissions(): Promise<boolean> {
  const { status } = await Camera.requestCameraPermissionsAsync();
  return status === 'granted';
}

export async function getCameraPermissionStatus(): Promise<CameraPermissionStatus> {
  const { status } = await Camera.getCameraPermissionsAsync();
  if (status === 'granted') return 'granted';
  if (status === 'denied') return 'denied';
  return 'undetermined';
}

export async function ensureCameraPermission(): Promise<void> {
  const granted = await requestCameraPermissions();
  if (!granted) {
    throw new AppError(
      'PERMISSION_DENIED',
      'Se necesita permiso de cámara para escanear el cubo.',
    );
  }
}

/** Alternativa: elegir foto desde galería (útil en simulador). */
export async function pickImageFromGallery(): Promise<string | null> {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== 'granted') {
    throw new AppError('PERMISSION_DENIED', 'Se necesita permiso para acceder a la galería.');
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    quality: 0.9,
    allowsEditing: true,
    aspect: [1, 1],
  });

  if (result.canceled || !result.assets[0]) {
    return null;
  }

  return result.assets[0].uri;
}
