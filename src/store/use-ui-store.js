import { create } from 'zustand';

export const useUIStore = create((set) => ({
  theme: 'light',
  sidebarOpen: false,
  toasts: [],

  toggleTheme: () => set((state) => {
    const nextTheme = state.theme === 'light' ? 'dark' : 'light';
    if (typeof window !== 'undefined') {
      if (nextTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('vaultpay_theme', nextTheme);
    }
    return { theme: nextTheme };
  }),

  setTheme: (theme) => set(() => {
    if (typeof window !== 'undefined') {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('vaultpay_theme', theme);
    }
    return { theme };
  }),

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  addToast: ({ title, description, type = 'info' }) => set((state) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast = { id, title, description, type };
    return { toasts: [...state.toasts, newToast] };
  }),

  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter((t) => t.id !== id),
  })),
}));
