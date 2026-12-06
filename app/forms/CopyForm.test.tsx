// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import type { Choice, FieldSetup } from "./CopyForm";
import { checkedChoices, CopyForm } from "./CopyForm";
import type { FieldCopy, FormCopy } from "./formCopy";
import type { FormSchema } from "./validate";
import { plainText, SYSTEM_REQUEST_RULES, workEmail } from "./validate";

/** The bot check widget, stood in: tests set whether its check is still running. */
const widget = vi.hoisted(() => ({ pending: false }));
vi.mock("../hooks/useTurnstile", () => ({
  useTurnstile: () => ({ pending: () => widget.pending, reset: () => undefined }),
}));

const COPY: FormCopy = {
  fields: [
    { label: "Name" },
    { label: "Work email", hint: ["We'll reply here."] },
    { label: "Company" },
    { label: "Which system?" },
  ],
  checkboxes: null,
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
    "Bot check failed": ["The security check didn't go through."],
    "Bot check running": ["The security check is still running."],
  },
};

const SETUP: FieldSetup[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "company", type: "text", autoComplete: "organization" },
  { name: "system", type: "text", autoComplete: "off" },
];

const CHOICES: readonly Choice[] = [
  { value: "first-erp", label: "First ERP" },
  { value: "second-erp", label: "Second ERP" },
];

/** A dropdown's copy, as Demo's Which system? field reads it. */
const SYSTEM_FIELD: FieldCopy = {
  label: "Which system?",
  placeholder: "Pick one",
  options: ["First ERP", "Second ERP"],
  hint: ["Another system? ", { tag: "a", href: "/erp-systems", children: ["See More"] }],
};

/** The same form with a dropdown for its last field, as on Demo. */
const DROPDOWN = {
  copy: {
    ...COPY,
    fields: [...COPY.fields.slice(0, 3), SYSTEM_FIELD],
  } satisfies FormCopy,
  setup: [...SETUP.slice(0, 3), { name: "system", type: "select", choices: CHOICES }],
  rules: z.object({
    name: plainText(100),
    email: workEmail(),
    company: plainText(120),
    system: z.string().refine((code) => CHOICES.some((choice) => choice.value === code)),
  }) satisfies FormSchema,
} as const;

function renderForm(search = "", form: Partial<typeof DROPDOWN> = {}) {
  window.history.replaceState({}, "", `/${search}`);
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: () => (
        <>
          <h2 id="form-heading">Request a System</h2>
          <CopyForm
            formId="system-request"
            copy={form.copy ?? COPY}
            setup={form.setup ?? SETUP}
            rules={form.rules ?? SYSTEM_REQUEST_RULES}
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

  it("asks for the security check again when it fails, keeping what was typed", async () => {
    renderForm("?forms-mock=bot");
    fillIn(GOOD);
    fireEvent.click(await screen.findByRole("button", { name: "Send System Request" }));
    expect((await screen.findByRole("alert")).textContent).toBe(
      "The security check didn't go through.",
    );
    expect(screen.getByLabelText(/^Company/)).toHaveProperty("value", "Example Co");
  });

  it("holds sends while the check runs, even a double click, then sends after the wait", async () => {
    widget.pending = true;
    const clock = vi.spyOn(Date, "now").mockReturnValue(1_000);
    try {
      renderForm();
      fillIn(GOOD);
      const send = await screen.findByRole("button", { name: "Send System Request" });
      fireEvent.click(send);
      // Nothing has failed yet, so the line is a polite status in body text, not a red alert.
      const first = await screen.findByText("The security check is still running.");
      expect(first.closest("[role=status]")).not.toBeNull();
      expect(first.closest("[class*=text-error]")).toBeNull();
      expect(screen.queryByRole("alert")).toBeNull();
      fireEvent.click(send);
      // A new element each held click, so screen readers announce it again.
      const second = await screen.findByText("The security check is still running.");
      expect(second).not.toBe(first);
      expect(screen.queryByRole("heading", { name: "Thanks" })).toBeNull();
      clock.mockReturnValue(3_000);
      fireEvent.click(send);
      expect(await screen.findByRole("heading", { name: "Thanks" })).toBeTruthy();
    } finally {
      widget.pending = false;
      clock.mockRestore();
    }
  });

  it("marks the button disabled, keeps it focusable, and announces sending while it sends", async () => {
    renderForm("?forms-mock=slow");
    fillIn(GOOD);
    fireEvent.click(await screen.findByRole("button", { name: "Send System Request" }));
    const sending = await screen.findByRole("button", { name: "Sending Request" });
    expect(sending.getAttribute("aria-disabled")).toBe("true");
    expect(screen.getByRole("status").textContent).toBe("Sending Request");
  });

  it("builds a dropdown from its copy, with the hint and its link, and sends the picked code", async () => {
    renderForm("", DROPDOWN);
    const system = await screen.findByLabelText(/^Which system/);
    expect([...system.querySelectorAll("option")].map((option) => option.value)).toEqual([
      "",
      "first-erp",
      "second-erp",
    ]);
    expect(system.getAttribute("aria-describedby")).toMatch(/hint/);
    expect(screen.getByRole("link", { name: "See More" })).toBeTruthy();
    fillIn({ ...GOOD, "Which system": "second-erp" });
    fireEvent.click(screen.getByRole("button", { name: "Send System Request" }));
    expect(await screen.findByRole("heading", { name: "Thanks" })).toBeTruthy();
  });

  it("flags a dropdown left on its placeholder", async () => {
    renderForm("", DROPDOWN);
    fillIn({ Name: "Ada Example", "Work email": "ada@example.com", Company: "Example Co" });
    fireEvent.click(await screen.findByRole("button", { name: "Send System Request" }));
    expect((await screen.findByLabelText(/^Which system/)).getAttribute("aria-invalid")).toBe(
      "true",
    );
  });

  it("refuses dropdown copy whose options drift from the code's choices", () => {
    const field = SYSTEM_FIELD;
    expect(checkedChoices(field, CHOICES)).toBe("Pick one");
    expect(() => checkedChoices({ ...field, options: ["First ERP"] }, CHOICES)).toThrow(
      /Options: First ERP; Second ERP/,
    );
    expect(() => checkedChoices({ ...field, placeholder: undefined }, CHOICES)).toThrow(
      /Placeholder/,
    );
  });

  it("shows optional boxes unticked under their legend, and sends a ticked one", async () => {
    const copy: FormCopy = {
      ...COPY,
      checkboxes: { legend: "Optional extras", boxes: [["Also send a checklist"], ["Email me"]] },
    };
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <>
            <h2 id="form-heading">Request</h2>
            <CopyForm
              formId="system-request"
              copy={copy}
              setup={SETUP}
              rules={SYSTEM_REQUEST_RULES}
              labelledBy="form-heading"
              checkboxes={["checklist", "updates"]}
            />
          </>
        ),
      },
    ]);
    render(<Stub />);
    const group = await screen.findByRole("group", { name: "Optional extras" });
    const boxes = [...group.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
    expect(boxes.map((box) => [box.name, box.checked, box.required])).toEqual([
      ["checklist", false, false],
      ["updates", false, false],
    ]);
    expect(screen.getByLabelText("Email me")).toHaveProperty("value", "yes");
  });

  it("keeps the honeypot away from people and screen readers", async () => {
    const { container } = renderForm();
    await screen.findByLabelText("Name (required)");
    const trap = container.querySelector<HTMLInputElement>('input[name="website"]');
    expect(trap?.tabIndex).toBe(-1);
    expect(trap?.closest('[aria-hidden="true"]')).not.toBeNull();
  });
});
