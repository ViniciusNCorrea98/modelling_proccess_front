
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/iam/auth-provider";

export function Topbar() {
  const { identity, logout } = useAuth();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setError("");

    try {
      await logout();
      router.replace("/entrar");
    } catch {
      setError("Não foi possível encerrar a sessão. Tente novamente.");
      setLoggingOut(false);
    }
  }

  return (
    <header className="topbar">
      <div className="topbar-context">
        <span className="topbar-context-label">ESPAÇO DE TRABALHO</span>
        <span className="topbar-context-title">Minha organização</span>
      </div>

      <div className="topbar-actions">
        <div className="topbar-user">
          <span className="topbar-avatar" aria-hidden="true">
            {identity?.user.email?.charAt(0).toUpperCase() ?? "U"}
          </span>

          <div className="topbar-user-info">
            <strong>Usuário</strong>
            <span>{identity?.user.email}</span>
          </div>
        </div>

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          {loggingOut ? "Saindo..." : "Sair"}
        </button>
      </div>

      {error && (
        <div className="topbar-error" role="alert">
          {error}
        </div>
      )}
    </header>
  );
}
