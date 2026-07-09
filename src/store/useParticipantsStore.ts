import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Participant } from '@/types';
import { generateDuckAppearance } from '@/utils/duckGenerator';
import { cryptoRandom } from '@/utils/random';

interface ParticipantsState {
  participants: Participant[];
  addParticipant: (name: string) => boolean; // returns false if duplicate or max reached
  removeParticipant: (id: string) => void;
  editParticipant: (id: string, name: string) => boolean;
  bulkAdd: (names: string[]) => { added: number; skipped: number };
  clearAll: () => void;
  reorderParticipants: (from: number, to: number) => void;
  maxParticipants: number;
  setMaxParticipants: (max: number) => void;
}

function generateId(): string {
  const arr = new Uint32Array(2);
  crypto.getRandomValues(arr);
  return arr[0].toString(36) + arr[1].toString(36);
}

export const useParticipantsStore = create<ParticipantsState>()(
  persist(
    (set, get) => ({
      participants: [],
      maxParticipants: 20,

      addParticipant: (name: string) => {
        const trimmed = name.trim();
        if (!trimmed) return false;
        const { participants, maxParticipants } = get();
        if (participants.length >= maxParticipants) return false;
        const isDuplicate = participants.some(
          (p) => p.name.toLowerCase() === trimmed.toLowerCase()
        );
        if (isDuplicate) return false;

        const newParticipant: Participant = {
          id: generateId(),
          name: trimmed,
          appearance: generateDuckAppearance(participants.length),
        };
        set({ participants: [...participants, newParticipant] });
        return true;
      },

      removeParticipant: (id: string) => {
        set((state) => ({
          participants: state.participants.filter((p) => p.id !== id),
        }));
      },

      editParticipant: (id: string, name: string) => {
        const trimmed = name.trim();
        if (!trimmed) return false;
        const { participants } = get();
        const isDuplicate = participants.some(
          (p) => p.id !== id && p.name.toLowerCase() === trimmed.toLowerCase()
        );
        if (isDuplicate) return false;
        set({
          participants: participants.map((p) =>
            p.id === id ? { ...p, name: trimmed } : p
          ),
        });
        return true;
      },

      bulkAdd: (names: string[]) => {
        const { participants, maxParticipants } = get();
        let added = 0;
        let skipped = 0;
        const newParticipants = [...participants];

        for (const rawName of names) {
          const trimmed = rawName.trim();
          if (!trimmed) { skipped++; continue; }
          if (newParticipants.length >= maxParticipants) { skipped++; continue; }
          const isDuplicate = newParticipants.some(
            (p) => p.name.toLowerCase() === trimmed.toLowerCase()
          );
          if (isDuplicate) { skipped++; continue; }
          newParticipants.push({
            id: generateId(),
            name: trimmed,
            appearance: generateDuckAppearance(newParticipants.length),
          });
          added++;
        }
        set({ participants: newParticipants });
        return { added, skipped };
      },

      clearAll: () => set({ participants: [] }),

      reorderParticipants: (from: number, to: number) => {
        const { participants } = get();
        const result = [...participants];
        const [removed] = result.splice(from, 1);
        result.splice(to, 0, removed);
        set({ participants: result });
      },

      setMaxParticipants: (max: number) => set({ maxParticipants: max }),
    }),
    { name: 'duck-race-participants' }
  )
);
