import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface DevUser {
  id: number;
  name: string;
  role: 'admin' | 'mdt' | 'cad' | 'civil' | 'fire';
  department: number;
}

interface AuthState {
  user: DevUser | null;
  isDevMode: boolean;
  setDevUser: (user: DevUser) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        isDevMode: import.meta.env.VITE_DEV_MODE === 'true',

        setDevUser: (user) => {
          set({ user });
          // Save to localStorage for API interceptor
          localStorage.setItem('dev-user-id', user.id.toString());
          localStorage.setItem('dev-role', user.role);
        },

        clearUser: () => {
          set({ user: null });
          localStorage.removeItem('dev-user-id');
          localStorage.removeItem('dev-role');
        },
      }),
      { name: 'auth-storage' }
    )
  )
);
