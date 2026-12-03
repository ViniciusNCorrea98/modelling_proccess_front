"use client";

import { ApiError, type AuthenticatedIdentity } from "@/shared/api/types";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { sessionApi } from "./api";

type AuthState = "loading" | "anonymous" | "authenticated" | "unavailable";
type AuthContextValue = {
  state: AuthState;
  identity?: AuthenticatedIdentity;
  login(email: string, password: string): Promise<AuthenticatedIdentity>;
  logout(): Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [state, setState] = useState<AuthState>("loading");
  const [identity, setIdentity] = useState<AuthenticatedIdentity>();

  useEffect(() => {
    sessionApi.current().then(
      (current) => {
        setIdentity(current);
        setState("authenticated");
      },
      (error: unknown) =>
        setState(error instanceof ApiError && error.status === 401 ? "anonymous" : "unavailable"),
    );
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      state,
      identity,
      async login(email, password) {
        const current = await sessionApi.login(email, password);
        setIdentity(current);
        setState("authenticated");
        return current;
      },
      async logout() {
        await sessionApi.logout();
        setIdentity(undefined);
        setState("anonymous");
      },
    }),
    [identity, state],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth deve ser usado dentro de AuthProvider.");
  return context;
}
