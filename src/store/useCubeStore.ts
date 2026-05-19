import { create } from 'zustand';
import type { CubeFace, CubeFaceId, CubeState, EditableFace, FaceCapture } from '../types/cube';
import { SCAN_FACE_ORDER } from '../constants/faces';
import {
  buildCubeStateFromCaptures,
  createEmptyEditableFace,
  editableFaceToCubeFace,
  isFaceComplete,
} from '../domain/cubeModel';

type ScanMode = 'camera' | 'manual';

type CubeStore = {
  mode: ScanMode;
  currentFaceIndex: number;
  captures: Partial<Record<CubeFaceId, FaceCapture>>;
  editingFace: EditableFace;
  cubeState: CubeState | null;

  setMode: (mode: ScanMode) => void;
  resetScan: () => void;
  getCurrentFaceId: () => CubeFaceId;
  setEditingSticker: (index: number, color: EditableFace[number]) => void;
  setEditingFace: (face: EditableFace) => void;
  loadFaceForEditing: (faceId: CubeFaceId, stickers?: CubeFace) => void;
  confirmCurrentFace: (source: FaceCapture['source'], imageUri?: string) => boolean;
  goToNextFace: () => boolean;
  isScanComplete: () => boolean;
  buildFinalCubeState: () => CubeState;
  getProgress: () => { current: number; total: number };
};

export const useCubeStore = create<CubeStore>((set, get) => ({
  mode: 'manual',
  currentFaceIndex: 0,
  captures: {},
  editingFace: createEmptyEditableFace(),
  cubeState: null,

  setMode: (mode) => set({ mode }),

  resetScan: () =>
    set({
      currentFaceIndex: 0,
      captures: {},
      editingFace: createEmptyEditableFace(),
      cubeState: null,
    }),

  getCurrentFaceId: () => SCAN_FACE_ORDER[get().currentFaceIndex],

  setEditingSticker: (index, color) => {
    const face = [...get().editingFace];
    face[index] = color;
    set({ editingFace: face });
  },

  setEditingFace: (face) => set({ editingFace: face }),

  loadFaceForEditing: (faceId, stickers) => {
    const existing = get().captures[faceId];
    const base = stickers ?? existing?.stickers;
    const editing: EditableFace = base
      ? (base.map((c) => c) as EditableFace)
      : createEmptyEditableFace();
    set({ editingFace: editing });
  },

  confirmCurrentFace: (source, imageUri) => {
    if (!isFaceComplete(get().editingFace)) {
      return false;
    }

    const faceId = get().getCurrentFaceId();
    const stickers = editableFaceToCubeFace(get().editingFace);
    const capture: FaceCapture = { faceId, stickers, source, imageUri };

    set((state) => ({
      captures: { ...state.captures, [faceId]: capture },
    }));

    return true;
  },

  goToNextFace: () => {
    const nextIndex = get().currentFaceIndex + 1;
    if (nextIndex >= SCAN_FACE_ORDER.length) {
      const cubeState = get().buildFinalCubeState();
      set({ cubeState, currentFaceIndex: nextIndex });
      return false;
    }

    set({
      currentFaceIndex: nextIndex,
      editingFace: createEmptyEditableFace(),
    });
    return true;
  },

  isScanComplete: () => SCAN_FACE_ORDER.every((id) => Boolean(get().captures[id])),

  buildFinalCubeState: () => {
    const faceMap: Partial<Record<CubeFaceId, CubeFace>> = {};
    for (const [id, capture] of Object.entries(get().captures)) {
      faceMap[id as CubeFaceId] = capture.stickers;
    }
    const state = buildCubeStateFromCaptures(faceMap);
    set({ cubeState: state });
    return state;
  },

  getProgress: () => ({
    current: Math.min(get().currentFaceIndex + 1, SCAN_FACE_ORDER.length),
    total: SCAN_FACE_ORDER.length,
  }),
}));
