import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface SettingsState {
  signal100: boolean;
  panic: boolean;
  priority: boolean;
  gamezone: string;

  setSignal100: (value: boolean) => void;
  setPanic: (value: boolean) => void;
  setPriority: (value: boolean) => void;
  setGamezone: (value: string) => void;

  updateFromServer: (data: {
    signal100?: boolean;
    panic?: boolean;
    priority?: boolean;
    gamezone?: string;
  }) => void;
}

export const useSettingsStore = create<SettingsState>()(
  devtools((set) => ({
    signal100: false,
    panic: false,
    priority: false,
    gamezone: 'San Andreas',

    setSignal100: (value) => set({ signal100: value }),
    setPanic: (value) => set({ panic: value }),
    setPriority: (value) => set({ priority: value }),
    setGamezone: (value) => set({ gamezone: value }),

    updateFromServer: (data) => set((state) => ({
      ...state,
      ...data,
    })),
  }))
);
