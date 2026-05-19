import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CubeColor } from '../../types/cube';
import { ALL_CUBE_COLORS, CUBE_COLOR_HEX, CUBE_COLOR_LABELS } from '../../constants/colors';
import { theme } from '../../constants/theme';

type Props = {
  selected: CubeColor | null;
  onSelect: (color: CubeColor) => void;
};

export function ColorPicker({ selected, onSelect }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selecciona un color</Text>
      <View style={styles.row}>
        {ALL_CUBE_COLORS.map((color) => (
          <Pressable
            key={color}
            onPress={() => onSelect(color)}
            style={[
              styles.swatch,
              { backgroundColor: CUBE_COLOR_HEX[color] },
              selected === color && styles.selected,
            ]}
            accessibilityLabel={CUBE_COLOR_LABELS[color]}
          >
            <Text style={styles.letter}>{color}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.sm,
  },
  title: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    justifyContent: 'center',
  },
  swatch: {
    width: 48,
    height: 48,
    borderRadius: theme.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: {
    borderColor: theme.colors.text,
    transform: [{ scale: 1.08 }],
  },
  letter: {
    fontWeight: '700',
    color: '#000',
    opacity: 0.6,
  },
});
