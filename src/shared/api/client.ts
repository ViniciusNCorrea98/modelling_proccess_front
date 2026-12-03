import { ApiError, type ApiProblem } from "./types";

const UNSAFE_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const prefix = `${name}=`;
  return document.cookie
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(prefix))
    ?.slice(prefix.length);
}

async function parseProblem(response: Response): Promise<ApiProblem | undefined> {
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/problem+json")) return undefined;
  return (await response.json()) as ApiProblem;
}

export async function ensureCsrfToken(): Promise<string> {
  let token = readCookie("XSRF-TOKEN");
  if (token) return token;

  const response = await fetch("/api/csrf", { credentials: "same-origin" });
  if (!response.ok) throw new ApiError(response.status, await parseProblem(response));

  token = readCookie("XSRF-TOKEN");
  if (!token) throw new Error("O backend não forneceu o token CSRF esperado.");
  return token;
}

type RequestOptions = Omit<RequestInit, "body" | "method" | "headers"> & {
  method?: string;
  body?: unknown;
  headers?: HeadersInit;
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const method = options.method?.toUpperCase() ?? "GET";
  const headers = new Headers(options.headers);
  headers.set("accept", "application/json, application/problem+json");

  let body: BodyInit | undefined;
  if (options.body !== undefined) {
    headers.set("content-type", "application/json");
    body = JSON.stringify(options.body);
  }
  if (UNSAFE_METHODS.has(method)) headers.set("X-CSRF-TOKEN", await ensureCsrfToken());

  let response: Response;
  try {
    response = await fetch(path, { ...options, method, headers, body, credentials: "same-origin" });
  } catch {
    throw new Error("Não foi possível conectar ao servidor.");
  }

  if (!response.ok) throw new ApiError(response.status, await parseProblem(response));
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}
