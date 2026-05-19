import { useEffect } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { RootStackScreenProps } from '../types/navigation';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { theme } from '../constants/theme';
import { buildSolutionSteps, formatMoves } from '../domain/moveParser';
import { useHistoryStore } from '../store/useHistoryStore';
import { useSolutionStore } from '../store/useSolutionStore';
import type { Solution } from '../types/solution';

export function HistoryScreen({ navigation }: RootStackScreenProps<'History'>) {
  const { entries, hydrate, isLoading, removeEntry, clearAll } = useHistoryStore();
  const setSolution = useSolutionStore((s) => s.setSolution);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const openEntry = (entry: (typeof entries)[0]) => {
    const solution: Solution = {
      id: entry.id,
      cubeState: entry.cubeSnapshot,
      moves: entry.moves,
      steps: buildSolutionSteps(entry.moves),
      createdAt: entry.solvedAt,
      moveCount: entry.moveCount,
    };
    setSolution(solution);
    navigation.navigate('Solution', { solution });
  };

  const confirmClear = () => {
    Alert.alert('Borrar historial', '¿Eliminar todos los registros?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Borrar', style: 'destructive', onPress: clearAll },
    ]);
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <Text style={styles.muted}>Cargando historial...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {entries.length === 0 ? (
        <Card>
          <Text style={styles.muted}>Aún no has resuelto ningún cubo.</Text>
        </Card>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable onPress={() => openEntry(item)}>
              <Card style={styles.item}>
                <Text style={styles.date}>
                  {new Date(item.solvedAt).toLocaleString('es')}
                </Text>
                <Text style={styles.moves}>{item.moveCount} movimientos</Text>
                <Text style={styles.preview} numberOfLines={1}>
                  {formatMoves(item.moves)}
                </Text>
                <Button
                  title="Eliminar"
                  variant="danger"
                  onPress={() => removeEntry(item.id)}
                  style={styles.deleteBtn}
                />
              </Card>
            </Pressable>
          )}
        />
      )}

      {entries.length > 0 ? (
        <Button title="Borrar todo" variant="outline" onPress={confirmClear} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    gap: theme.spacing.sm,
    paddingBottom: theme.spacing.xl,
  },
  item: {
    marginBottom: theme.spacing.sm,
  },
  date: {
    color: theme.colors.text,
    fontWeight: '600',
  },
  moves: {
    color: theme.colors.primary,
    marginTop: 4,
  },
  preview: {
    color: theme.colors.textMuted,
    marginTop: 4,
    fontSize: theme.fontSize.sm,
  },
  deleteBtn: {
    marginTop: theme.spacing.sm,
  },
  muted: {
    color: theme.colors.textMuted,
  },
});
