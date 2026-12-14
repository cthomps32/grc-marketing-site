import { describe, expect, it } from "vitest";

import { RATE_LIMITS } from "../config/site";
import {
  createMemoryLimiter,
  recipientKeyFor,
  sourceKeyFor,
  trustedRateSource,
} from "./rateLimit.server";

describe("createMemoryLimiter", () => {
  it("caps one form at its global total per hour, from any sources, then reopens", async () => {
    let time = 0;
    const limiter = createMemoryLimiter(() => time);
    for (let index = 0; index < RATE_LIMITS.formTotal.submits; index += 1) {
      await expect(limiter.hitForm("demo")).resolves.toEqual({ allowed: true });
    }
    time = 30 * 60 * 1000;
    await expect(limiter.hitForm("demo")).resolves.toEqual({
      allowed: false,
      retryAfterSeconds: RATE_LIMITS.formTotal.windowSeconds - 30 * 60,
    });
    await expect(limiter.hitForm("partner")).resolves.toEqual({ allowed: true });
    time = RATE_LIMITS.formTotal.windowSeconds * 1000;
    await expect(limiter.hitForm("demo")).resolves.toEqual({ allowed: true });
  });

  it("caps honeypot saves per form per hour, apart from the valid total", async () => {
    const limiter = createMemoryLimiter(() => 0);
    for (let index = 0; index < RATE_LIMITS.spamTotal.submits; index += 1) {
      await expect(limiter.hitSpam("demo")).resolves.toEqual({ allowed: true });
    }
    await expect(limiter.hitSpam("demo")).resolves.toMatchObject({ allowed: false });
    await expect(limiter.hitForm("demo")).resolves.toEqual({ allowed: true });
  });

  it("allows five submits a day per typed address, apart from confirmations", async () => {
    const limiter = createMemoryLimiter(() => 0);
    for (let index = 0; index < RATE_LIMITS.perAddress.submits; index += 1) {
      await expect(limiter.hitAddress("address")).resolves.toEqual({ allowed: true });
    }
    await expect(limiter.hitAddress("address")).resolves.toMatchObject({ allowed: false });
    await expect(limiter.hitAddress("other")).resolves.toEqual({ allowed: true });
    await expect(limiter.hitConfirmation("address")).resolves.toEqual({ allowed: true });
  });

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

describe("trustedRateSource", () => {
  const request = (headers: Record<string, string>) =>
    new Request("https://site.example/api/forms/demo", { method: "POST", headers });
  const viewer = (value: string) =>
    trustedRateSource(request({ "CloudFront-Viewer-Address": value }));
  // CloudFront writes the viewer address as IP:port (W-0300).
  const ipOf = (ip: string) => viewer(`${ip}:46532`);

  it.each([
    ["203.0.113.7", "203.0.113.7"],
    // One IPv6 visitor usually holds a whole /64, so it counts as one source (W-0263).
    ["2001:db8:1:2:3:4:5:6", "2001:db8:1:2::/64"],
    ["2001:DB8:1:2:ffff::1", "2001:db8:1:2::/64"],
    ["2001:db8::1", "2001:db8:0:0::/64"],
    ["::1", "0:0:0:0::/64"],
    // IPv4 written as IPv6 counts as the IPv4 address, so it shares that address's count.
    ["::ffff:203.0.113.7", "203.0.113.7"],
    ["::ffff:cb00:7107", "203.0.113.7"],
  ])("reads %j from the host's own header as the source %j", (ip, source) => {
    expect(ipOf(ip)).toBe(source);
  });

  it("gives every address in one /64 the same source", () => {
    expect(ipOf("2001:db8:aa:bb::1")).toBe(ipOf("2001:db8:aa:bb:9999:8888:7777:6666"));
  });

  it("reads a bracketed IPv6 address and trims the header", () => {
    expect(viewer("[2001:db8:1:2::9]:443")).toBe("2001:db8:1:2::/64");
    expect(viewer(" 198.51.100.1:443 ")).toBe("198.51.100.1");
  });

  it.each([
    "203.0.113.7",
    "203.0.113.7:",
    "203.0.113.7:65536",
    "203.0.113.7:123456",
    "[2001:db8::1]",
    "[203.0.113.7:1",
  ])("refuses a viewer address with no valid port: %j", (value) => {
    expect(viewer(value)).toBeUndefined();
  });

  it("keeps an unbracketed IPv6 address with no port in its own /64", () => {
    // Its last group reads as the port, which never changes the /64 it counts by.
    expect(viewer("2001:db8:1:2::5:6")).toBe("2001:db8:1:2::/64");
  });

  it("never reads X-Forwarded-For, which a client can send", () => {
    expect(trustedRateSource(request({ "X-Forwarded-For": "198.51.100.1" }))).toBeUndefined();
  });

  it("never reads X-Real-IP, which CloudFront strips and so only a client could send", () => {
    expect(trustedRateSource(request({ "X-Real-IP": "198.51.100.1" }))).toBeUndefined();
  });

  it.each([
    "",
    "203.0.113.7, 198.51.100.1",
    "not an ip",
    "1".repeat(46),
    "256.1.1.1",
    "1.2.3",
    "1.2.3.4.5",
    "::::",
    "....",
    "ab",
    "1::2::3",
    "1:2:3:4:5:6:7:8:9",
    "1:2:3:4:5:6:7",
    "12345::1",
    "fe80::1%eth0",
    "::ffff:300.1.1.1",
  ])("gives no source for %j", (ip) => {
    expect(ipOf(ip)).toBeUndefined();
  });
});
