import { createContext, useCallback, useMemo, useState, type ReactNode } from "react";
import type { User } from "../utils/types";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue>({
  user: null, token: null, login: () => {}, logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("kalvi_token"));
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem("kalvi_user");
    return raw ? (JSON.parse(raw) as User) : null;
  });

  const login = useCallback((t: string, u: User) => {
    localStorage.setItem("kalvi_token", t);
    localStorage.setItem("kalvi_user", JSON.stringify(u));
    setToken(t); setUser(u);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("kalvi_token");
    localStorage.removeItem("kalvi_user");
    setToken(null); setUser(null);
  }, []);

  const value = useMemo(() => ({ user, token, login, logout }), [user, token, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
