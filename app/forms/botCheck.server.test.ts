import { describe, expect, it } from "vitest";

import { cloudflareBotCheck, SITEVERIFY_URL } from "./botCheck.server";

/** Synthetic values only (SEC-007): no real key appears in tests. */
const SECRET = "synthetic-secret";

/** A stand-in fetch that records each call and answers with the given JSON and status. */
function fakeFetch(body: unknown, status = 200) {
  const calls: { url: unknown; init: RequestInit | undefined }[] = [];
  const fetcher: typeof fetch = (url, init) => {
    calls.push({ url, init });
    return Promise.resolve(new Response(JSON.stringify(body), { status }));
  };
  return { calls, fetcher };
}

describe("cloudflareBotCheck", () => {
  it("posts the secret and token as a form to siteverify, with a timeout", async () => {
    const { calls, fetcher } = fakeFetch({ success: true, hostname: "site.example" });
    const check = cloudflareBotCheck({ secret: SECRET, hostnames: ["site.example"], fetcher });
    await expect(check("token-ok")).resolves.toBe("pass");
    expect(calls).toHaveLength(1);
    expect(calls[0]?.url).toBe(SITEVERIFY_URL);
    expect(calls[0]?.init?.method).toBe("POST");
    const body = calls[0]?.init?.body;
    expect(typeof body).toBe("string");
    const sent = new URLSearchParams(typeof body === "string" ? body : "");
    expect(Object.fromEntries(sent)).toEqual({ secret: SECRET, response: "token-ok" });
    expect(calls[0]?.init?.signal).toBeInstanceOf(AbortSignal);
  });

  it("fails a token Cloudflare refuses, or one solved on another site", async () => {
    const refused = fakeFetch({ success: false, "error-codes": ["timeout-or-duplicate"] });
    const elsewhere = fakeFetch({ success: true, hostname: "evil.example" });
    const options = { secret: SECRET, hostnames: ["site.example"] };
    await expect(cloudflareBotCheck({ ...options, ...refused })("t")).resolves.toBe("fail");
    await expect(cloudflareBotCheck({ ...options, ...elsewhere })("t")).resolves.toBe("fail");
  });

  it.each([
    ["our key is wrong", { success: false, "error-codes": ["invalid-input-secret"] }, 200],
    [
      "Cloudflare has an internal error",
      { success: false, "error-codes": ["internal-error"] },
      200,
    ],
    ["the answer isn't JSON we know", ["success"], 200],
    ["Cloudflare answers 500", { success: true }, 500],
  ])("answers error, not fail, when %s", async (_label, body, status) => {
    const { fetcher } = fakeFetch(body, status);
    const check = cloudflareBotCheck({ secret: SECRET, hostnames: ["site.example"], fetcher });
    await expect(check("t")).resolves.toBe("error");
  });

  it("answers error when the network fails or times out, and never throws", async () => {
    const fetcher = (() => Promise.reject(new Error("timeout"))) as typeof fetch;
    const check = cloudflareBotCheck({ secret: SECRET, hostnames: ["site.example"], fetcher });
    await expect(check("t")).resolves.toBe("error");
  });
});
