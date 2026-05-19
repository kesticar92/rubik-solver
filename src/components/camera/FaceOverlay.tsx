import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../../constants/theme';

type Props = {
  hint: string;
};

/** Guía visual de encuadre para capturar una cara 3×3. */
export function FaceOverlay({ hint }: Props) {
  return (
    <View style={styles.overlay} pointerEvents="none">
      <Text style={styles.hint}>{hint}</Text>
      <View style={styles.frame}>
        {Array.from({ length: 9 }).map((_, i) => (
          <View key={i} style={styles.cell} />
        ))}
      </View>
      <Text style={styles.subhint}>Alinea el cubo dentro del recuadro</Text>
    </View>
  );
}

const FRAME = 280;
const CELL = FRAME / 3 - 4;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.overlay,
    gap: theme.spacing.md,
  },
  hint: {
    color: theme.colors.text,
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
  subhint: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm,
  },
  frame: {
    width: FRAME,
    height: FRAME,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    borderWidth: 3,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    padding: 4,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
  },
  cell: {
    width: CELL,
    height: CELL,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    borderRadius: 4,
  },
});
