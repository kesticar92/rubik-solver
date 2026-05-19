import { StyleSheet, Text, View } from 'react-native';
import type { CubeState } from '../../types/cube';
import { CUBE_COLOR_HEX } from '../../constants/colors';
import { FACE_LABELS } from '../../constants/faces';
import { theme } from '../../constants/theme';

type Props = {
  cubeState: CubeState;
};

function MiniFace({ face, label }: { face: CubeState['U']; label: string }) {
  return (
    <View style={styles.miniFaceWrap}>
      <Text style={styles.miniLabel}>{label}</Text>
      <View style={styles.miniGrid}>
        {face.map((color, i) => (
          <View
            key={i}
            style={[styles.miniCell, { backgroundColor: CUBE_COLOR_HEX[color] }]}
          />
        ))}
      </View>
    </View>
  );
}

/** Vista en red simplificada del cubo (layout cruz). */
export function CubeNetView({ cubeState }: Props) {
  return (
    <View style={styles.net}>
      <View style={styles.row}>
        <View style={styles.spacer} />
        <MiniFace face={cubeState.U} label={FACE_LABELS.U} />
        <View style={styles.spacer} />
      </View>
      <View style={styles.row}>
        <MiniFace face={cubeState.L} label={FACE_LABELS.L} />
        <MiniFace face={cubeState.F} label={FACE_LABELS.F} />
        <MiniFace face={cubeState.R} label={FACE_LABELS.R} />
        <MiniFace face={cubeState.B} label={FACE_LABELS.B} />
      </View>
      <View style={styles.row}>
        <View style={styles.spacer} />
        <MiniFace face={cubeState.D} label={FACE_LABELS.D} />
        <View style={styles.spacer} />
      </View>
    </View>
  );
}

const MINI = 14;

const styles = StyleSheet.create({
  net: {
    gap: 4,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'flex-start',
  },
  spacer: {
    width: MINI * 3 + 8,
  },
  miniFaceWrap: {
    alignItems: 'center',
    gap: 2,
  },
  miniLabel: {
    color: theme.colors.textMuted,
    fontSize: 10,
  },
  miniGrid: {
    width: MINI * 3 + 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },
  miniCell: {
    width: MINI,
    height: MINI,
    borderRadius: 2,
    borderWidth: 0.5,
    borderColor: theme.colors.border,
  },
});
