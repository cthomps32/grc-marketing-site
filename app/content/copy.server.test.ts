import { readdirSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { loadArticle, loadCopy, parseArticle, parseCopy } from "./copy.server";
import { getBlock, getField, getFields, getSection, textOf } from "./copyTree";

const meta = "## Meta\n\nTitle: A Page | Countersign\n\nMeta description: What the page says.\n";

function parse(body: string, fill?: Record<string, string>) {
  return parseCopy(`${meta}\n${body}`, "test.md", { fill });
}

describe("parseCopy", () => {
  it("reads the title and description from the Meta section", () => {
    const page = parse("## Hero\n\nHello.");
    expect(page.meta).toEqual({
      title: "A Page | Countersign",
      description: "What the page says.",
    });
    expect(page.sections.map((section) => section.heading)).toEqual(["Hero"]);
  });

  it("drops the notes above the first section and every fenced note block", () => {
    const page = parseCopy(
      "```\nFile notes.\n```\n\nVoice: dry\n\n" +
        meta +
        "\n## Hero\n\nShown.\n\n```\nA note.\n```\n",
      "test.md",
    );
    expect(page.sections).toEqual([
      { heading: "Hero", fields: [], blocks: [{ tag: "p", children: ["Shown."] }] },
    ]);
  });

  it("pulls Key: lines out as fields, keeping repeats in order", () => {
    const hero = getSection(
      parse(
        "## Hero\n\nLabel: For audit teams\n\n# Big Headline\n\nButton: Book a Demo\n\nButton: Get a Starter Pack",
      ),
      "Hero",
    );
    expect(textOf(getField(hero, "Label"))).toBe("For audit teams");
    expect(getFields(hero, "Button").map(textOf)).toEqual(["Book a Demo", "Get a Starter Pack"]);
    expect(textOf(getBlock(hero, "h1"))).toBe("Big Headline");
  });

  it("keeps formatting and links inside copy", () => {
    const section = getSection(parse("## Body\n\n- **Bold:** see [the plans](/pricing)."), "Body");
    expect(section.blocks).toEqual([
      {
        tag: "ul",
        children: [
          {
            tag: "li",
            children: [
              { tag: "strong", children: ["Bold:"] },
              " see ",
              { tag: "a", href: "/pricing", children: ["the plans"] },
              ".",
            ],
          },
        ],
      },
    ]);
  });

  it("drops layout whitespace inside tables", () => {
    const section = getSection(
      parse("## Compare\n\n| Plan | Users |\n|---|---|\n| Essentials | 50 |"),
      "Compare",
    );
    const json = JSON.stringify(section.blocks);
    expect(json).not.toContain('"\\n"');
    expect(json).toContain('"Essentials"');
  });

  it("fills slots, and rejects a fill with no slot", () => {
    const page = parse("## Hero\n\n# Your [system name] Check Is Next", {
      "system name": "NetSuite",
    });
    expect(textOf(getBlock(getSection(page, "Hero"), "h1"))).toBe("Your NetSuite Check Is Next");
    expect(() => parse("## Hero\n\nNo slot.", { "system name": "NetSuite" })).toThrow(
      /no \[system name\]/,
    );
  });

  it("refuses unsafe links, raw HTML, and fields that run onto a second line", () => {
    expect(() => parse("## Body\n\n[Click](javascript:alert(1))")).toThrow(/unsafe link/);
    expect(() => parse("## Body\n\n[Away](//other.example)")).toThrow(/unsafe link/);
    expect(() => parse("## Body\n\n[Plans](/pricing/)")).toThrow(/ends in a slash/);
    expect(() => parse("## Body\n\n[Plans](/pricing/#faq)")).toThrow(/ends in a slash/);
    expect(parse("## Body\n\n[Home](/) and [FAQ](/pricing#faq)").sections).toHaveLength(1);
    expect(() => parse("## Body\n\n<div>hi</div>")).toThrow(/raw HTML/);
    expect(() => parse("## Body\n\nButton: One\nmore words")).toThrow(/second line/);
  });

  it("requires a Meta section with a title and description", () => {
    expect(() => parseCopy("## Hero\n\nHi.", "test.md")).toThrow(/no "## Meta"/);
    expect(() => parseCopy("## Meta\n\nTitle: Only a title", "test.md")).toThrow(
      /Meta description/,
    );
  });
});

describe("loadCopy", () => {
  it("reads a real copy file", () => {
    const home = loadCopy("home");
    expect(home.meta.title).toContain("| Countersign");
    expect(textOf(getBlock(getSection(home, "Hero"), "h1"))).toBe(
      "Sensitive Access and SoD Reporting for ERP Systems",
    );
  });

  it("shows no decision IDs in any page's words; they belong in the file's notes", () => {
    const names = readdirSync("docs/messaging/pages")
      // Article pages show their article file as it stands (W-0112); their copy files hold only notes.
      .filter((file) => file.endsWith(".md") && !file.startsWith("article-"))
      .map((file) => file.replace(/\.md$/, ""));
    const leaks = names.flatMap((name) =>
      loadCopy(name).sections.flatMap((section) =>
        [
          ...section.blocks.map((block) => textOf([block])),
          ...section.fields.map((field) => textOf(field.value)),
        ]
          .filter((text) => /\bW-[0-9]{4}\b/.test(text))
          .map((text) => `${name}: ${text.slice(0, 80)}`),
      ),
    );
    expect(leaks).toEqual([]);
    // Parsing every copy file takes about 5 seconds under the pre-commit's load (copyTags test).
  }, 30_000);

  it("refuses names that could leave the pages folder", () => {
    expect(() => loadCopy("../claims")).toThrow(/isn't a copy file name/);
    expect(() => loadCopy("Home")).toThrow(/isn't a copy file name/);
  });
});

describe("parseArticle", () => {
  const draft = (body: string) => `# Title\n\n**Status:** draft.\n\n---\n\n${body}`;

  it("drops the notes above the --- line and keeps the opening as its own section", () => {
    const sections = parseArticle(
      draft("Opening.\n\n## First\n\nOne.\n\n## Second\n\nTwo."),
      "a.md",
    );
    expect(sections.map((section) => section.heading)).toEqual(["", "First", "Second"]);
    expect(sections[0] && textOf(getBlock(sections[0], "p"))).toBe("Opening.");
    expect(JSON.stringify(sections)).not.toContain("Status");
  });

  it("points the drafts' bare # demo link at the demo page with its site-wide label", () => {
    const [opening] = parseArticle(draft("[Book a demo](#) to see it."), "a.md");
    expect(opening && getBlock(opening, "p")[0]).toEqual({
      tag: "a",
      href: "/demo",
      children: ["Book a Demo"],
    });
  });

  it("refuses a bare # on other words, a draft with no --- line, or no opening", () => {
    expect(() => parseArticle(draft("[Read more](#)."), "a.md")).toThrow(/links to "#"/);
    expect(() => parseArticle("Just text.", "a.md")).toThrow(/no "---" line/);
    expect(() => parseArticle(draft("## First\n\nOne."), "a.md")).toThrow(/no opening/);
  });

  it("marks a draft's open tags, and fails on them when blocking open items", () => {
    const [opening] = parseArticle(draft("Opening [TBD]."), "a.md");
    expect(JSON.stringify(opening)).toContain('"tag":"mark"');
    expect(() => parseArticle(draft("Opening [TBD]."), "a.md", { blockOpen: true })).toThrow();
  });

  it("reads a real draft and refuses paths outside articles/", () => {
    const sections = loadArticle("articles/netsuite/article-1-access-model-v3.md");
    expect(sections[1]?.heading).toBe("Who Counts as a User");
    expect(() => loadArticle("articles/../PROJECT_LOG.md")).toThrow(/isn't an article file/);
    expect(() => loadArticle("docs/messaging/claims.md")).toThrow(/isn't an article file/);
  });
});
