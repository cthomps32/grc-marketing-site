# SAP Concur article 4 (mitigating controls): LinkedIn post

**Status:** draft 1, 2026-11-26. From Connor's profile, posted with the matching carousel as a document post. No first-person stories (Connor, 2026-11-26).

---

In SAP Concur, removing an SoD conflict is often easier than mitigating it.

Each Concur role is a single entitlement, so removing one role removes exactly that access. When you can't, the mitigating control has to cover the paths Concur adds:

1. Delegates. According to a Concur Support answer, the self-approval check looks at who submitted a report, not who prepared it.
2. Inherited limits. A delegate for an authorized approver uses that approver's limits, and nothing re-checks when limits change.
3. Workflow settings. Letting employees choose their own approvers changes the control for everyone.
4. Proxy logon. A proxy submits as the other employee, so a review by name won't show who did the work.

And the reviewer can't approve reports, or act as a delegate for someone who does.

Full write-up in the first comment.

#SAPConcur #SOX #ITAudit

---

**First comment:** Mitigating SoD conflicts in SAP Concur: what holds up in testing: [article link]
