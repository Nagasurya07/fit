import { create } from "zustand";

interface User {
  name: string;
  email: string;
  avatar?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => void;
  register: (name: string, email: string, password: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  login: (email: string, _password: string) => {
    set({
      isAuthenticated: true,
      user: {
        name: email.split("@")[0],
        email,
        avatar: undefined,
      },
    });
  },
  register: (name: string, email: string, _password: string) => {
    set({
      isAuthenticated: true,
      user: { name, email, avatar: undefined },
    });
  },
  logout: () => {
    set({ isAuthenticated: false, user: null });
  },
}));
