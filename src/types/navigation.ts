import type { CubeFaceId } from './cube';
import type { Solution } from './solution';

export type RootStackParamList = {
  Home: undefined;
  ScanGuide: { mode: 'camera' | 'manual' };
  CameraCapture: { faceId: CubeFaceId };
  FaceReview: { faceId: CubeFaceId; imageUri?: string };
  CubeReview: undefined;
  Solving: undefined;
  Solution: { solutionId?: string; solution?: Solution };
  History: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> = {
  navigation: import('@react-navigation/native-stack').NativeStackNavigationProp<
    RootStackParamList,
    T
  >;
  route: import('@react-navigation/native').RouteProp<RootStackParamList, T>;
};
