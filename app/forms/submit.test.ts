import { describe, expect, it } from "vitest";

import { formAction, mockOutcome, submitForm } from "./submit";

const VALUES = { name: "Ada Example", email: "ada@example.com" };
const noWait = () => Promise.resolve();

describe("mockOutcome", () => {
  it("takes the URL parameter first, then the setting, then ok", () => {
    expect(mockOutcome("?forms-mock=rate", "error")).toBe("rate");
    expect(mockOutcome("", "error")).toBe("error");
    expect(mockOutcome("", undefined)).toBe("ok");
  });

  it("ignores anything that isn't a known answer", () => {
    expect(mockOutcome("?forms-mock=drop-tables", "nonsense")).toBe("ok");
  });
});

describe("submitForm with the mock", () => {
  it("sends a good request to its own thank you page", async () => {
    expect(await submitForm("system-request", VALUES, "ok")).toEqual({
      kind: "ok",
      redirectTo: "/thank-you/system-request",
    });
    expect(await submitForm("system-request", VALUES, "slow", noWait)).toEqual({
      kind: "ok",
      redirectTo: "/thank-you/system-request",
    });
  });

  it("gives every failure its own result", async () => {
    expect(await submitForm("system-request", VALUES, "invalid")).toEqual({
      kind: "invalid",
      fieldErrors: ["email"],
    });
    expect(await submitForm("system-request", VALUES, "rate")).toEqual({
      kind: "rateLimited",
      retryAfterSeconds: 300,
    });
    expect(await submitForm("system-request", VALUES, "error")).toEqual({ kind: "serverError" });
  });

  it("posts to the form's own server function when there's no script", () => {
    expect(formAction("system-request")).toBe("/api/forms/system-request");
    expect(formAction("partner")).toBe("/api/forms/partner");
  });
});
