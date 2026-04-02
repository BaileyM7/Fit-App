import { create } from 'zustand';
import type { User } from '@gerk/shared';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, displayName: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (_email, _password) => {
    // TODO: Call authService.login(), store tokens, set user
    set({ isLoading: true });
    throw new Error('Not implemented');
  },

  signup: async (_email, _password, _displayName) => {
    // TODO: Call authService.signup(), store tokens, set user
    set({ isLoading: true });
    throw new Error('Not implemented');
  },

  logout: async () => {
    // TODO: Call authService.logout(), clear tokens, clear user
    set({ user: null, isAuthenticated: false });
  },

  setUser: (user) => {
    set({ user, isAuthenticated: !!user });
  },
}));
