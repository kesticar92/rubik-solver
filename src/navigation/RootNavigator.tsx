import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { theme } from '../constants/theme';
import { HomeScreen } from '../screens/HomeScreen';
import { ScanGuideScreen } from '../screens/ScanGuideScreen';
import { CameraCaptureScreen } from '../screens/CameraCaptureScreen';
import { FaceReviewScreen } from '../screens/FaceReviewScreen';
import { CubeReviewScreen } from '../screens/CubeReviewScreen';
import { SolvingScreen } from '../screens/SolvingScreen';
import { SolutionScreen } from '../screens/SolutionScreen';
import { HistoryScreen } from '../screens/HistoryScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.text,
    border: theme.colors.border,
    primary: theme.colors.primary,
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.surface },
          headerTintColor: theme.colors.text,
          headerTitleStyle: { fontWeight: '600' },
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Rubik Solver' }}
        />
        <Stack.Screen
          name="ScanGuide"
          component={ScanGuideScreen}
          options={{ title: 'Escanear cubo' }}
        />
        <Stack.Screen
          name="CameraCapture"
          component={CameraCaptureScreen}
          options={{ title: 'Capturar cara' }}
        />
        <Stack.Screen
          name="FaceReview"
          component={FaceReviewScreen}
          options={{ title: 'Revisar colores' }}
        />
        <Stack.Screen
          name="CubeReview"
          component={CubeReviewScreen}
          options={{ title: 'Revisar cubo' }}
        />
        <Stack.Screen
          name="Solving"
          component={SolvingScreen}
          options={{ title: 'Resolviendo', headerBackVisible: false }}
        />
        <Stack.Screen
          name="Solution"
          component={SolutionScreen}
          options={{ title: 'Solución' }}
        />
        <Stack.Screen
          name="History"
          component={HistoryScreen}
          options={{ title: 'Historial' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
