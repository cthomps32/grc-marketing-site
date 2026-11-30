# Business Central article 4 (mitigating controls): LinkedIn post

**Status:** draft 1, 2026-11-26. From Connor's profile, posted with the matching carousel as a document post. No first-person stories (Connor, 2026-11-26).

---

A Business Central change log review only proves something if the table was being logged.

The change log records only the tables and fields you set it up for. It's also turned off while Business Central upgrades. So before a monthly review of vendor bank changes counts as a mitigating control, check two things: the reviewer can't change vendor bank accounts, and that table was on the log all year.

A few more Business Central paths a control can miss:

1. Vendor bank accounts sit in their own table, apart from the vendor card.
2. The payment journal can pay a vendor with no purchase invoice.
3. Configuration packages can skip the table triggers that run the checks.

And on the system side, Reduce to indirect lets users reach G/L entries only by posting. That's a control you build once.

Full write-up in the first comment.

#BusinessCentral #SOX #ITAudit

---

**First comment:** Mitigating SoD conflicts in Business Central: what holds up in testing: [article link]
