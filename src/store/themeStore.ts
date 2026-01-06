import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'dark', // Default to dark
      setTheme: (theme) => {
        set({ theme });
        // Apply theme class to document
        const html = document.documentElement;
        html.classList.remove('light', 'dark');
        html.classList.add(theme);
        html.style.colorScheme = theme;
        // Force reflow
        void html.offsetHeight;
      },
      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'dark' ? 'light' : 'dark';
          // Apply theme class to document
          const html = document.documentElement;
          html.classList.remove('light', 'dark');
          html.classList.add(newTheme);
          html.style.colorScheme = newTheme;
          // Force reflow
          void html.offsetHeight;
          return { theme: newTheme };
        });
      },
    }),
    {
      name: 'mafia-theme-storage',
      onRehydrateStorage: () => (state) => {
        // Apply theme on rehydration
        if (state?.theme) {
          const html = document.documentElement;
          html.classList.remove('light', 'dark');
          html.classList.add(state.theme);
          html.style.colorScheme = state.theme;
          // Force reflow
          void html.offsetHeight;
        }
      },
    }
  )
);

