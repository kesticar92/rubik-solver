import { create } from 'zustand';
import type { HistoryEntry, Solution } from '../types/solution';
import * as storageService from '../services/storageService';

type HistoryStore = {
  entries: HistoryEntry[];
  isLoading: boolean;
  hydrate: () => Promise<void>;
  addFromSolution: (solution: Solution, thumbnail?: string) => Promise<void>;
  removeEntry: (id: string) => Promise<void>;
  clearAll: () => Promise<void>;
};

export const useHistoryStore = create<HistoryStore>((set, get) => ({
  entries: [],
  isLoading: false,

  hydrate: async () => {
    set({ isLoading: true });
    try {
      const entries = await storageService.loadHistory();
      set({ entries, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  addFromSolution: async (solution, thumbnail) => {
    const entry: HistoryEntry = {
      id: solution.id,
      solvedAt: solution.createdAt,
      moveCount: solution.moveCount,
      thumbnail,
      cubeSnapshot: solution.cubeState,
      moves: solution.moves,
    };
    const updated = await storageService.addHistoryEntry(entry);
    set({ entries: updated });
  },

  removeEntry: async (id) => {
    const updated = await storageService.removeHistoryEntry(id);
    set({ entries: updated });
  },

  clearAll: async () => {
    await storageService.clearHistory();
    set({ entries: [] });
  },
}));
