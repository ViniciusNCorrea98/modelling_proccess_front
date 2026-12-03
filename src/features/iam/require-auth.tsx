"use client";

import { useAuth } from "./auth-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function RequireAuth({ children }: Readonly<{ children: React.ReactNode }>) {
  const { state } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (state === "anonymous") router.replace("/entrar");
  }, [router, state]);

  if (state === "loading") return <main>Carregando sessão…</main>;
  if (state === "unavailable")
    return <main>Não foi possível verificar a sessão. Tente novamente.</main>;
  if (state !== "authenticated") return null;
  return <>{children}</>;
}
