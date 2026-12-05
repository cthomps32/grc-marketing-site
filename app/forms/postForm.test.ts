import { describe, expect, it } from "vitest";

import { postForm, SEND_TIMEOUT_MS } from "./postForm";

/** A fake fetch that answers once with the given status, body, and headers, and records the call. */
function answering(status: number, body: unknown, headers: Record<string, string> = {}) {
  const calls: { url: string; init: RequestInit | undefined }[] = [];
  const fetcher: typeof fetch = (url, init) => {
    calls.push({ url: url instanceof Request ? url.url : url.toString(), init });
    const text = typeof body === "string" ? body : JSON.stringify(body);
    return Promise.resolve(new Response(text, { status, headers }));
  };
  return { fetcher, calls };
}

const values = { name: "Sam Example", email: "sam@example.com" };

describe("postForm", () => {
  it("posts JSON to the form's server function with a timeout", async () => {
    const { fetcher, calls } = answering(200, { redirectTo: "/thank-you/demo" });
    await postForm("demo", values, fetcher);
    expect(calls[0]?.url).toBe("/api/forms/demo");
    expect(calls[0]?.init?.method).toBe("POST");
    expect(calls[0]?.init?.body).toBe(JSON.stringify(values));
    expect(calls[0]?.init?.signal).toBeInstanceOf(AbortSignal);
    expect(SEND_TIMEOUT_MS).toBe(10_000);
  });

  it("lands on our own thank you page, including a per-system one", async () => {
    await expect(
      postForm("demo", values, answering(200, { redirectTo: "/thank-you/demo" }).fetcher),
    ).resolves.toEqual({ kind: "ok", redirectTo: "/thank-you/demo" });
    const pack = answering(200, { redirectTo: "/thank-you/starter-pack/netsuite" }).fetcher;
    await expect(postForm("starter-pack", values, pack)).resolves.toMatchObject({ kind: "ok" });
  });

  it("refuses to land anywhere else, even on a 200", async () => {
    for (const redirectTo of ["https://evil.example", "/thank-you/starter-pack/nope", "//x"]) {
      const { fetcher } = answering(200, { redirectTo });
      await expect(postForm("demo", values, fetcher)).resolves.toEqual({ kind: "serverError" });
    }
  });

  it("maps a 422 to the fields named", async () => {
    const { fetcher } = answering(422, { fieldErrors: { email: "Enter an email address." } });
    await expect(postForm("demo", values, fetcher)).resolves.toEqual({
      kind: "invalid",
      fieldErrors: ["email"],
    });
  });

  it("maps a 429 to its Retry-After, or five minutes without one", async () => {
    const timed = answering(429, {}, { "Retry-After": "120" }).fetcher;
    await expect(postForm("demo", values, timed)).resolves.toEqual({
      kind: "rateLimited",
      retryAfterSeconds: 120,
    });
    const bare = answering(429, {}).fetcher;
    await expect(postForm("demo", values, bare)).resolves.toMatchObject({ retryAfterSeconds: 300 });
  });

  it("maps the bot check's 403 apart from any other 403", async () => {
    const failed = answering(403, { botCheck: "failed" }).fetcher;
    await expect(postForm("demo", values, failed)).resolves.toEqual({ kind: "botCheck" });
    const other = answering(403, {}).fetcher;
    await expect(postForm("demo", values, other)).resolves.toEqual({ kind: "serverError" });
  });

  it("treats a 5xx, a broken body, or no network as a server error", async () => {
    await expect(postForm("demo", values, answering(503, {}).fetcher)).resolves.toEqual({
      kind: "serverError",
    });
    await expect(postForm("demo", values, answering(200, "not json").fetcher)).resolves.toEqual({
      kind: "serverError",
    });
    const offline = (() => Promise.reject(new TypeError("Failed to fetch"))) as typeof fetch;
    await expect(postForm("demo", values, offline)).resolves.toEqual({ kind: "serverError" });
  });
});
