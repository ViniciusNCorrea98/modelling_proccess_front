"use client";

import { ApiError } from "@/shared/api/types";
import { useAuth } from "@/features/iam/auth-provider";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const { login, state } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSubmitting(true);
    setError(undefined);
    try {
      await login(String(data.get("email")), String(data.get("password")));
      router.replace("/processos");
    } catch (reason) {
      setError(
        reason instanceof ApiError && reason.problem?.code === "AUTH_INVALID_CREDENTIALS"
          ? "E-mail ou senha inválidos."
          : "Não foi possível entrar. Tente novamente.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (state === "authenticated") router.replace("/processos");
  return (
    <main className="card">
      <h1>Entrar</h1>
      <form className="stack" onSubmit={submit}>
        <label>
          E-mail
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Senha
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button disabled={submitting} type="submit">
          {submitting ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </main>
  );
}
