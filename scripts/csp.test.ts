import { describe, expect, it } from "vitest";

import { policyFor, scriptHash, withPolicy } from "./csp";

const page = (body: string) =>
  `<!DOCTYPE html><html><head><meta charSet="utf-8"/><title>T</title></head><body>${body}</body></html>`;

describe("policyFor", () => {
  it("hashes each inline script once, and never allows unsafe-inline or unsafe-eval", () => {
    const policy = policyFor(page("<script>a()</script><script>a()</script><script>b()</script>"));
    expect(policy).toContain(
      `script-src 'self' https://challenges.cloudflare.com ${scriptHash("a()")} ${scriptHash("b()")};`,
    );
    expect(policy).not.toMatch(/unsafe-(inline|eval)/);
  });

  it("hashes inline module scripts, but not scripts loaded from a file", () => {
    const policy = policyFor(
      page('<script type="module" async="">m()</script><script src="/assets/x.js"></script>'),
    );
    expect(policy).toContain(scriptHash("m()"));
    expect(policy).not.toContain(scriptHash(""));
  });

  it("allows Turnstile's origin on every page, since links move between pages without a reload", () => {
    for (const body of [
      '<form method="post" action="/api/forms/demo"></form>',
      "<p>No form.</p>",
    ]) {
      const policy = policyFor(page(body));
      expect(policy).toContain("script-src 'self' https://challenges.cloudflare.com");
      expect(policy).toContain("frame-src https://challenges.cloudflare.com");
    }
  });

  it("keeps styles, fonts, connections, and form posts to our own site", () => {
    const policy = policyFor(page(""));
    for (const rule of [
      "default-src 'self'",
      "style-src 'self'",
      "font-src 'self'",
      "connect-src 'self'",
      "form-action 'self'",
      "base-uri 'self'",
      "object-src 'none'",
    ]) {
      expect(policy).toContain(rule);
    }
  });
});

describe("withPolicy", () => {
  it("puts the policy straight after the charset, before any script", () => {
    const html = withPolicy(page("<script>a()</script>"));
    expect(html).toMatch(/<meta charSet="utf-8"\/><meta http-equiv="Content-Security-Policy"/);
    expect(html.indexOf("Content-Security-Policy")).toBeLessThan(html.indexOf("<script>"));
  });

  it("refuses a page with no charset meta, or one that already has a policy", () => {
    expect(() => withPolicy("<html><head></head></html>")).toThrow(/charset/);
    expect(() => withPolicy(withPolicy(page("")))).toThrow(/already/);
  });
});
