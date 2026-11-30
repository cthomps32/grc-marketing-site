# Article 2 (sensitive access): LinkedIn carousel outline

**Status:** draft 1, 2026-11-26. 8 slides, one idea each, under 30 words of slide text. Rules by name and ranking, ID beside the name.

---

**Slide 1 (cover)**
One NetSuite permission can be a finding on its own.
Sensitive access, with examples from our ruleset.
*Connor Thompson, CIA, CISA, CISSP*

**Slide 2: Two different questions**
SoD: does one person hold two duties that should be split?
Sensitive access: is this one entitlement risky in anyone's hands?
You need both.

**Slide 3: How we rank it**
Critical: one person can cause the harm alone, or seeing the data is the harm.
High: serious, but finishing it needs more access.

**Slide 4: Money**
Create and Maintain Vendor Banking Detail Master Data (Critical, SA-P2P-0002).
Change the account, and the next payment run pays it.

**Slide 5: Access and setup**
Administer Users (Critical, SA-ADM-0001): any role, to anyone.
Set Up and Maintain Workflows (Critical, SA-CFG-0001): one change, approval off for everyone.

**Slide 6: Data**
View and Maintain Employee SSNs and Government IDs (Critical, SA-H2R-0001).
Export Vendor Tax IDs (Critical, SA-GEN-0027): one screen becomes a bulk copy.

**Slide 7: Not everything is Critical**
Use the AI Connector Service (Medium, SA-DEV-0011): it acts within the user's role.
View Audit Trails and System Logs (Low, SA-GEN-0011).

**Slide 8: What to do**
Pull who holds each Critical rule. Remove what isn't needed. Mitigate the rest. Recertify those users more often.
Full article in the comments.

---

**Design notes:** sentence-case titles; slide 4 is the visual one (bank record, arrow to the payment run). No em dashes in slide text or captions.
