# Article 1 (access model): LinkedIn post

**Status:** draft 1, 2026-11-26. From Connor's profile. Post with the carousel (`article-1-carousel.md`) as a document post. Best fit from past posts: the NetSuite User Group.

---

NetSuite's standard Buyer role covers most of procure to pay by itself.

Oracle's own Standard Roles Permissions Table gives it Purchase Order at Full, plus Item Receipt, Bills, and Vendors at Edit. One person can order, receive, record the bill, and change the vendor. Oracle's setup guidance says to customize standard roles before you assign them. I still find them assigned as is.

Roles are only part of it, though. When I test NetSuite access, I start from the user:

1. Every role they hold. I've seen vendor maintenance in one role and Pay Bills in another, and neither role looked wrong alone.
2. Global permissions on the employee record. They apply across every role, and I've seen them create SoD conflicts a role-only scan would miss.
3. Every login: vendors, partners, customers, and integration users count too.

I wrote up how NetSuite's access model works and what to pull when you test it. Link in the first comment.

#NetSuite #SOX #ITAudit

---

**First comment:** How NetSuite access works, and where a role review misses it: [article link]

(Word count, post body: about 150.)
