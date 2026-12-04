import type { ReactElement } from "react";

import type { Mailbox } from "../../config/site";
import { mailtoFor } from "../../config/site";
import type { CopyNode, CopySection } from "../../content/copyTree";
import { getBlock, getField, getLists, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { PRODUCT_BODY, PRODUCT_FRAME, PRODUCT_H2 } from "../product/productStyles";

/** The Phone section's field key, shown as its label so the words stay the copy file's. */
const MAIN_LINE = "Main line";

/** A mailbox row's label, as contact.md writes it, to the role mailbox it names. */
const MAILBOXES: Readonly<Record<string, Mailbox>> = {
  Sales: "sales",
  Support: "support",
  Security: "security",
  Privacy: "privacy",
};

/**
 * Splits a `Label: address` mailbox item into its label and the address's copy (which keeps the
 * domain's TBD tag until the domain is picked). Throws when it's written any other way, or names a
 * mailbox we don't have, so a typo fails the build.
 */
function readMailbox(item: CopyNode): { label: string; mailbox: Mailbox; address: CopyNode[] } {
  if (typeof item === "string" || item.tag !== "li") throw new Error("Expected a list item");
  const [first, ...rest] = item.children;
  const colon = typeof first === "string" ? first.indexOf(": ") : -1;
  const label = typeof first === "string" ? first.slice(0, colon) : "";
  const mailbox = MAILBOXES[label];
  if (typeof first !== "string" || colon < 1 || mailbox === undefined) {
    throw new Error(`Mailbox "${textOf(item.children)}" needs a "Sales: sales@..." shape`);
  }
  return { label, mailbox, address: [first.slice(colon + 2), ...rest] };
}

/** A heading in the 5:7 split beside its content, stacked on phones. */
function SplitRow({ heading, children }: { heading: string; children: ReactElement }) {
  return (
    <div className="grid grid-cols-split items-start gap-64 max-layout:grid-cols-1 max-layout:gap-24">
      <h2 className={PRODUCT_H2}>{heading}</h2>
      {children}
    </div>
  );
}

/**
 * Contact's body (canvas Contact artboard): the mailboxes as ruled rows, each label beside its
 * address as an email link, then the phone line and the mailing address together on the surface
 * band. Role mailboxes only, never a personal address or number (WEB-017).
 * Precondition: mailboxes holds one `Label: address` list; phone has a Main line; address has a
 * paragraph.
 */
export function ContactSections({
  mailboxes,
  phone,
  address,
}: {
  mailboxes: CopySection;
  phone: CopySection;
  address: CopySection;
}): ReactElement {
  const [items] = getLists(mailboxes);
  if (!items) throw new Error(`"## ${mailboxes.heading}": expected a list`);
  return (
    <>
      <section>
        <div className={PRODUCT_FRAME}>
          <SplitRow heading={mailboxes.heading}>
            <ul className="border-b border-border">
              {items.map((item) => {
                const { label, mailbox, address: shown } = readMailbox(item);
                return (
                  <li
                    key={label}
                    className="grid grid-cols-article gap-24 border-t border-border py-18 max-layout:grid-cols-1 max-layout:gap-6"
                  >
                    <span className="text-17 font-medium">{label}</span>
                    <a
                      href={mailtoFor(mailbox)}
                      className="self-start font-mono text-15 text-plum underline underline-offset-3 hover:text-ink"
                    >
                      <Copy nodes={shown} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </SplitRow>
        </div>
      </section>
      <section className="bg-surface">
        <div className={PRODUCT_FRAME}>
          <SplitRow heading={phone.heading}>
            <p className={`text-muted ${PRODUCT_BODY}`}>
              {MAIN_LINE}: <Copy nodes={getField(phone, MAIN_LINE)} />
            </p>
          </SplitRow>
          <SplitRow heading={address.heading}>
            <address className={`text-muted not-italic ${PRODUCT_BODY}`}>
              <Copy nodes={getBlock(address, "p")} />
            </address>
          </SplitRow>
        </div>
      </section>
    </>
  );
}
