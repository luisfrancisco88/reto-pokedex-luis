import { applyTheme, readTheme, writeTheme, type Theme } from "@poke/shared";
import { create } from "zustand";

type ThemeState = {
  theme: Theme;
  toggleTheme: () => void;
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: readTheme(),
  toggleTheme: () => {
    const theme = get().theme === "dark" ? "light" : "dark";
    writeTheme(theme);
    applyTheme(theme);
    set({ theme });
  },
}));
