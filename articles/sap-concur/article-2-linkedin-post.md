# SAP Concur article 2 (sensitive access): LinkedIn post

**Status:** draft 1, 2026-11-26. From Connor's profile, posted with the matching carousel as a document post. No first-person stories (Connor, 2026-11-26).

---

One SAP Concur role controls both the reimbursement bank accounts and the payment batches.

Reimbursement Manager can add and change the Expense Pay funding accounts reimbursements are paid from, and change how batches run. No SoD conflict needed. Our ruleset ranks it Critical.

That's sensitive access: one entitlement risky on its own. A few more from our ruleset:

1. Process Vendor Payments (Critical). Invoice Payment Manager runs Invoice Pay batches, defines funding accounts, and can import vendor bank details.
2. Set Up and Maintain Expense Approver Limits and Audit Rules (Critical). The "Restricted" configuration role can make anyone an authorized approver with any limit.
3. Hold Bundled Administration Areas (Critical). Company Administration opens user, permission, card, and approval queue admin together.

Sixteen of our 108 Concur rules are Critical. Examples and what to do about them in the first comment.

#SAPConcur #SOX #ITAudit

---

**First comment:** Why one SAP Concur role can be a finding on its own: [article link]
