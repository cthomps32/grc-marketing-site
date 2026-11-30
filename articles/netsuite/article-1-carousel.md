# Article 1 (access model): LinkedIn carousel outline

**Status:** draft 1, 2026-11-26. 8 slides, one idea each, under 30 words of slide text. PDF document post with `article-1-linkedin-post.md`. Rules appear by name and ranking, ID beside the name.

---

**Slide 1 (cover)**
What a NetSuite role review misses.
Where the access comes from, and what to pull.
*Connor Thompson, CIA, CISA, CISSP*

**Slide 2: Who counts as a user**
Any employee, vendor, partner, or customer record with Give Access checked. Integrations log in as users too. Your population is bigger than the employee list.

**Slide 3: Test the level**
Every permission comes at View, Create, Edit, or Full. View on Vendors shows 1099 vendors' Tax IDs. Our ruleset ranks it Critical from View.

**Slide 4: Users hold several roles**
Vendors in role A. Pay Bills in role B. Neither looks wrong alone.
Together: Create and Maintain Vendor Master Data vs Process Vendor Payments (Critical, SOD-P2P-0001).

**Slide 5: The standard Buyer role**
Purchase Order (Full). Item Receipt, Bills, and Vendors (Edit).
Order, receive, bill, and vendor in one role: Critical in our ruleset (SOD-P2P-0004).
*Source: Oracle Standard Roles Permissions Table*

**Slide 6: Global permissions**
Set on the employee record. Apply to every role. Take precedence when levels differ. Oracle advises against the feature. A role-only review never sees them.

**Slide 7: Other side doors**
Administrator holds every permission.
Without Advanced Employee Permissions, editing employees assigns roles.
Integrations and AI connectors act through a role and inherit its problems.

**Slide 8: What to pull**
Every login. Every role per user, with levels. Global permissions. Administrator users. Integration and AI users. Keep how and when you pulled it.
Full article in the comments.

---

**Design notes:** sentence-case titles; slide 5 is the one to make visual (the four permissions as a row, one person icon). No em dashes in any slide text or caption.
