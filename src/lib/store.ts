/**
 * StudyBridge — Zustand Auth & App Store
 * Global state management for authentication and app-wide state.
 */

import { create } from "zustand";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// ─── Types ───
interface UserProfile {
  id: string;
  user_id: string;
  current_degree?: string;
  current_year?: string;
  gpa?: number;
  gre_score?: number;
  ielts_score?: number;
  target_countries: string[];
  target_programs: string[];
  budget_min?: number;
  budget_max?: number;
  completion_percentage: number;
}

interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  auth_provider: string;
  profile?: UserProfile;
}

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setAuth: (token: string, refreshToken: string, user: Partial<User>) => void;
  fetchProfile: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: typeof window !== "undefined" ? localStorage.getItem("sb_token") : null,
  refreshToken: typeof window !== "undefined" ? localStorage.getItem("sb_refresh") : null,
  isAuthenticated: typeof window !== "undefined" ? !!localStorage.getItem("sb_token") : false,
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error((await res.json()).detail || "Login failed");
      const data = await res.json();
      localStorage.setItem("sb_token", data.access_token);
      localStorage.setItem("sb_refresh", data.refresh_token);
      set({
        token: data.access_token,
        refreshToken: data.refresh_token,
        user: { id: data.user_id, email: data.email, name: data.name, auth_provider: "email" },
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (e: any) {
      set({ isLoading: false });
      throw e;
    }
  },

  register: async (name, email, password) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!res.ok) throw new Error((await res.json()).detail || "Registration failed");
      const data = await res.json();
      localStorage.setItem("sb_token", data.access_token);
      localStorage.setItem("sb_refresh", data.refresh_token);
      set({
        token: data.access_token,
        refreshToken: data.refresh_token,
        user: { id: data.user_id, email: data.email, name: data.name, auth_provider: "email" },
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (e: any) {
      set({ isLoading: false });
      throw e;
    }
  },

  logout: () => {
    localStorage.removeItem("sb_token");
    localStorage.removeItem("sb_refresh");
    set({ user: null, token: null, refreshToken: null, isAuthenticated: false });
  },

  setAuth: (token, refreshToken, user) => {
    localStorage.setItem("sb_token", token);
    localStorage.setItem("sb_refresh", refreshToken);
    set({
      token,
      refreshToken,
      user: user as User,
      isAuthenticated: true,
    });
  },

  fetchProfile: async () => {
    const { token } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const user = await res.json();
        set({ user });
      }
    } catch { /* silently fail */ }
  },
}));


// ─── API Helper ───
export async function apiFetch(path: string, options: RequestInit = {}) {
  const token = typeof window !== "undefined" ? localStorage.getItem("sb_token") : null;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(err.detail || "Request failed");
  }
  return res.json();
}
