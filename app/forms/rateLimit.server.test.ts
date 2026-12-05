import { describe, expect, it } from "vitest";

import { RATE_LIMITS } from "../config/site";
import { createMemoryLimiter, recipientKeyFor, sourceKeyFor } from "./rateLimit.server";

describe("createMemoryLimiter", () => {
  it("allows one confirmation per recipient per day, across every form", async () => {
    let time = 0;
    const limiter = createMemoryLimiter(() => time);
    await expect(limiter.hitConfirmation("recipient")).resolves.toEqual({ allowed: true });
    time = 60 * 60 * 1000;
    await expect(limiter.hitConfirmation("recipient")).resolves.toEqual({
      allowed: false,
      retryAfterSeconds: RATE_LIMITS.confirmations.windowSeconds - 60 * 60,
    });
    // Another recipient still gets one; the submit limits don't count confirmations.
    await expect(limiter.hitConfirmation("other")).resolves.toEqual({ allowed: true });
    await expect(limiter.hit("recipient", "demo")).resolves.toEqual({ allowed: true });
    time = RATE_LIMITS.confirmations.windowSeconds * 1000;
    await expect(limiter.hitConfirmation("recipient")).resolves.toEqual({ allowed: true });
  });

  it("allows five submits to one form in ten minutes, then asks the source to wait", async () => {
    let time = 0;
    const limiter = createMemoryLimiter(() => time);
    for (let index = 0; index < RATE_LIMITS.oneForm.submits; index += 1) {
      await expect(limiter.hit("source", "demo")).resolves.toEqual({ allowed: true });
    }
    time = 60_000;
    await expect(limiter.hit("source", "demo")).resolves.toEqual({
      allowed: false,
      retryAfterSeconds: 540,
    });
    // Another form and another source still count separately.
    await expect(limiter.hit("source", "partner")).resolves.toEqual({ allowed: true });
    await expect(limiter.hit("other", "demo")).resolves.toEqual({ allowed: true });
  });

  it("opens again once the window ends", async () => {
    let time = 0;
    const limiter = createMemoryLimiter(() => time);
    for (let index = 0; index <= RATE_LIMITS.oneForm.submits; index += 1) {
      await limiter.hit("source", "demo");
    }
    time = RATE_LIMITS.oneForm.windowSeconds * 1000;
    await expect(limiter.hit("source", "demo")).resolves.toEqual({ allowed: true });
  });

  it("caps all forms together at twenty a day", async () => {
    const limiter = createMemoryLimiter(() => 0);
    const forms = ["demo", "partner", "auditor-call", "system-request"] as const;
    for (let index = 0; index < RATE_LIMITS.allForms.submits; index += 1) {
      await limiter.hit("source", forms[index % forms.length] ?? "demo");
    }
    await expect(limiter.hit("source", "security-documents")).resolves.toMatchObject({
      allowed: false,
    });
  });
});

describe("sourceKeyFor", () => {
  it("gives a stable keyed hash, never the address itself", async () => {
    const key = await sourceKeyFor("203.0.113.7", "test-secret");
    expect(key).toMatch(/^[0-9a-f]{64}$/);
    expect(key).not.toContain("203.0.113.7");
    await expect(sourceKeyFor("203.0.113.7", "test-secret")).resolves.toBe(key);
    await expect(sourceKeyFor("203.0.113.7", "other-secret")).resolves.not.toBe(key);
  });
});

describe("recipientKeyFor", () => {
  it("ignores letter case and never matches an IP's key for the same text", async () => {
    const key = await recipientKeyFor("Sam@Example.com", "test-secret");
    expect(key).toMatch(/^[0-9a-f]{64}$/);
    await expect(recipientKeyFor("sam@example.com", "test-secret")).resolves.toBe(key);
    await expect(sourceKeyFor("sam@example.com", "test-secret")).resolves.not.toBe(key);
  });
});
