import { describe, expect, it } from "vitest";

import type { CopyElement, CopySection } from "../content/copyTree";
import { loadCopy } from "../content/copy.server";
import { getSection } from "../content/copyTree";
import { READY_SYSTEMS } from "../content/systems";
import { readFormCopy } from "./formCopy";

const SECTION: CopySection = {
  heading: "Request a System",
  fields: [
    { key: "Label", value: ["Name"] },
    { key: "Label", value: ["Work email"] },
    { key: "Hint", value: ["We'll reply here."] },
    { key: "Button", value: ["Send System Request"] },
  ],
  blocks: [
    {
      tag: "p",
      children: [
        "We use these details only to reply. ",
        { tag: "a", href: "/privacy", children: ["Privacy Policy"] },
      ],
    },
    { tag: "h3", children: ["Form Messages"] },
    {
      tag: "ul",
      children: [
        { tag: "li", children: ["Name: Enter your name."] },
        {
          tag: "li",
          children: ["Server error: Email sales@", { tag: "mark", children: ["TBD domain"] }, "."],
        },
      ],
    },
  ],
};

describe("readFormCopy", () => {
  it("pairs each hint with the label before it, and reads the button and privacy line", () => {
    const copy = readFormCopy(SECTION);
    expect(copy.fields).toEqual([
      { label: "Name" },
      { label: "Work email", hint: ["We'll reply here."] },
    ]);
    expect(copy.submit).toBe("Send System Request");
    expect(copy.privacy[1]).toEqual({ tag: "a", href: "/privacy", children: ["Privacy Policy"] });
  });

  it("takes the paragraph after the button as the privacy line, past an intro", () => {
    const intro: CopyElement = { tag: "p", children: ["Name the documents you need."] };
    const withIntro: CopySection = {
      ...SECTION,
      fields: SECTION.fields.map((field) => ({ ...field, at: field.key === "Button" ? 1 : 0 })),
      blocks: [intro, ...SECTION.blocks],
    };
    expect(readFormCopy(withIntro).intro).toEqual(intro.children);
    expect(readFormCopy(SECTION).intro).toBeNull();
    expect(readFormCopy(withIntro).privacy[1]).toEqual({
      tag: "a",
      href: "/privacy",
      children: ["Privacy Policy"],
    });
  });

  it("splits each message at its first colon, keeping marks in the message", () => {
    const { messages } = readFormCopy(SECTION);
    expect(messages.Name).toEqual(["Enter your name."]);
    expect(messages["Server error"]).toEqual([
      "Email sales@",
      { tag: "mark", children: ["TBD domain"] },
      ".",
    ]);
  });

  it("refuses a form with no message list or no button", () => {
    expect(() => readFormCopy({ ...SECTION, blocks: SECTION.blocks.slice(0, 1) })).toThrow(
      /Form Messages/,
    );
    expect(() => readFormCopy({ ...SECTION, fields: SECTION.fields.slice(0, 3) })).toThrow(
      /one Button/,
    );
  });

  it("reads the real Demo copy's dropdown and its linked hint", () => {
    const [, , , system] = readFormCopy(getSection(loadCopy("demo"), "Demo Request")).fields;
    expect(system?.placeholder).toBe("Pick one");
    expect(system?.options).toEqual(READY_SYSTEMS.map(({ name }) => name));
    const link = system?.hint?.find((node) => typeof node !== "string" && node.tag === "a");
    expect(link).toEqual({
      tag: "a",
      href: "/erp-systems#design-partners",
      children: ["See the Design Partner Offer"],
    });
  });

  it("reads the real Starter Pack copy's optional boxes under their legend", () => {
    const copy = readFormCopy(
      getSection(loadCopy("starter-pack"), "Request Your Access Risk Check"),
    );
    expect(copy.checkboxes?.legend).toBe("Optional extras");
    expect(copy.checkboxes?.boxes).toHaveLength(4);
    expect(readFormCopy(SECTION).checkboxes).toBeNull();
  });

  it("refuses boxes with no Group line", () => {
    const boxed: CopySection = {
      ...SECTION,
      fields: [...SECTION.fields, { key: "Checkbox", value: ["Email me"] }],
    };
    expect(() => readFormCopy(boxed)).toThrow(/one Group line/);
  });

  it("reads the real Request a System copy", () => {
    const copy = readFormCopy(getSection(loadCopy("erp-request-system"), "Request a System"));
    expect(copy.fields.map(({ label }) => label)).toEqual([
      "Name",
      "Work email",
      "Company",
      "Which system?",
    ]);
    expect(Object.keys(copy.messages)).toEqual([
      "Name",
      "Work email",
      "Company",
      "Which system?",
      "Required",
      "Summary",
      "Sending",
      "Too many requests",
      "Server error",
      "Bot check failed",
      "Bot check running",
    ]);
  });
});
