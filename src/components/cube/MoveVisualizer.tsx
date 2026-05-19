import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { RubikMove } from '../../types/solution';
import { CUBE_COLOR_HEX } from '../../constants/colors';
import { FACE_LABELS } from '../../constants/faces';
import { getMoveRotationConfig } from '../../domain/moveAnimation';
import { getAffectedFace } from '../../domain/moveParser';
import { theme } from '../../constants/theme';

type Props = {
  move: RubikMove;
};

const FACE_COLORS: Record<string, string> = {
  U: CUBE_COLOR_HEX.W,
  D: CUBE_COLOR_HEX.Y,
  F: CUBE_COLOR_HEX.G,
  B: CUBE_COLOR_HEX.B,
  R: CUBE_COLOR_HEX.R,
  L: CUBE_COLOR_HEX.O,
};

export function MoveVisualizer({ move }: Props) {
  const face = getAffectedFace(move);
  const rotation = getMoveRotationConfig(move);
  const rotate = useSharedValue(0);
  const pulse = useSharedValue(1);

  useEffect(() => {
    rotate.value = 0;
    pulse.value = 1;
    rotate.value = withSequence(
      withSpring(rotation.degrees, { damping: 14, stiffness: 120 }),
      withTiming(0, { duration: 350 }),
    );
    pulse.value = withSequence(
      withTiming(1.1, { duration: 100 }),
      withSpring(1, { damping: 12 }),
    );
  }, [move, pulse, rotate, rotation.degrees]);

  const faceStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate.value}deg` }, { scale: pulse.value }],
  }));

  const arrowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 0.9 + pulse.value * 0.1 }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View
        style={[styles.faceBlock, { backgroundColor: FACE_COLORS[face] }, faceStyle]}
      >
        <Text style={styles.faceLetter}>{face}</Text>
      </Animated.View>
      <Animated.Text style={[styles.arrow, arrowStyle]}>
        {rotation.directionLabel}
      </Animated.Text>
      <Text style={styles.hint}>{FACE_LABELS[face]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.lg,
  },
  faceBlock: {
    width: 100,
    height: 100,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: theme.colors.text,
  },
  faceLetter: {
    fontSize: 48,
    fontWeight: '800',
    color: 'rgba(0,0,0,0.45)',
  },
  arrow: {
    fontSize: theme.fontSize.xl,
    color: theme.colors.primary,
    fontWeight: '700',
  },
  hint: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.md,
  },
});
