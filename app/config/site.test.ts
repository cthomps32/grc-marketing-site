import { describe, expect, it } from "vitest";

import {
  assertBookingReady,
  assertBusinessInfoReady,
  assertBotCheckReady,
  assertFormsReady,
  assertSiteUrlReady,
  BUSINESS_INFO,
  EMAIL_DOMAIN,
  mailtoFor,
  PLACEHOLDER_SITE_URL,
} from "./site";

describe("assertBusinessInfoReady", () => {
  it("lets a preview build show the placeholders", () => {
    expect(() => {
      assertBusinessInfoReady(BUSINESS_INFO, false);
    }).not.toThrow();
  });

  it("fails a production build and names each placeholder left", () => {
    expect(() => {
      assertBusinessInfoReady({ legalEntity: "Countersign LLC", mailingAddress: "[TBD]" }, true);
    }).toThrow(/placeholders: mailingAddress\./);
  });

  it("passes a production build once every value is real", () => {
    expect(() => {
      assertBusinessInfoReady({ legalEntity: "Countersign LLC", mailingAddress: "PO Box 1" }, true);
    }).not.toThrow();
  });
});

describe("assertSiteUrlReady", () => {
  it("lets a preview build use the placeholder", () => {
    expect(() => {
      assertSiteUrlReady(PLACEHOLDER_SITE_URL, false);
    }).not.toThrow();
  });

  it("fails a production build while SITE_URL is the placeholder", () => {
    expect(() => {
      assertSiteUrlReady(PLACEHOLDER_SITE_URL, true);
    }).toThrow(/still the placeholder/);
  });

  it("fails a production build on a trailing slash or plain http", () => {
    expect(() => {
      assertSiteUrlReady("https://countersign.test/", true);
    }).toThrow(/no trailing slash/);
    expect(() => {
      assertSiteUrlReady("http://countersign.test", true);
    }).toThrow(/https/);
  });

  it("passes a production build with a real https origin", () => {
    expect(() => {
      assertSiteUrlReady("https://countersign.test", true);
    }).not.toThrow();
  });
});

describe("assertFormsReady", () => {
  it("lets a preview build use the mock", () => {
    expect(() => {
      assertFormsReady("mock", false);
    }).not.toThrow();
  });

  it("fails a production build that would use the mock, and passes the http adapter", () => {
    expect(() => {
      assertFormsReady("mock", true);
    }).toThrow(/still the mock/);
    expect(() => {
      assertFormsReady("http", true);
    }).not.toThrow();
  });
});

describe("assertBotCheckReady", () => {
  it("fails only a production build with live forms and no site key", () => {
    expect(() => {
      assertBotCheckReady("", "http", true);
    }).toThrow(/TURNSTILE_SITE_KEY/);
    for (const [key, adapter, production] of [
      ["", "http", false],
      ["", "mock", true],
      ["synthetic-site-key", "http", true],
    ] as const) {
      expect(() => {
        assertBotCheckReady(key, adapter, production);
      }).not.toThrow();
    }
  });
});

describe("mailtoFor", () => {
  it("builds a role mailbox's link on the site's domain", () => {
    expect(mailtoFor("security")).toBe(`mailto:security@${EMAIL_DOMAIN}`);
    expect(EMAIL_DOMAIN).not.toMatch(/^www\./);
  });
});

describe("assertBookingReady", () => {
  it("lets a preview build keep the placeholder link", () => {
    expect(() => {
      assertBookingReady("#", false);
    }).not.toThrow();
  });

  it("fails a production build until the link is an https page", () => {
    expect(() => {
      assertBookingReady("#", true);
    }).toThrow(/no calendar page yet/);
    expect(() => {
      assertBookingReady("https://calendar.example.com/countersign", true);
    }).not.toThrow();
  });
});
