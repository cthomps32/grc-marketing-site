# Business Central article 2 (sensitive access): LinkedIn post

**Status:** draft 1, 2026-11-26. From Connor's profile, posted with the matching carousel as a document post. No first-person stories (Connor, 2026-11-26).

---

Who in your Business Central company can change how payment files are built?

The data exchange definition decides which account and amount each payment file line sends to the bank. In our review of Microsoft's standard sets, the basic set gives most users direct write access to those definitions. Nobody pulls that list, because it doesn't look like payment access.

That's sensitive access: one entitlement risky on its own, with no SoD conflict needed. A few more from our ruleset:

1. Set Up and Maintain User Posting Dates and Approval Limits (Critical). One User Setup line can reopen a closed period for a user.
2. Set Up and Maintain Change Log and Field Monitoring (Critical). Every other review relies on that log.
3. Change General Ledger Entries Directly (High). Balances change with no document behind them.

Seventeen of our 245 Business Central rules are Critical. Examples and what to do about them in the first comment.

#BusinessCentral #SOX #ITAudit

---

**First comment:** Why one Business Central permission can be a finding on its own: [article link]
