import { useCallback, useEffect, useRef } from 'react';
import { PanResponder, StyleSheet, Text, View } from 'react-native';
import { GLView, type ExpoWebGLRenderingContext } from 'expo-gl';
import type { CubeFaceId, CubeState } from '../../types/cube';
import { theme } from '../../constants/theme';
import {
  createCube3DScene,
  disposeCubeScene,
  renderCubeScene,
  updateCubeGroup,
  type Cube3DScene,
} from './cube3dScene';

type Props = {
  cubeState: CubeState;
  highlightFace?: CubeFaceId;
  height?: number;
};

export function Cube3DView({ cubeState, highlightFace, height = 280 }: Props) {
  const sceneRef = useRef<Cube3DScene | null>(null);
  const rotationRef = useRef({ x: -0.35, y: 0.55 });
  const frameRef = useRef<number | null>(null);
  const stateRef = useRef(cubeState);
  const highlightRef = useRef(highlightFace);

  stateRef.current = cubeState;
  highlightRef.current = highlightFace;

  const renderFrame = useCallback(() => {
    const ctx = sceneRef.current;
    if (!ctx) return;
    renderCubeScene(ctx, rotationRef.current.x, rotationRef.current.y);
    frameRef.current = requestAnimationFrame(renderFrame);
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        rotationRef.current.y += gesture.dx * 0.008;
        rotationRef.current.x += gesture.dy * 0.008;
        rotationRef.current.x = Math.max(-1.2, Math.min(1.2, rotationRef.current.x));
      },
    }),
  ).current;

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
      if (sceneRef.current) {
        disposeCubeScene(sceneRef.current);
        sceneRef.current = null;
      }
    };
  }, []);

  const onContextCreate = useCallback(
    (gl: ExpoWebGLRenderingContext) => {
      const ctx = createCube3DScene(gl);
      updateCubeGroup(ctx.cubeGroup, stateRef.current, highlightRef.current);
      sceneRef.current = ctx;
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = requestAnimationFrame(renderFrame);
    },
    [renderFrame],
  );

  useEffect(() => {
    if (!sceneRef.current) return;
    updateCubeGroup(sceneRef.current.cubeGroup, cubeState, highlightFace);
  }, [cubeState, highlightFace]);

  return (
    <View style={[styles.wrap, { height }]} {...panResponder.panHandlers}>
      <GLView style={styles.gl} onContextCreate={onContextCreate} />
      <Text style={styles.hint}>Arrastra para rotar la vista</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
    backgroundColor: '#12121a',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  gl: {
    flex: 1,
  },
  hint: {
    position: 'absolute',
    bottom: 8,
    alignSelf: 'center',
    color: theme.colors.textMuted,
    fontSize: 11,
  },
});
