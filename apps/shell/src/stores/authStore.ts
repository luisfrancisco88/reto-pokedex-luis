import { create } from "zustand";
import { clearSession, readSession, writeSession } from "@poke/shared";

type AuthState = {
  user: string | null;
  login: (username: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: readSession(),
  login: (username) => {
    writeSession(username);
    set({ user: username });
  },
  logout: () => {
    clearSession();
    set({ user: null });
  },
}));
