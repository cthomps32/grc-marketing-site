# Business Central article 1 (access model): LinkedIn carousel outline

**Status:** draft 1, 2026-11-26. 8 slides, under 30 words each. Rules by name and ranking, ID beside the name.

---

**Slide 1 (cover)**
How Business Central access works.
And where a permission set review misses it.
*Connor Thompson, CIA, CISA, CISSP*

**Slide 2: Who counts**
Every user in the Users list: people, app users, and partners' delegated administrators, who show under pseudonymized names.

**Slide 3: The license is the ceiling**
Entitlements turn each license into object permissions. Even SUPER stops at the license.

**Slide 4: Objects and actions**
Read, Insert, Modify, Delete, Execute. Each granted on its own, direct or indirect. Read on vendor bank accounts is Critical (SA-P2P-0002).

**Slide 5: Sets lose their names**
A flat copy keeps the permissions, not the link to Microsoft's set. Match on objects, never set names.

**Slide 6: Everything at once**
Direct, security groups, user groups. No role switching. Vendor bank accounts plus payment files: Critical (SOD-P2P-0002).

**Slide 7: Side doors**
SUPER and wildcard lines. SECURITY. User Setup posting dates that overrule the company's: Critical (SA-CFG-0059).

**Slide 8: What to pull**
Users and licenses. Every set, expanded. Company per assignment. SUPER holders. User Setup.
Full article in the comments.

---

**Design notes:** sentence-case titles; no em dashes in slide text or captions.
