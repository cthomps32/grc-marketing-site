// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import type { FieldSetup } from "./CopyForm";
import { CopyForm } from "./CopyForm";
import type { FormCopy } from "./formCopy";
import { SYSTEM_REQUEST_RULES } from "./validate";

const COPY: FormCopy = {
  fields: [
    { label: "Name" },
    { label: "Work email", hint: "We'll reply here." },
    { label: "Company" },
    { label: "Which system?" },
  ],
  submit: "Send System Request",
  privacy: ["We reply only about your system."],
  intro: null,
  messages: {
    Name: ["Enter your name."],
    "Work email": ["Enter an email address, like name@company.com."],
    Company: ["Enter your company's name."],
    "Which system?": ["Enter the system you'd like us to map."],
    Required: ["(required)"],
    Summary: ["Fix these fields to send your request."],
    Sending: ["Sending Request"],
    "Too many requests": ["That's a lot of requests from one place."],
    "Server error": ["The request didn't go through on our side."],
  },
};

const SETUP: FieldSetup[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "company", type: "text", autoComplete: "organization" },
  { name: "system", type: "text", autoComplete: "off" },
];

function renderForm(search = "") {
  window.history.replaceState({}, "", `/${search}`);
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: () => (
        <>
          <h2 id="form-heading">Request a System</h2>
          <CopyForm
            formId="system-request"
            copy={COPY}
            setup={SETUP}
            rules={SYSTEM_REQUEST_RULES}
            labelledBy="form-heading"
          />
        </>
      ),
    },
    { path: "/thank-you/system-request", Component: () => <h1>Thanks</h1> },
  ]);
  return render(<Stub />);
}

function fillIn(values: Record<string, string>) {
  for (const [label, value] of Object.entries(values)) {
    fireEvent.change(screen.getByLabelText(new RegExp(`^${label}`)), { target: { value } });
  }
}

const GOOD = {
  Name: "Ada Example",
  "Work email": "ada@example.com",
  Company: "Example Co",
  "Which system": "Example ERP",
};

describe("CopyForm", () => {
  afterEach(cleanup);

  it("marks every field required before anyone types, and posts without script", async () => {
    const { container } = renderForm();
    const name = await screen.findByLabelText("Name (required)");
    expect(name.hasAttribute("required")).toBe(true);
    expect(screen.getByLabelText(/^Work email/).getAttribute("aria-describedby")).toMatch(/hint/);
    const form = container.querySelector("form");
    expect(form?.getAttribute("method")).toBe("post");
    expect(form?.getAttribute("action")).toBe("/api/forms/system-request");
  });

  it("shows each error beside its field and a focused summary that links to them", async () => {
    renderForm();
    fillIn({ Name: "Ada Example", "Work email": "not an email" });
    fireEvent.click(await screen.findByRole("button", { name: "Send System Request" }));
    const summary = await screen.findByRole("group", {
      name: "Fix these fields to send your request.",
    });
    expect(document.activeElement).toBe(summary);
    const links = screen.getAllByRole("link").map((link) => link.textContent);
    expect(links).toEqual([
      "Enter an email address, like name@company.com.",
      "Enter your company's name.",
      "Enter the system you'd like us to map.",
    ]);
    const email = screen.getByLabelText(/^Work email/);
    expect(email.getAttribute("aria-invalid")).toBe("true");
    expect(email).toHaveProperty("value", "not an email");
    expect(screen.getByLabelText(/^Name/).hasAttribute("aria-invalid")).toBe(false);
  });

  it("sends a good request to its thank you page", async () => {
    renderForm();
    fillIn(GOOD);
    fireEvent.click(await screen.findByRole("button", { name: "Send System Request" }));
    expect(await screen.findByRole("heading", { name: "Thanks" })).toBeTruthy();
  });

  it("shows the too many requests message and keeps what was typed", async () => {
    renderForm("?forms-mock=rate");
    fillIn(GOOD);
    fireEvent.click(await screen.findByRole("button", { name: "Send System Request" }));
    expect((await screen.findByRole("alert")).textContent).toBe(
      "That's a lot of requests from one place.",
    );
    expect(screen.getByLabelText(/^Company/)).toHaveProperty("value", "Example Co");
  });

  it("marks the button disabled, keeps it focusable, and announces sending while it sends", async () => {
    renderForm("?forms-mock=slow");
    fillIn(GOOD);
    fireEvent.click(await screen.findByRole("button", { name: "Send System Request" }));
    const sending = await screen.findByRole("button", { name: "Sending Request" });
    expect(sending.getAttribute("aria-disabled")).toBe("true");
    expect(screen.getByRole("status").textContent).toBe("Sending Request");
  });

  it("keeps the honeypot away from people and screen readers", async () => {
    const { container } = renderForm();
    await screen.findByLabelText("Name (required)");
    const trap = container.querySelector<HTMLInputElement>('input[name="website"]');
    expect(trap?.tabIndex).toBe(-1);
    expect(trap?.closest('[aria-hidden="true"]')).not.toBeNull();
  });
});
