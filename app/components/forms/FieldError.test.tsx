// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { FieldError } from "./FieldError";

describe("FieldError", () => {
  afterEach(cleanup);

  it("shows the message under the field's error id, with a hidden icon", () => {
    const { container } = render(<FieldError fieldId="f-email">Enter an email.</FieldError>);
    const line = container.querySelector("p");
    expect(line?.id).toBe("f-email-error");
    expect(line?.textContent).toBe("Enter an email.");
    expect(line?.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });
});
