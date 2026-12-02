import { describe, expect, it } from "vitest";

import {
  assertBusinessInfoReady,
  assertSiteUrlReady,
  BUSINESS_INFO,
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
