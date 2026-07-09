import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { RaceResult } from '@/types';

interface HistoryState {
  history: RaceResult[];
  addResult: (result: RaceResult) => void;
  clearHistory: () => void;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      history: [],
      addResult: (result) =>
        set((state) => ({ history: [result, ...state.history].slice(0, 100) })),
      clearHistory: () => set({ history: [] }),
    }),
    { name: 'duck-race-history' }
  )
);
