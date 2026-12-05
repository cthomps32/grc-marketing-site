import { describe, expect, it } from "vitest";

import {
  AUDITOR_CALL_RULES,
  clean,
  DEMO_REQUEST_RULES,
  optionalBox,
  STARTER_PACK_RULES,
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

  // Line breaks and control characters could add email headers or forge CRM and export lines
  // (assessment Finding 4). Trimming removes them only at the ends, so they're checked inside.
  it.each([
    ["NUL", 0x00],
    ["tab", 0x09],
    ["line feed", 0x0a],
    ["carriage return", 0x0d],
    ["escape", 0x1b],
    ["unit separator", 0x1f],
    ["delete", 0x7f],
    ["C1 control", 0x80],
    ["next line", 0x85],
    ["last C1 control", 0x9f],
    ["line separator", 0x2028],
    ["paragraph separator", 0x2029],
  ])("rejects a %s inside the text", (_label, codePoint) => {
    expect(isPlainText(`Ada${String.fromCharCode(codePoint)}Example`, 50)).toBe(false);
  });

  it("rejects a header injection attempt", () => {
    expect(isPlainText("Ada\r\nBcc: someone@example.com", 100)).toBe(false);
  });

  it("keeps accepting the characters next to the control ranges", () => {
    expect(isPlainText("Ada Example", 50)).toBe(true);
    expect(isPlainText("O'Brien-Smith ~ Co", 50)).toBe(true);
    expect(isPlainText(`Caf${String.fromCharCode(0xa0)}${String.fromCharCode(0xe9)}`, 50)).toBe(
      true,
    );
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

describe("invalidFields for Book a Demo", () => {
  const good = {
    name: "Ada Example",
    email: "ada@example.com",
    company: "Example Co",
    system: "netsuite",
  };

  it("passes a Ready system's code and ignores the honeypot", () => {
    expect(invalidFields(DEMO_REQUEST_RULES, { ...good, website: "bot text" })).toEqual([]);
  });

  it("fails the placeholder, a system's name, and any code not on the Ready list", () => {
    for (const system of ["", "Oracle NetSuite", "workday-hcm"]) {
      expect(invalidFields(DEMO_REQUEST_RULES, { ...good, system })).toEqual(["system"]);
    }
  });

  it("names every missing field in form order", () => {
    expect(invalidFields(DEMO_REQUEST_RULES, {})).toEqual(["name", "email", "company", "system"]);
  });
});

describe("invalidFields for Talk to an Auditor", () => {
  const good = {
    name: "Ada Example",
    email: "ada@example.com",
    company: "Example Advisory",
    system: "Workday",
  };

  it("passes a typed system and ignores the honeypot", () => {
    expect(invalidFields(AUDITOR_CALL_RULES, { ...good, website: "bot text" })).toEqual([]);
  });

  it("names every missing field in form order", () => {
    expect(invalidFields(AUDITOR_CALL_RULES, {})).toEqual(["name", "email", "company", "system"]);
  });

  it("holds each field to its limit", () => {
    expect(invalidFields(AUDITOR_CALL_RULES, { ...good, name: "a".repeat(101) })).toEqual(["name"]);
    expect(invalidFields(AUDITOR_CALL_RULES, { ...good, company: "a".repeat(121) })).toEqual([
      "company",
    ]);
    expect(invalidFields(AUDITOR_CALL_RULES, { ...good, system: "a".repeat(201) })).toEqual([
      "system",
    ]);
  });
});

describe("optionalBox", () => {
  it("passes an unticked or ticked box and nothing else", () => {
    expect(optionalBox().safeParse(undefined).success).toBe(true);
    expect(optionalBox().safeParse("yes").success).toBe(true);
    expect(optionalBox().safeParse("on").success).toBe(false);
  });
});

describe("invalidFields for Starter Pack", () => {
  const good = {
    name: "Ada Example",
    email: "ada@example.com",
    company: "Example Co",
    system: "acumatica",
  };

  it("passes with every box unticked, or some ticked", () => {
    expect(invalidFields(STARTER_PACK_RULES, good)).toEqual([]);
    expect(
      invalidFields(STARTER_PACK_RULES, { ...good, checklist: "yes", updates: "yes" }),
    ).toEqual([]);
  });

  it("fails a box with any other value, and a system off the Ready list", () => {
    expect(invalidFields(STARTER_PACK_RULES, { ...good, updates: "true", system: "x" })).toEqual([
      "system",
      "updates",
    ]);
  });
});
