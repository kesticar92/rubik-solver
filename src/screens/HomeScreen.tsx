import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { RootStackScreenProps } from '../types/navigation';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { theme } from '../constants/theme';
import { useHistoryStore } from '../store/useHistoryStore';
import { useCubeStore } from '../store/useCubeStore';

export function HomeScreen({ navigation }: RootStackScreenProps<'Home'>) {
  const hydrate = useHistoryStore((s) => s.hydrate);
  const entries = useHistoryStore((s) => s.entries);
  const resetScan = useCubeStore((s) => s.resetScan);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const startScan = (mode: 'camera' | 'manual') => {
    resetScan();
    navigation.navigate('ScanGuide', { mode });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resuelve tu Rubik 3×3</Text>
      <Text style={styles.subtitle}>
        Escanea las 6 caras o ingresa los colores manualmente y obtén la secuencia de
        movimientos paso a paso.
      </Text>

      <Card style={styles.card}>
        <Button title="Escanear cubo" onPress={() => startScan('camera')} />
        <Button
          title="Entrada manual"
          variant="outline"
          onPress={() => startScan('manual')}
          style={styles.buttonGap}
        />
        <Button
          title={`Historial (${entries.length})`}
          variant="secondary"
          onPress={() => navigation.navigate('History')}
          style={styles.buttonGap}
        />
      </Card>

      <Text style={styles.footer}>Convención: F → R → L → U → D → B</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  title: {
    fontSize: theme.fontSize.xxl,
    fontWeight: '800',
    color: theme.colors.text,
    marginTop: theme.spacing.lg,
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
    lineHeight: 24,
  },
  card: {
    gap: theme.spacing.sm,
    marginTop: theme.spacing.md,
  },
  buttonGap: {
    marginTop: theme.spacing.sm,
  },
  footer: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm,
    textAlign: 'center',
  },
});
