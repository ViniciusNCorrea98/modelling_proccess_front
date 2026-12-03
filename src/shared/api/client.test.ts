import { beforeEach, describe, expect, it, vi } from "vitest";
import { apiRequest } from "./client";

describe("apiRequest", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    document.cookie = "XSRF-TOKEN=test-token; Path=/";
  });

  it("envia CSRF e credenciais em mutação", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    await apiRequest<{ ok: boolean }>("/api/example", { method: "POST", body: { value: 1 } });
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/example",
      expect.objectContaining({ credentials: "same-origin", method: "POST" }),
    );
    expect(new Headers(fetchMock.mock.calls[0][1]?.headers).get("X-CSRF-TOKEN")).toBe("test-token");
  });

  it("expõe Problem Details de falha", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          status: 401,
          code: "AUTH_REQUIRED",
          title: "Autenticação necessária",
          type: "urn:test",
        }),
        { status: 401, headers: { "content-type": "application/problem+json" } },
      ),
    );
    await expect(apiRequest("/api/session")).rejects.toMatchObject({
      status: 401,
      problem: { code: "AUTH_REQUIRED" },
    });
  });
});
