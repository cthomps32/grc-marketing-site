import { describe, expect, it } from "vitest";

import {
  clean,
  invalidFields,
  isEmail,
  isPlainText,
  PARTNER_REQUEST_RULES,
  SECURITY_DOCUMENTS_RULES,
  SYSTEM_REQUEST_RULES,
} from "./validate";

describe("isEmail", () => {
  it.each(["name@company.com", "first.last+tag@sub.example.co.uk", "a@b.io", " name@company.com "])(
    "accepts %s",
    (email) => {
      expect(isEmail(email)).toBe(true);
    },
  );

  it.each([
    "",
    "name",
    "name@",
    "@company.com",
    "name@company",
    "name@-company.com",
    "name@company-.com",
    "na me@company.com",
    "name@company.com\nx",
    `${"a".repeat(65)}@company.com`,
    `a@${"b".repeat(250)}.com`,
  ])("rejects %j", (email) => {
    expect(isEmail(email)).toBe(false);
  });

  it("answers quickly on a long near miss, so it can't be used to hang the page", () => {
    const started = performance.now();
    isEmail(`a@${"b-".repeat(5000)}`);
    expect(performance.now() - started).toBeLessThan(100);
  });
});

describe("isPlainText", () => {
  it("trims, then counts characters, not UTF-16 units", () => {
    expect(isPlainText("  Example Co  ", 10)).toBe(true);
    expect(isPlainText(String.fromCodePoint(0x1f600).repeat(5), 5)).toBe(true);
    expect(isPlainText("abcdef", 5)).toBe(false);
  });

  it("rejects empty text and hidden or direction-changing characters", () => {
    expect(isPlainText("   ", 10)).toBe(false);
    expect(isPlainText("Ex" + String.fromCharCode(0x200b) + "ample", 20)).toBe(false);
    expect(isPlainText("Ex" + String.fromCharCode(0x202e) + "ample", 20)).toBe(false);
  });

  it("normalizes to NFC before counting", () => {
    // "e" plus a combining acute accent becomes the one character "é".
    const decomposed = "e" + String.fromCharCode(0x0301);
    expect(clean(decomposed)).toBe(String.fromCharCode(0x00e9));
    expect(isPlainText(decomposed, 1)).toBe(true);
  });
});

describe("invalidFields for Request a System", () => {
  const good = {
    name: "Ada Example",
    email: "ada@example.com",
    company: "Example Co",
    system: "Example ERP, Enterprise edition",
  };

  it("passes a good request", () => {
    expect(invalidFields(SYSTEM_REQUEST_RULES, good)).toEqual([]);
  });

  it("names every failing field in form order, failing a missing one", () => {
    expect(invalidFields(SYSTEM_REQUEST_RULES, { email: "nope", company: "Example Co" })).toEqual([
      "name",
      "email",
      "system",
    ]);
  });

  it("ignores fields outside the schema, like the honeypot", () => {
    expect(invalidFields(SYSTEM_REQUEST_RULES, { ...good, website: "bot text" })).toEqual([]);
  });

  it("holds each field to its limit", () => {
    expect(invalidFields(SYSTEM_REQUEST_RULES, { ...good, name: "a".repeat(101) })).toEqual([
      "name",
    ]);
    expect(invalidFields(SYSTEM_REQUEST_RULES, { ...good, company: "a".repeat(121) })).toEqual([
      "company",
    ]);
    expect(invalidFields(SYSTEM_REQUEST_RULES, { ...good, system: "a".repeat(201) })).toEqual([
      "system",
    ]);
  });
});

describe("invalidFields for Partners", () => {
  const good = {
    name: "Ada Example",
    email: "ada@example.com",
    firm: "Example Advisory",
    systems: "NetSuite, Workday",
  };

  it("passes a good request", () => {
    expect(invalidFields(PARTNER_REQUEST_RULES, good)).toEqual([]);
  });

  it("names every failing field in form order", () => {
    expect(
      invalidFields(PARTNER_REQUEST_RULES, { ...good, firm: "", systems: "x".repeat(201) }),
    ).toEqual(["firm", "systems"]);
  });
});

describe("invalidFields for Security Documents", () => {
  const good = {
    name: "Ada Example",
    email: "ada@example.com",
    company: "Example Co",
    documents: "All of them",
  };

  it("passes a good request and names a missing documents field", () => {
    expect(invalidFields(SECURITY_DOCUMENTS_RULES, good)).toEqual([]);
    expect(invalidFields(SECURITY_DOCUMENTS_RULES, { ...good, documents: " " })).toEqual([
      "documents",
    ]);
  });
});
