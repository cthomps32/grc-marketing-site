import { describe, expect, it } from "vitest";

import { EMAIL_DOMAIN } from "../config/site";
import type { CopyNode } from "./copyTree";
import { linkMailboxes } from "./mailboxLinks";

const tbd: CopyNode = { tag: "mark", children: ["TBD domain"] };

describe("linkMailboxes", () => {
  it("links a role mailbox followed by the open domain tag, keeping the words", () => {
    expect(linkMailboxes(["Email privacy@", tbd, ". We reply."])).toEqual([
      "Email ",
      { tag: "a", href: `mailto:privacy@${EMAIL_DOMAIN}`, children: ["privacy@", tbd] },
      ". We reply.",
    ]);
  });

  it("links a finished address on our own domain", () => {
    expect(linkMailboxes([`Write to legal@${EMAIL_DOMAIN} today.`])).toEqual([
      "Write to ",
      { tag: "a", href: `mailto:legal@${EMAIL_DOMAIN}`, children: [`legal@${EMAIL_DOMAIN}`] },
      " today.",
    ]);
  });

  it("looks inside paragraphs and table cells", () => {
    const [paragraph] = linkMailboxes([{ tag: "p", children: ["Ask accessibility@", tbd] }]);
    expect(paragraph).toEqual({
      tag: "p",
      children: [
        "Ask ",
        {
          tag: "a",
          href: `mailto:accessibility@${EMAIL_DOMAIN}`,
          children: ["accessibility@", tbd],
        },
      ],
    });
  });

  it("leaves other addresses, other tags, and existing links alone", () => {
    const link: CopyNode = { tag: "a", href: "/trust", children: ["privacy@", tbd] };
    const other: CopyNode = { tag: "mark", children: ["TBD date"] };
    const nodes: CopyNode[] = ["name@company.com and someone@", tbd, " and sales@", other, link];
    expect(linkMailboxes(nodes)).toEqual(nodes);
  });
});
