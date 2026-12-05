import { describe, expect, it } from "vitest";

import { formAction, mockOutcome, submitForm, thankYouPath } from "./submit";

const VALUES = { name: "Ada Example", email: "ada@example.com" };
const noWait = () => Promise.resolve();

describe("mockOutcome", () => {
  it("takes the URL parameter first, then the setting, then ok", () => {
    expect(mockOutcome("?forms-mock=rate", "error")).toBe("rate");
    expect(mockOutcome("", "error")).toBe("error");
    expect(mockOutcome("", undefined)).toBe("ok");
  });

  it("can answer as a failed bot check, so the page's retry state can be built", async () => {
    expect(mockOutcome("?forms-mock=bot", undefined)).toBe("bot");
    expect(await submitForm("demo", VALUES, "bot")).toEqual({ kind: "botCheck" });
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

  it("sends a Starter Pack request to its system's thank you page, by our own code", async () => {
    expect(await submitForm("starter-pack", { ...VALUES, system: "sage-intacct" }, "ok")).toEqual({
      kind: "ok",
      redirectTo: "/thank-you/starter-pack/sage-intacct",
    });
    expect(thankYouPath("starter-pack", { system: "../admin" })).toBeUndefined();
    expect(await submitForm("starter-pack", { system: "Workday" }, "ok")).toEqual({
      kind: "invalid",
      fieldErrors: ["system"],
    });
    expect(await submitForm("starter-pack", { system: "Workday" }, "rate")).toEqual({
      kind: "rateLimited",
      retryAfterSeconds: 300,
    });
    expect(thankYouPath("demo", {})).toBe("/thank-you/demo");
  });

  it("posts to the form's own server function when there's no script", () => {
    expect(formAction("system-request")).toBe("/api/forms/system-request");
    expect(formAction("partner")).toBe("/api/forms/partner");
  });
});
