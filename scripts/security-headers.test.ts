import { describe, expect, it } from "vitest";

import { cloudFrontResponseHeadersPolicy, HEADER_CSP, SECURITY_HEADERS } from "./security-headers";

describe("security headers", () => {
  it("sets frame-ancestors in the header, where a meta tag can't", () => {
    expect(SECURITY_HEADERS["Content-Security-Policy"]).toBe(HEADER_CSP);
    expect(HEADER_CSP).toContain("frame-ancestors 'none'");
  });

  it("gives CloudFront the same values the local server sends", () => {
    const config = cloudFrontResponseHeadersPolicy("test").ResponseHeadersPolicyConfig;
    const security = config.SecurityHeadersConfig;
    expect(security.ContentSecurityPolicy.ContentSecurityPolicy).toBe(HEADER_CSP);
    expect(
      `max-age=${String(security.StrictTransportSecurity.AccessControlMaxAgeSec)}; includeSubDomains`,
    ).toBe(SECURITY_HEADERS["Strict-Transport-Security"]);
    expect(security.ReferrerPolicy.ReferrerPolicy).toBe(SECURITY_HEADERS["Referrer-Policy"]);
    expect(security.FrameOptions.FrameOption).toBe(SECURITY_HEADERS["X-Frame-Options"]);
    for (const { Header, Value } of config.CustomHeadersConfig.Items) {
      expect(Value).toBe(SECURITY_HEADERS[Header]);
    }
    // CloudFront's CSP header value is capped at 1,783 characters.
    expect(HEADER_CSP.length).toBeLessThanOrEqual(1783);
  });
});
