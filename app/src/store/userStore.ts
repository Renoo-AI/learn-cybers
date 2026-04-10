import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserState {
  xp: number;
  streak: number;
  completedChallenges: string[];
  unlockedLevels: string[];
  proStatus: boolean;
  hasCompletedOnboarding: boolean;
  currentLevel: number;
  flags: number;

  // Actions
  addXp: (amount: number) => void;
  incrementStreak: () => void;
  completeChallenge: (challengeId: string, levelUp?: boolean) => void;
  unlockLevel: (levelId: string) => void;
  setProStatus: (status: boolean) => void;
  completeOnboarding: () => void;
  addFlag: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      xp: 120,
      streak: 7,
      completedChallenges: [],
      unlockedLevels: ['level-1'],
      proStatus: false,
      hasCompletedOnboarding: false,
      currentLevel: 14,
      flags: 42,

      addXp: (amount) => set((state) => ({ xp: state.xp + amount })),
      incrementStreak: () => set((state) => ({ streak: state.streak + 1 })),
      completeChallenge: (challengeId, levelUp) => set((state) => {
        const newState: Partial<UserState> = {
          completedChallenges: state.completedChallenges.includes(challengeId)
            ? state.completedChallenges
            : [...state.completedChallenges, challengeId],
        };
        if (levelUp) {
          newState.currentLevel = state.currentLevel + 1;
        }
        return newState;
      }),
      unlockLevel: (levelId) => set((state) => ({
        unlockedLevels: state.unlockedLevels.includes(levelId)
          ? state.unlockedLevels
          : [...state.unlockedLevels, levelId]
      })),
      setProStatus: (status) => set({ proStatus: status }),
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      addFlag: () => set((state) => ({ flags: state.flags + 1 })),
    }),
    {
      name: 'bytelab-user-storage', // name of the item in the storage (must be unique)
    }
  )
);
