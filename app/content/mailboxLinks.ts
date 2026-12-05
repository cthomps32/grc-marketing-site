import { EMAIL_DOMAIN, mailtoFor, ROLE_MAILBOXES, type Mailbox } from "../config/site";
import type { CopyNode } from "./copyTree";
import { textOf } from "./copyTree";

const isMailbox = (name: string): name is Mailbox =>
  (ROLE_MAILBOXES as readonly string[]).includes(name);

/** "privacy@" at the end of a text run, waiting for the open [TBD domain] tag after it. */
const ADDRESS_BEFORE_TAG = /\b([a-z]+)@$/;

/** A finished address on our own domain, such as privacy@ plus EMAIL_DOMAIN. */
const FINISHED_ADDRESS = new RegExp(
  `\\b(${ROLE_MAILBOXES.join("|")})@${EMAIL_DOMAIN.replaceAll(".", "\\.")}\\b`,
  "g",
);

const linkTo = (mailbox: Mailbox, children: CopyNode[]): CopyNode => ({
  tag: "a",
  href: mailtoFor(mailbox),
  children,
});

/** Splits one text run around each finished address, linking each one. */
function linkFinished(text: string): CopyNode[] {
  const nodes: CopyNode[] = [];
  let from = 0;
  for (const match of text.matchAll(FINISHED_ADDRESS)) {
    const [address, mailbox] = match;
    if (mailbox === undefined || !isMailbox(mailbox)) continue;
    if (match.index > from) nodes.push(text.slice(from, match.index));
    nodes.push(linkTo(mailbox, [address]));
    from = match.index + address.length;
  }
  if (from < text.length) nodes.push(text.slice(from));
  return nodes;
}

/**
 * Makes each of our role mailboxes in copy an email link (Connor, 2026-12-04, question 29), for
 * the legal pages, whose addresses sit inside running text. The words stay as written: only a link
 * is added, and its target comes from mailtoFor, so it follows the domain once that's decided.
 * Two shapes are linked: "privacy@" followed by the open [TBD domain] tag (shown highlighted until
 * the domain is set, and a production build fails on it), and a finished privacy@ address on
 * EMAIL_DOMAIN. Any other address, and anything already inside a link, is left alone.
 * Postcondition: returns new nodes; the input is not changed.
 */
export function linkMailboxes(nodes: readonly CopyNode[]): CopyNode[] {
  const linked: CopyNode[] = [];
  for (let index = 0; index < nodes.length; index += 1) {
    const node = nodes[index];
    if (node === undefined) continue;
    if (typeof node !== "string") {
      linked.push(node.tag === "a" ? node : { ...node, children: linkMailboxes(node.children) });
      continue;
    }
    const next = nodes[index + 1];
    const start = ADDRESS_BEFORE_TAG.exec(node);
    const mailbox = start?.[1];
    if (
      start &&
      mailbox !== undefined &&
      isMailbox(mailbox) &&
      next !== undefined &&
      typeof next !== "string" &&
      next.tag === "mark" &&
      textOf(next.children).includes("domain")
    ) {
      linked.push(...linkFinished(node.slice(0, start.index)), linkTo(mailbox, [start[0], next]));
      index += 1;
      continue;
    }
    linked.push(...linkFinished(node));
  }
  return linked;
}
