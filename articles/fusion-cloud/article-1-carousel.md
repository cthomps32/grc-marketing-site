# Fusion Cloud article 1 (access model): LinkedIn carousel outline

**Status:** draft 1, 2026-11-26. 8 slides, under 30 words each. Rules by name and ranking, ID beside the name.

---

**Slide 1 (cover)**
How Oracle Fusion Cloud access works.
And where a role review misses it.
*Connor Thompson, CIA, CISA, CISSP*

**Slide 2: Roles all the way down**
Job and abstract roles inherit duty roles, which hold the privileges. Real access is the whole tree.

**Slide 3: No levels**
A user holds a privilege or doesn't. The action is in its name: Create Supplier, View Supplier.

**Slide 4: Which records**
Data access by business unit, ledger, and data access set. Auto-created data access sets grant full read and write.

**Slide 5: Copies everywhere**
ORA_ roles can't be edited, only copied. Copies drift. Match on privileges, never role names.

**Slide 6: All roles at once**
No role switching. Supplier bank accounts plus payment runs: Critical (SOD-P2P-0002).

**Slide 7: Access that moves by itself**
Role mappings give and remove roles as HR data changes. Set Up and Maintain Role Provisioning Rules (Critical, SA-ADM-0017).

**Slide 8: What to pull**
Users and roles, expanded. Data access. Role mappings. Security Console admins. The User and Role Access Audit Report.
Full article in the comments.

---

**Design notes:** slide 2 as a small role tree. No em dashes in slide text or captions.
