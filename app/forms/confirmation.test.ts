import { describe, expect, it } from "vitest";

import { confirmationFor, firstNameOf } from "./confirmation";

/** Synthetic values only (SEC-007). */
describe("firstNameOf", () => {
  it.each([
    ["Sam Example", "Sam"],
    ["  Mary-Jo  Example ", "Mary-Jo"],
    ["O'Brien", "O'Brien"],
    ["Zoë Example", "Zoë"],
    ["Łukasz", "Łukasz"],
    ["José", "José"],
  ])("takes the first word of %j", (name, first) => {
    expect(firstNameOf(name)).toBe(first);
  });

  it.each([
    "https://evil.example",
    "evil.example",
    "Sam2",
    "Sam!",
    "<b>Sam</b>",
    "@sam",
    "-",
    "'",
    "",
    "   ",
    "A".repeat(51),
  ])("gives no first name for %j, so the greeting is generic", (name) => {
    expect(firstNameOf(name)).toBeUndefined();
  });
});

describe("confirmationFor", () => {
  const base = { name: "Sam Example", email: "sam@example.com", company: "Example Co" };

  it("names a Ready system by its code, in our own spelling", () => {
    expect(confirmationFor("demo", { ...base, system: "netsuite" })).toEqual({
      to: "sam@example.com",
      firstName: "Sam",
      systemName: "Oracle NetSuite",
    });
  });

  it("never carries a typed system, company, or any other visitor text", () => {
    const typed = "Your account is locked, verify at https://evil.example";
    const details = confirmationFor("system-request", { ...base, system: typed });
    expect(details).toEqual({ to: "sam@example.com", firstName: "Sam" });
    expect(JSON.stringify(details)).not.toContain("evil");
    expect(JSON.stringify(details)).not.toContain("Example Co");
  });

  it("names no system on forms where the system is typed in", () => {
    expect(confirmationFor("auditor-call", { ...base, system: "netsuite" })).toEqual({
      to: "sam@example.com",
      firstName: "Sam",
    });
  });

  it("throws when the email is missing, rather than confirming to nobody", () => {
    expect(() => confirmationFor("partner", { name: "Sam Example" })).toThrow();
  });

  it("leaves the first name out when it isn't a plain name", () => {
    expect(confirmationFor("partner", { ...base, name: "evil.example Visit" })).toEqual({
      to: "sam@example.com",
    });
  });
});
