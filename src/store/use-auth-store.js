import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: {
    id: "usr_admin_01",
    email: "admin@nexus.com",
    name: "Enterprise Admin",
    role: "admin",
    company_name: "Nexus Corporate Services",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  isAuthenticated: true,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  switchRole: (role) => set((state) => {
    const updatedUser = role === 'admin' 
      ? {
          id: "usr_admin_01",
          email: "admin@nexus.com",
          name: "Enterprise Admin",
          role: "admin",
          company_name: "Nexus Corporate Services",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        }
      : {
          id: "usr_client_acme",
          email: "sarah.j@acme-corp.com",
          name: "Sarah Jenkins",
          role: "client",
          company_name: "Acme Enterprise Solutions",
          avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
        };
    
    if (typeof window !== 'undefined') {
      document.cookie = `vaultpay_session=${JSON.stringify(updatedUser)}; path=/`;
    }
    
    return { user: updatedUser, isAuthenticated: true };
  }),

  logout: () => {
    if (typeof window !== 'undefined') {
      document.cookie = "vaultpay_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }
    set({ user: null, isAuthenticated: false });
  }
}));
