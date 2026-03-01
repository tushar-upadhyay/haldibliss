"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User } from "@/types/user";

interface AuthStore {
  user: User | null;
  pendingPhone: string;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setPendingPhone: (phone: string) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
  isAdmin: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      pendingPhone: "",
      isLoading: false,

      setUser: (user) => set({ user }),
      setPendingPhone: (phone) => set({ pendingPhone: phone }),
      setLoading: (isLoading) => set({ isLoading }),

      logout: () => {
        set({ user: null });
        document.cookie =
          "haldi_session=; Max-Age=0; path=/; SameSite=Strict";
        document.cookie =
          "haldi_role=; Max-Age=0; path=/; SameSite=Strict";
      },

      isAdmin: () => get().user?.role === "admin",
    }),
    { name: "haldi-auth", partialize: (s) => ({ user: s.user }) }
  )
);
