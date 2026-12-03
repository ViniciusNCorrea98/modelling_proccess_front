import { apiRequest } from "@/shared/api/client";
import type { AuthenticatedIdentity } from "@/shared/api/types";

export const sessionApi = {
  current: () => apiRequest<AuthenticatedIdentity>("/api/session"),
  login: (email: string, password: string) =>
    apiRequest<AuthenticatedIdentity>("/api/auth/login", {
      method: "POST",
      body: { email, password },
    }),
  logout: () => apiRequest<void>("/api/auth/logout", { method: "POST" }),
};
