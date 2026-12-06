import { describe, expect, it } from "vitest";

import { describedBy, errorId, hintId } from "./fieldWiring";

describe("field wiring", () => {
  it("names a field's hint and error after the field", () => {
    expect(hintId("form-email")).toBe("form-email-hint");
    expect(errorId("form-email")).toBe("form-email-error");
  });

  it("joins the ids that apply, in order", () => {
    expect(describedBy("a-hint", false, "a-error")).toBe("a-hint a-error");
    expect(describedBy("", "a-files", undefined, "a-error")).toBe("a-files a-error");
  });

  it("leaves the attribute off when nothing applies", () => {
    expect(describedBy()).toBeUndefined();
    expect(describedBy(false, "", undefined)).toBeUndefined();
  });
});
