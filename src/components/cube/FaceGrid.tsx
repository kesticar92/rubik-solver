import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CubeColor, EditableSticker } from '../../types/cube';
import { CUBE_COLOR_HEX } from '../../constants/colors';
import { theme } from '../../constants/theme';

type Props = {
  stickers: EditableSticker[] | CubeColor[];
  selectedIndex: number | null;
  onSelectSticker: (index: number) => void;
  readOnly?: boolean;
};

export function FaceGrid({ stickers, selectedIndex, onSelectSticker, readOnly }: Props) {
  return (
    <View style={styles.grid}>
      {stickers.map((sticker, index) => {
        const isSelected = selectedIndex === index;
        const bg =
          sticker === null ? theme.colors.surfaceLight : CUBE_COLOR_HEX[sticker as CubeColor];

        return (
          <Pressable
            key={index}
            onPress={() => !readOnly && onSelectSticker(index)}
            style={[
              styles.cell,
              { backgroundColor: bg },
              isSelected && styles.cellSelected,
              sticker === null && styles.cellEmpty,
            ]}
            disabled={readOnly}
          >
            {sticker === null ? (
              <Text style={styles.placeholder}>?</Text>
            ) : (
              <Text style={styles.letter}>{sticker}</Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 240,
    alignSelf: 'center',
    gap: 6,
  },
  cell: {
    width: 72,
    height: 72,
    borderRadius: theme.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.border,
  },
  cellSelected: {
    borderColor: theme.colors.primary,
    borderWidth: 3,
  },
  cellEmpty: {
    borderStyle: 'dashed',
  },
  placeholder: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.lg,
  },
  letter: {
    fontWeight: '700',
    color: 'rgba(0,0,0,0.35)',
    fontSize: theme.fontSize.md,
  },
});
