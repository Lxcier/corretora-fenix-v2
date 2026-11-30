import { create } from "zustand";
import { persist } from "zustand/middleware";

type PrefsState = {
  favorites: string[];
  compare: string[];
  hydrated: boolean;
  setHydrated: () => void;
  toggleFavorite: (id: string) => void;
  toggleCompare: (id: string) => boolean;
  clearCompare: () => void;
};

export const usePrefs = create<PrefsState>()(
  persist(
    (set, get) => ({
      favorites: [],
      compare: [],
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),
      toggleFavorite: (id) => {
        const current = get().favorites;
        set({
          favorites: current.includes(id)
            ? current.filter((item) => item !== id)
            : [...current, id],
        });
      },
      toggleCompare: (id) => {
        const current = get().compare;
        if (current.includes(id)) {
          set({ compare: current.filter((item) => item !== id) });
          return true;
        }
        if (current.length >= 3) return false;
        set({ compare: [...current, id] });
        return true;
      },
      clearCompare: () => set({ compare: [] }),
    }),
    {
      name: "fenix-prefs",
      skipHydration: true,
      partialize: (state) => ({
        favorites: state.favorites,
        compare: state.compare,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);
