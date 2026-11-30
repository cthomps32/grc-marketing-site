# SAP Concur article 1 (access model): LinkedIn carousel outline

**Status:** draft 1, 2026-11-26. 8 slides, under 30 words each. Rules by name and ranking, ID beside the name.

---

**Slide 1 (cover)**
How SAP Concur access works.
And where a role review misses it.
*Connor Thompson, CIA, CISA, CISSP*

**Slide 2: Who counts**
Every Concur identity, travel and spend. Entitlements give base roles; every other role adds to them.

**Slide 3: Roles are entitlements**
SAP defines the roles; customers assign them. No levels: the action is in the name (Audit, Read Only, Restricted).

**Slide 4: Roles add up**
No deny role. Invoice Vendor Manager plus Invoice Payment Manager: Critical (SOD-P2P-0001).

**Slide 5: Groups**
Group-aware roles reach their groups. No group means global: the whole company.

**Slide 6: Approvers and delegates**
Managers, authorized approvers, cost object approvers. Delegates inherit an approver's limits.

**Slide 7: Side doors**
Company Administration bundles eleven admin areas: Hold Bundled Administration Areas (Critical, SA-ADM-0013). Proxy logon acts as others.

**Slide 8: What to pull**
Every role and checkbox. Groups. Approvers and limits. Delegates and proxies. Admin roles.
Full article in the comments.

---

**Design notes:** sentence-case titles; no em dashes in slide text or captions.
