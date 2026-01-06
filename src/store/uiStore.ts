import { create } from 'zustand';

interface UIStore {
  sidebarOpen: boolean;
  showKeyboardShortcuts: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setShowKeyboardShortcuts: (show: boolean) => void;
  toggleKeyboardShortcuts: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: false,
  showKeyboardShortcuts: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setShowKeyboardShortcuts: (show) => set({ showKeyboardShortcuts: show }),
  toggleKeyboardShortcuts: () =>
    set((state) => ({ showKeyboardShortcuts: !state.showKeyboardShortcuts })),
}));

