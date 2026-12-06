// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import type { UploadCopy } from "../../forms/uploadCopy";
import { UploadForm } from "./UploadForm";

const STATE = { heading: ["Heading"], paragraphs: [] };

/** Synthetic upload copy with every key the form reads. */
const COPY: UploadCopy = {
  checking: ["Checking the link."],
  form: {
    heading: ["Upload Your Reports"],
    intro: ["Send the reports."],
    nameLabel: "Your name",
    nameHint: ["Type it as you'd sign."],
    reportsLabel: "Reports",
    reportsHint: ["CSV files only."],
    terms: ["I agree to the terms."],
    submit: "Upload Reports",
    privacy: ["We use the files only for the check."],
    errors: {
      "Your name": ["Enter your name."],
      Reports: ["Pick at least one CSV file."],
      "Terms box": ["Tick the box to agree."],
      Summary: ["Fix these to upload."],
      Required: ["(required)"],
    },
  },
  uploading: { progress: ["{file name}: {percent}%"], checkingFiles: ["Checking files."] },
  problems: {
    "Wrong file type": ["{file name} isn't a CSV file."],
    "Too large": ["{file name} is too large."],
    "Missing columns": ["{file name} is missing {column list}."],
    "Too many files": ["That's too many files."],
    "Malware found": ["{file name} failed the malware check."],
    "Upload failed": ["{file name} didn't upload."],
  },
  success: STATE,
  expired: STATE,
  used: STATE,
  invalid: STATE,
  tooManyTries: ["Too many tries."],
  serverError: ["Server error."],
  noJavaScript: ["Turn on JavaScript."],
};

function renderForm() {
  window.history.replaceState({}, "", "/starter-pack/upload");
  return render(
    <>
      <h1 id="upload-heading">Upload Your Reports</h1>
      <UploadForm
        copy={COPY}
        token="synthetic-token"
        termsVersion="v1"
        labelledBy="upload-heading"
        onDone={() => undefined}
      />
    </>,
  );
}

const describedIds = (element: HTMLElement) =>
  (element.getAttribute("aria-describedby") ?? "").split(" ");

describe("UploadForm", () => {
  afterEach(cleanup);

  it("marks each field required and links each hint before anyone types", () => {
    renderForm();
    const name = screen.getByLabelText("Your name (required)");
    expect(describedIds(name)).toEqual([`${name.id}-hint`]);
    const reports = screen.getByLabelText("Reports (required)");
    expect(describedIds(reports)).toEqual([`${reports.id}-hint`]);
    const terms = screen.getByLabelText(/^I agree to the terms/);
    expect(terms.hasAttribute("aria-describedby")).toBe(false);
    expect(screen.queryByRole("group")).toBeNull();
  });

  it("lists each missing field in a focused summary, with an error beside each", () => {
    renderForm();
    fireEvent.change(screen.getByLabelText(/^Your name/), { target: { value: "Ada Example" } });
    fireEvent.click(screen.getByRole("button", { name: "Upload Reports" }));
    const summary = screen.getByRole("group", { name: "Fix these to upload." });
    expect(document.activeElement).toBe(summary);
    const links = screen.getAllByRole("link").map((link) => link.textContent);
    expect(links).toEqual(["Pick at least one CSV file.", "Tick the box to agree."]);
    const reports = screen.getByLabelText(/^Reports/);
    expect(reports.getAttribute("aria-invalid")).toBe("true");
    expect(describedIds(reports)).toEqual([`${reports.id}-hint`, `${reports.id}-error`]);
    expect(document.getElementById(`${reports.id}-error`)?.textContent).toBe(
      "Pick at least one CSV file.",
    );
    const terms = screen.getByLabelText(/^I agree to the terms/);
    expect(describedIds(terms)).toEqual([`${terms.id}-error`]);
    const name = screen.getByLabelText(/^Your name/);
    expect(name.hasAttribute("aria-invalid")).toBe(false);
    expect(name).toHaveProperty("value", "Ada Example");
  });

  it("moves focus to the field from a summary link without touching the address", () => {
    renderForm();
    fireEvent.click(screen.getByRole("button", { name: "Upload Reports" }));
    fireEvent.click(screen.getByRole("link", { name: "Tick the box to agree." }));
    expect(document.activeElement).toBe(screen.getByLabelText(/^I agree to the terms/));
    expect(window.location.hash).toBe("");
  });

  it("names a file that fails the page's checks under Reports and links the list", async () => {
    renderForm();
    fireEvent.change(screen.getByLabelText(/^Your name/), { target: { value: "Ada Example" } });
    const reports = screen.getByLabelText(/^Reports/);
    const file = new File(["plain text"], "notes.txt", { type: "text/plain" });
    fireEvent.change(reports, { target: { files: [file] } });
    fireEvent.click(screen.getByLabelText(/^I agree to the terms/));
    fireEvent.click(screen.getByRole("button", { name: "Upload Reports" }));
    await waitFor(() => {
      expect(screen.getByText("notes.txt isn't a CSV file.")).toBeTruthy();
    });
    expect(reports.getAttribute("aria-invalid")).toBe("true");
    expect(describedIds(reports)).toEqual([`${reports.id}-hint`, `${reports.id}-files`]);
    expect(document.activeElement).toBe(reports);
    expect(screen.queryByRole("group")).toBeNull();
  });
});
