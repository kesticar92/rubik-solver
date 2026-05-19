import type { ExpoWebGLRenderingContext } from 'expo-gl';
import * as THREE from 'three';
import type { CubeFaceId, CubeState } from '../../types/cube';
import { CUBE_BLACK, cubeColorToHex, cubeStateToCubies } from '../../domain/cube3dMapper';

const CUBIE_SIZE = 0.92;
const CUBIE_GAP = 1.02;

export type Cube3DScene = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  cubeGroup: THREE.Group;
  gl: ExpoWebGLRenderingContext;
};

function faceMaterial(color: string, highlighted: boolean): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: highlighted ? color : '#000000',
    emissiveIntensity: highlighted ? 0.35 : 0,
    metalness: 0.05,
    roughness: 0.55,
  });
}

function disposeGroup(group: THREE.Group): void {
  group.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => material.dispose());
    }
  });
  group.clear();
}

function isFaceHighlighted(
  face: CubeFaceId | undefined,
  axis: 'px' | 'nx' | 'py' | 'ny' | 'pz' | 'nz',
): boolean {
  if (!face) return false;
  const map: Record<CubeFaceId, 'px' | 'nx' | 'py' | 'ny' | 'pz' | 'nz'> = {
    R: 'px',
    L: 'nx',
    U: 'py',
    D: 'ny',
    F: 'pz',
    B: 'nz',
  };
  return map[face] === axis;
}

export function buildCubeGroup(state: CubeState, highlightFace?: CubeFaceId): THREE.Group {
  const group = new THREE.Group();
  const cubies = cubeStateToCubies(state);

  for (const cubie of cubies) {
    const materials = [
      faceMaterial(
        cubie.colors.px ? cubeColorToHex(cubie.colors.px) : CUBE_BLACK,
        isFaceHighlighted(highlightFace, 'px'),
      ),
      faceMaterial(
        cubie.colors.nx ? cubeColorToHex(cubie.colors.nx) : CUBE_BLACK,
        isFaceHighlighted(highlightFace, 'nx'),
      ),
      faceMaterial(
        cubie.colors.py ? cubeColorToHex(cubie.colors.py) : CUBE_BLACK,
        isFaceHighlighted(highlightFace, 'py'),
      ),
      faceMaterial(
        cubie.colors.ny ? cubeColorToHex(cubie.colors.ny) : CUBE_BLACK,
        isFaceHighlighted(highlightFace, 'ny'),
      ),
      faceMaterial(
        cubie.colors.pz ? cubeColorToHex(cubie.colors.pz) : CUBE_BLACK,
        isFaceHighlighted(highlightFace, 'pz'),
      ),
      faceMaterial(
        cubie.colors.nz ? cubeColorToHex(cubie.colors.nz) : CUBE_BLACK,
        isFaceHighlighted(highlightFace, 'nz'),
      ),
    ];

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(CUBIE_SIZE, CUBIE_SIZE, CUBIE_SIZE), materials);
    mesh.position.set(
      cubie.position.x * CUBIE_GAP,
      cubie.position.y * CUBIE_GAP,
      cubie.position.z * CUBIE_GAP,
    );
    group.add(mesh);
  }

  return group;
}

export function createCube3DScene(gl: ExpoWebGLRenderingContext): Cube3DScene {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#12121a');

  const camera = new THREE.PerspectiveCamera(
    45,
    gl.drawingBufferWidth / gl.drawingBufferHeight,
    0.1,
    100,
  );
  camera.position.set(4.5, 4, 5.5);
  camera.lookAt(0, 0, 0);

  const canvasStub = {
    width: gl.drawingBufferWidth,
    height: gl.drawingBufferHeight,
    style: {},
    addEventListener: () => {},
    removeEventListener: () => {},
    clientHeight: gl.drawingBufferHeight,
    clientWidth: gl.drawingBufferWidth,
  } as unknown as HTMLCanvasElement;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvasStub,
    context: gl,
    antialias: true,
  });
  renderer.setSize(gl.drawingBufferWidth, gl.drawingBufferHeight);

  const ambient = new THREE.AmbientLight(0xffffff, 0.75);
  const key = new THREE.DirectionalLight(0xffffff, 1.1);
  key.position.set(5, 8, 6);
  const fill = new THREE.DirectionalLight(0x8899ff, 0.35);
  fill.position.set(-4, -2, -3);
  scene.add(ambient, key, fill);

  const cubeGroup = new THREE.Group();
  scene.add(cubeGroup);

  return { scene, camera, renderer, cubeGroup, gl };
}

export function updateCubeGroup(
  cubeGroup: THREE.Group,
  state: CubeState,
  highlightFace?: CubeFaceId,
): void {
  disposeGroup(cubeGroup);
  const built = buildCubeGroup(state, highlightFace);
  built.children.forEach((child) => cubeGroup.add(child));
}

export function renderCubeScene(
  ctx: Cube3DScene,
  rotationX: number,
  rotationY: number,
): void {
  ctx.cubeGroup.rotation.x = rotationX;
  ctx.cubeGroup.rotation.y = rotationY;
  ctx.renderer.render(ctx.scene, ctx.camera);
  ctx.gl.endFrameEXP();
}

export function disposeCubeScene(ctx: Cube3DScene): void {
  disposeGroup(ctx.cubeGroup);
  ctx.renderer.dispose();
}
