"use client";

import { AuthProvider } from "@/features/iam/auth-provider";

export function Providers({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AuthProvider>{children}</AuthProvider>;
}
