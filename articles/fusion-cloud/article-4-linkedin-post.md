# Fusion Cloud article 4 (mitigating controls): LinkedIn post

**Status:** draft 1, 2026-11-26. From Connor's profile, posted with the matching carousel as a document post. No first-person stories (Connor, 2026-11-26).

---

In Oracle Fusion Cloud, auditing is disabled by default.

So before a monthly review of supplier bank account changes counts as a mitigating control, check two things: the reviewer can't change supplier bank accounts, and the bank account object was audited all year. Business objects have to be configured before audit records anything.

A few more Fusion paths a control can miss:

1. Ad hoc payments set up a payee and pay it outside payables.
2. Suppliers can change through REST and web services, and bank accounts can be imported.
3. HCM Data Loader can change worker bank accounts and pay outside the pages that validate them.

And if an approval rule is your control, whoever can change approval rules is part of the control.

Full write-up in the first comment.

#OracleFusion #SOX #ITAudit

---

**First comment:** Mitigating SoD conflicts in Oracle Fusion Cloud: what holds up in testing: [article link]
