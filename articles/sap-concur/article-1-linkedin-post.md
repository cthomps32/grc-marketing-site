# SAP Concur article 1 (access model): LinkedIn post

**Status:** draft 1, 2026-11-26. From Connor's profile, posted with the matching carousel as a document post. No first-person stories (Connor, 2026-11-26).

---

In SAP Concur, a delegate can approve with someone else's limits.

A delegate acting for an authorized approver uses that approver's limits, currencies, and exception authority. A setting can restrict approval delegates to approvers with equal or higher limits, but nothing checks again if limits change later.

That's the pattern with Concur access. Roles are only part of it:

1. Each role is a single entitlement, assigned or not. There are no View or Edit levels.
2. Groups decide where a role reaches. A group-aware role with no group is global.
3. Approver assignments, delegates, and proxy logon let one person act with another's access.
4. The Standard edition uses checkboxes on the user record instead of roles.

I wrote up how it fits together and what to pull when you test it. Link in the first comment.

#SAPConcur #SOX #ITAudit

---

**First comment:** How SAP Concur access works, and where a role review misses it: [article link]
