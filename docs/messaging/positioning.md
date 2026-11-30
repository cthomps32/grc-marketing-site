# Positioning

**Purpose:** who the marketing site speaks to, the problem it names, the one-line value statement, and how we differ from the four vendors buyers will compare us with. Every page's copy starts from this file. It is an internal working doc: nothing here is published as written.

**Status:** Phase 2 draft, written 2026-11-24 with Connor away; Connor's answers applied 2026-11-25 (W-0023). The site is written as the launch site, with the full tool built (Q-08 B). **Name:** Countersign is the placeholder name (W-0001); copy uses it until the trademark search lands (WEB-002).

---

## 1. Who the site is for

**Company profile (Connor, 2026-11-25):** every buyer below, at public companies, companies preparing for an IPO, enterprises and mid-market companies with a SOX program. Countersign is built to be an enterprise tool for the long run, and we may niche down once we see who buys. So the copy names the job (SOX, ITGC testing, access cleanup) and never a company size.

| Role | What they own | What they need from us | What they check before booking |
|---|---|---|---|
| Chief audit executive, internal audit director | The audit plan and the ITGC scope | A ruleset they can test against, with reasoning they can defend to the audit committee | Who built the rules, and how |
| IT audit manager or senior | Testing user access and SoD controls | Rules mapped to the entitlement, not the role name, so a finding traces to the access that caused it | The method page and the rule sample |
| SOX program or compliance manager | Control evidence and remediation tracking | A report each quarter that reads the same way, with every conflict's reason written down | Release notes, how updates are handled |
| CISO, IAM or security lead | Least privilege and access risk across systems | Sensitive access rules for admin, setup and data export rights, not only finance conflicts | The security page, how customer data is handled |
| Controller, CAO, ERP or finance systems owner | Role design and fixing what the review finds | A clear reason per conflict, so the fix is a role change and not an argument | The rule sample |
| External auditors (they influence, they don't buy) | Accepting or rejecting the evidence | Rules and rankings they can read and test | Methodology. We have not validated with any auditor yet (PRD-023), so the site never says auditors accept our evidence. |

**Who it is not for, today:** companies on SAP ECC or S/4HANA (not mapped); companies that want provisioning, access requests or privileged access management in the same tool (we don't build those); vendors' security reviews that require a SOC 2 report before any call (we don't have one yet, see `proof-inventory.md`).

## 2. The problem, in the buyer's words

1. **The ERP won't flag conflicts on its own.** NetSuite's own role and permission model doesn't flag SoD conflicts, so someone has to define the rules first. ([Netwrix](https://netwrix.com/en/resources/blog/separation-of-duties-access-controls/))
2. **Building a ruleset from scratch is slow and political.** Audit firms describe it as workshops with process owners and application admins, plus agreeing on rankings that mean the same in AP as in AR. ([Protiviti](https://tcblog.protiviti.com/2021/03/04/establishing-a-segregation-of-duties-ruleset-for-erp-applications/), [Crowe](https://www.crowe.com/id/insights/reducing-fraud-and-errors-with-erp-segregation-of-duties))
3. **Packaged rulesets produce noise.** The large vendors now sell against false positives and "millions of SoD violations" in their own headlines, which tells us buyers feel it. ([Pathlock module brief](https://web-files.pathlock.com/wp-content/uploads/2025/07/Access-Risk-Analysis-Module-Brief.pdf), [SafePaaS policy manager](https://www.safepaas.com/products/policy-manager/))
4. **The reasoning is missing.** A report shows that two kinds of access conflict, not why they conflict or why it's ranked High. Auditors and control owners then rebuild that reasoning themselves.
5. **Vendor releases move the entitlements.** Each ERP release adds and renames entitlements, so a ruleset needs a version tied to the release it covers. Even content vendors say rules need updating after each patch. ([ERP Risk Advisors](https://www.erpra.net/))

**The enemy (one per page at most):** the black-box ruleset. A list of conflicts nobody on the audit team can explain.

## 3. Value statement

**Primary (chosen by Connor, Q-02 A):**

> SoD and sensitive access rules for NetSuite and other ERPs, mapped to the individual entitlement, with the reason for every rule and every ranking written down.

**Alternates:**

1. **Auditor-led:** Access risk rules for ERP systems, built and signed off by a certified internal auditor (CIA, CISSP), and documented rule by rule.
2. **Method-led:** We map every entitlement in your ERP to the access risks your auditors test, and we publish how we do it.
3. **Proof-led:** NetSuite's ruleset is finished and approved by a Certified Internal Auditor, and every rule carries its entitlements, ranking and reasoning. Ruleset counts live on each system's datasheet, not the site's pages (Connor, 2026-11-27, W-0125).

The proof-led line no longer carries counts (W-0125); the home sub-line is "Every finding traces to the exact user, role and entitlement behind it, with its risk ranking and reason written down for management and auditors" (Connor, W-0069). The primary line stays the sales one-liner; the home meta description is now NetSuite-free (W-0069). Buyer pain points behind the home page: `buyer-research.md`.

## 4. How we differ

Researched 2026-11-24 from each vendor's current site. Their figures are as they publish them; we have not checked them. **The public site never names a competitor (Connor, Q-03 A).** This table is for sales conversations and for writing copy that stands apart, never for a comparison page.

| | Pathlock | SafePaaS | ERP Risk Advisors (ERPRA) | Delinea Fastpath |
|---|---|---|---|---|
| **What they lead with** | "Audit-ready" identity and access governance, called AI-native, for human and non-human identities across ERPs ([home](https://www.pathlock.com/)) | One governance platform for identity, compliance automation and enterprise risk, with ITGC and ITAC controls and AI agent governance ([home](https://safepaas.com/)) | ERP Armor, a suite of rules content, assessments, managed services, licensing analysis and training ([home](https://www.erpra.net/)) | Controlling SoD risk down to the lowest permission, within and across applications ([product](https://delinea.com/products/fastpath-access-control)) |
| **Product shape** | Full suite: provisioning, access reviews, SoD, elevated access, controls monitoring, ERP cybersecurity; 150+ prebuilt connectors | Modular platform; 25+ native connectors and 250+ applications governed | Content and services; its Rules subscription works with any GRC or PAM tool | Part of Delinea's identity security platform; 50+ native ERP and HCM integrations; predefined rulesets ([governance](https://delinea.com/products/fastpath-access-governance)) |
| **Proof they show** | 1,400+ customers on the home page (other pages say 1,300 and 2,500+); logos such as Chevron, Siemens, Microsoft; Gartner and KuppingerCole | 250+ customers, 9.5M ERP users governed; some page metrics labeled illustrative | 20+ or 25+ ERP systems (the page gives both); named customer testimonials; unsourced 50% savings | Logos such as Alcoa, Intuit, Deloitte; a 75% time saving from its own ROI study |
| **Pricing shown** | None, demo led | None. Its SAP Store listing names a 5-year minimum contract ([SAP Store](https://www.sap.com/hk/products/financial-management/partners/safepaas-inc-accesspaas.html)) | None. Positions on cost against Big 4 work; a reseller page mentions fixed-scope assessments in as little as seven days ([Carahsoft](https://www.carahsoft.com/erp-risk-advisors/solutions)) | Contact for pricing |
| **Where we differ** | Narrow on purpose: SoD, sensitive access and access reviews for ERPs, with every rule's reasoning visible before you buy | Specific counts and a published method, in place of platform breadth | Content and software from one team, with 20 consulting hours in every plan (a third-party profile says ERPRA aims for zero consulting hours: [Bouncewatch](https://www.bouncewatch.com/explore/startup/erp-risk-advisors)) | Business Central is in progress for us and is Fastpath's home ground (Dynamics); lead there with the reasoning, never with breadth |
| **What we must not claim against them** | Breadth, connectors, customer count, analyst standing | Platform scope, ITAC, AI | Number of systems, years in business, training library | Integrations, cross-application SoD |

**ERPRA (Connor, Q-04, 2026-11-25):** the site never mentions ERPRA, and it's fine to study what ERPRA does, like any competitor, to make our marketing stand apart. Nothing on the site repeats ERPRA's wording or structure.

**Scope over time (Connor, 2026-11-25, W-0044):** the tool is meant to read any ERP in the long run. The site says so in one fixed line (W-0046) next to the ERP Systems page as its proof, and NetSuite stays the worked example because its ruleset is finished. Never a count of systems covered.

**Our position, one paragraph:** the big platforms win on breadth and logos, and we can't. We win on being checkable, and on reports management can act on. A buyer can read our rules before the first call: which entitlements each rule covers and why it's ranked the way it is. The rulesets are built and signed off by a certified internal auditor, versioned to each vendor release, and shipped with the software that runs them, plus consulting hours to fit them to your roles.

## 5. Message pillars

Each pillar has its proof in `proof-inventory.md` (IDs in brackets). A pillar with no proof on the page doesn't go on the page.

1. **Mapped to the entitlement.** Rules point at the exact entitlements (NetSuite's permissions), not role names. (P-01, P-02, P-03)
2. **Every rule explained.** Each rule carries its reasoning and ranking; open questions are listed, not hidden. (P-04, P-05, P-06)
3. **Built and signed off by an auditor.** A CIA and CISSP built the method and approved the release. (P-07, P-08)
4. **Versioned to the vendor's release.** Each ruleset names the release it covers and gets release notes. (P-09, P-10)
5. **Content, software and hours together.** One annual contract with the ruleset, every release and 20 consulting hours (pricing page, placeholder plans W-0026).

## 6. Voice

```
Voice: technical-dry with proof (Taste copy-registers.md 2), borrowing facts-only (1) for About and Security
Pairs: exact, not cold; sure, not loud
Person: "we" for the work, "you" for what the buyer gets; the ruleset is the subject in feature lines
Sentences: mostly 8 to 18 words; one longer one a section where it explains
Humour: none, except a dry line in the 404 and form errors
House words: ruleset, rule, SoD conflict, sensitive access rule, entitlement, access level, ranking, reasoning, release, release notes
Never: AI-native, platform, unified, seamless, robust, best-in-class, honest, simply; a customer count; a logo; a stat we can't source
```

**Words we use the same way every time:** "entitlement" for the smallest right an ERP grants in general and ruleset talk (W-0071); on a page about one system, that system's own word: NetSuite and Business Central "permission", Fusion Cloud "privilege", SAP Concur keeps "entitlement" (Connor, 2026-11-27, W-0126); "sensitive access risk" when talking about findings (W-0124); "principle of least privilege" for the security principle; approvers are "responsible for" the users or roles they review, never "own" them; "SoD conflict" (not violation, not toxic combination); "sensitive access rule" (not critical access); "ranking" with the four values Critical, High, Medium, Low; "ruleset" for a system's full set of rules; "release" for a ruleset version and "system release" for the vendor's.

## 7. Sources

Every link above was read on 2026-11-24. Vendor figures are the vendors' own.

- Pathlock: [home](https://www.pathlock.com/), [compliance-centric identity governance](https://pathlock.com/compliance-centric-identity-governance/), [Access Risk Analysis brief](https://web-files.pathlock.com/wp-content/uploads/2025/07/Access-Risk-Analysis-Module-Brief.pdf)
- SafePaaS: [home](https://safepaas.com/), [policy manager](https://www.safepaas.com/products/policy-manager/), [SAP Store listing](https://www.sap.com/hk/products/financial-management/partners/safepaas-inc-accesspaas.html)
- ERP Risk Advisors: [home](https://www.erpra.net/), [Carahsoft solutions page](https://www.carahsoft.com/erp-risk-advisors/solutions), [Bouncewatch profile](https://www.bouncewatch.com/explore/startup/erp-risk-advisors), [CB Insights](https://www.cbinsights.com/compare/erp-risk-advisors-vs-schellman-company)
- Delinea Fastpath: [Access Control](https://delinea.com/products/fastpath-access-control), [Application Access Governance](https://delinea.com/products/fastpath-access-governance)
- Problem framing: [Netwrix on NetSuite SoD](https://netwrix.com/en/resources/blog/separation-of-duties-access-controls/), [Protiviti on SoD rulesets](https://tcblog.protiviti.com/2021/03/04/establishing-a-segregation-of-duties-ruleset-for-erp-applications/), [Crowe on ERP SoD](https://www.crowe.com/id/insights/reducing-fraud-and-errors-with-erp-segregation-of-duties)
