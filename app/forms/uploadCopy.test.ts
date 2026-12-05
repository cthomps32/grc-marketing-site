import { describe, expect, it } from "vitest";

import { loadCopy } from "../content/copy.server";
import { textOf } from "../content/copyTree";
import { fillSlots, keyed, readUploadCopy, UPLOAD_SLOT_FILL } from "./uploadCopy";

const copy = readUploadCopy(loadCopy("starter-pack-upload", { fill: UPLOAD_SLOT_FILL }));

describe("readUploadCopy", () => {
  it("reads the form's words, with the runtime slots kept for the page", () => {
    expect(textOf(copy.form.heading)).toBe("Upload Your {system name} Reports");
    expect(copy.form.nameLabel).toBe("Your name");
    expect(copy.form.reportsLabel).toBe("Reports (CSV files)");
    expect(copy.form.submit).toBe("Upload My Reports");
    expect(textOf(keyed(copy.form.errors, "Terms box"))).toBe(
      "Tick the box to accept the terms for your company.",
    );
  });

  it("reads every file problem by its key", () => {
    expect(Object.keys(copy.problems)).toEqual([
      "Wrong file type",
      "Too large",
      "Missing columns",
      "Too many files",
      "Malware found",
      "Upload failed",
    ]);
    expect(textOf(keyed(copy.problems, "Wrong file type"))).toMatch(/^\{file name\} isn't a CSV/);
  });

  it("reads each link state's headline", () => {
    expect(textOf(copy.expired.heading)).toBe("This Upload Link Has Expired");
    expect(copy.success.paragraphs).toHaveLength(2);
  });
});

describe("fillSlots", () => {
  it("puts each value in its slot, inside elements too", () => {
    expect(
      fillSlots(["For {company}.", { tag: "strong", children: ["{system name}"] }], {
        company: "Example Co",
        "system name": "NetSuite",
      }),
    ).toEqual(["For Example Co.", { tag: "strong", children: ["NetSuite"] }]);
  });
});
