import { create } from 'zustand';
import type { Solution } from '../types/solution';

type SolutionStore = {
  solution: Solution | null;
  currentStepIndex: number;
  isSolving: boolean;
  error: string | null;

  setSolution: (solution: Solution | null) => void;
  setIsSolving: (value: boolean) => void;
  setError: (error: string | null) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetSteps: () => void;
  goToStep: (index: number) => void;
};

export const useSolutionStore = create<SolutionStore>((set, get) => ({
  solution: null,
  currentStepIndex: 0,
  isSolving: false,
  error: null,

  setSolution: (solution) => set({ solution, currentStepIndex: 0, error: null }),

  setIsSolving: (value) => set({ isSolving: value }),

  setError: (error) => set({ error }),

  nextStep: () => {
    const { solution, currentStepIndex } = get();
    if (!solution) return;
    if (currentStepIndex < solution.steps.length - 1) {
      set({ currentStepIndex: currentStepIndex + 1 });
    }
  },

  prevStep: () => {
    const { currentStepIndex } = get();
    if (currentStepIndex > 0) {
      set({ currentStepIndex: currentStepIndex - 1 });
    }
  },

  resetSteps: () => set({ currentStepIndex: 0 }),

  goToStep: (index) => {
    const { solution } = get();
    if (!solution) return;
    const clamped = Math.max(0, Math.min(index, solution.steps.length - 1));
    set({ currentStepIndex: clamped });
  },
}));
