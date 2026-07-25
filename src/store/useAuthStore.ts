import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateProfile: (updated: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // Default demo logged-in user for effortless testing
      user: {
        id: 'usr-demo-1',
        name: 'Manvendra Singh',
        email: 'manvendra@example.com',
        phone: '+91 98765 43210',
        role: 'USER',
        createdAt: '2026-01-10T10:00:00Z'
      },
      isAuthenticated: true,
      isAdmin: false,

      login: (user) => {
        set({
          user,
          isAuthenticated: true,
          isAdmin: user.role === 'ADMIN'
        });
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isAdmin: false
        });
      },

      updateProfile: (updated) => {
        const current = get().user;
        if (current) {
          set({
            user: { ...current, ...updated }
          });
        }
      }
    }),
    {
      name: 'dropship-auth-storage'
    }
  )
);
