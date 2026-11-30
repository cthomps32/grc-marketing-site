# Voice Samples

**Purpose:** Connor's own published writing, kept as source material for the voice skill. These are samples to learn from, never text to reuse on the Countersign site (see the ownership note below).

## Sample 1: "NetSuite: Identifying Sensitive Access Risk"

- **Where:** ERP Risk Advisors blog, https://www.erpra.net/netsuite-identifying-sensitive-access-risks/, byline Connor Thompson, February 17, 2026.
- **LinkedIn:** shared as a 3-page document post to the NetSuite User Group (1,067 impressions) and the NetSuite GRC group (52 impressions). Post text: "Failing to properly manage sensitive access risks puts your NetSuite environment at risk..."
- **Ownership note:** this article sits on a competitor's site. positioning.md says nothing on our site repeats ERPRA's wording or structure, and ERPRA may own the text. Our articles are written fresh.

### Text (as published)

Sensitive Permissions and Why They Matter

Not all permissions in NetSuite are created equal. Some expose your organization to elevated fraud, financial reporting, operational, data security, and compliance risks (often referred to as Sensitive Access or Privileged Access). The challenge for security and audit teams is figuring out how to identify those high-risk capabilities quickly and objectively before they become audit issues or, worse, entry points for fraud or data leaks.

Key Areas Where NetSuite Sensitive Access Risks Exist

So, where should you look first? NetSuite sensitive access risks usually cluster around:

- High-Risk Transactions: Permissions that allow users to create, post, or approve financially significant transactions (e.g., journal entries, vendor invoices, customer refunds, payments). These can directly affect the integrity of financial reporting if misused.
- High-Risk Settings & Configurations: Access to maintain or change system settings that control financial processes (e.g., workflows, tax rules, accounting preferences, the Enable Features page). Misconfiguration can open the door to fraud or reporting errors.
- Master Data Record Maintenance: Ability to create or modify key records such as vendors, customers, suppliers, bank accounts, or chart of accounts. These activities are highly sensitive because they define the baseline for financial transactions.
- Access to Sensitive Data: Permissions granting visibility into or extraction of sensitive personal, financial, or operational data (e.g., payroll, PII, bank account numbers). Improper access can create compliance issues (SOX, GDPR, HIPAA).
- Access to Maintain Integrations: Ability to configure or modify integrations, APIs, or file transfers. These can be used to bypass application-level workflows and inject or extract unmonitored data, creating both fraud and data-leakage risks.
- Approval Overrides & Delegations: Rights to override, reassign, or impersonate approvals. These weaken the effectiveness of workflow-based controls and can allow unauthorized transactions to proceed.
- System & Role Administration: Access to create or modify roles, assign permissions, or provision/deprovision users. This is among the highest-risk activities because it enables escalation of privileges and circumvention of access controls.
- Customizations & Code Deployment: Rights to create or deploy scripts, workflows, or custom code (e.g., SuiteScripts, extensions, reports). These can alter business logic, override segregation-of-duties controls, or manipulate data visibility.

Compliance Alignment

From a compliance standpoint, identifying NetSuite sensitive access risks is directly relevant to SOX 404, ISO 27001, and NIST access control requirements. Each of these frameworks emphasize the need for strong access governance. Without them, unless mitigating controls are exceptionally robust, you are pretty much asking for your ERP system to be exploited either maliciously or inadvertently.

Discovery Approach

How do you find these risks in a sea of roles and permissions? You could try to manually sift through standard user and role reports from your ERP system, but that approach is painful and unreliable. Manual reviews mean staring at spreadsheets full of technical permissions that you may or may not have a clear understanding of their functional abilities and implications they have on business risk. It's easy to miss high-risk entitlements buried in roles you wouldn't expect, especially when the naming conventions or descriptions aren't intuitive, or when sensitive access is spread across multiple roles assigned to a single user.

Even if you do successfully identify most of the risky access points, the next major challenge is governance. Questions like who actually owns each role, which users should retain specific permissions, and how accountability should be enforced between business and IT, can quickly become messy without a structured approach. This is why many organizations rely on specialized sensitive access and SoD reporting tools, not only to surface the risks that require attention, but also to provide clarity around ownership and decision-making. With the right governance framework in place, supported by either internal resources or external expertise, organizations can establish clear accountability, streamline reviews, and maintain control over access in a sustainable way.

Controls & Recommendations

(Manual approach versus an automated approach with a ruleset. Omitted here: it promotes ERPRA's product.)

Closing

NetSuite sensitive access risk management isn't a "set it and forget it" exercise. New permissions are added in NetSuite every release cycle, and risk evolves with them. Employees come and employees go. New roles are created, and additional access is provisioned. Continuous monitoring, regular updates to SA and SoD rulesets, and formal governance is essential. That's how you keep your environment clean, your audits smooth, and your compliance story strong.

(The published version used em dashes in three places; they are replaced with parentheses and commas above.)

## Sample 2: standard roles article (missing)

LinkedIn 4-page document post, about a year old: "why Standard / Out-of-the-Box Roles may not always be the best approach..." The document text can't be read from the post. Connor to paste it or share the file. (Sample 3 covers the same ground.)

## Samples 3 to 5: ERPRA-branded document posts (read from screenshots)

All three were LinkedIn document posts on ERP Risk Advisors letterhead, about a year old. Same ownership note as sample 1. Text below is partial, transcribed from screenshots, so small wording errors are possible.

| # | Title | Group, impressions |
|---|---|---|
| 3 | Why Role Customization is Vital | NetSuite GRC group, 33 |
| 4 | Leveraging NetSuite's System Notes Audit Trail Functionality | NetSuite User Group, 1,234 |
| 5 | Mitigating Security Risks in NetSuite's Vendor Master Data | NetSuite User Group, 1,805 |

### Sample 3 excerpts: Why Role Customization is Vital

In NetSuite, standard roles present significant challenges related to sensitive access risks and segregation of duties (SoD) conflicts as they have many permissions that are not appropriate for that role.

Many modules only have one standard role which does not allow for the assignment of secure roles to users. For example, standard roles such as the Accounts Payable (A/P) Clerk, Buyer, and Accounts Receivable (A/R) Clerk, are overprovisioned and assigned a broad range of permissions across modules they should not have access to. Over provisioned roles lead to excessive access risks and segregation of duties conflicts which may not be managed through mitigating controls. Poor role design results in an increase of compliance, cyber security, fraud, financial reporting, data security, and operational risks.

For instance, the standard Buyer role not only has access to create and maintain purchase orders but also has access to enter goods receipts, maintain vendor master data, and enter AP invoices. The Buyer role provides users with complete access over the procure-to-pay cycle, which poses a significant fraud risk.

As you can see from these two examples, role customization is essential. If standard roles are leveraged, more manual controls are necessary than would be if you customized roles.

Manual mitigating controls that would likely have to be implemented might include automated alerts or an employee periodically pulling a population of transactions and master data audit trails to verify the completeness and accuracy of such data. For example, pulling a population of inserts, updates, and deletes related to vendor master data to verify there were no unauthorized changes to supplier master data by someone with the intent to commit fraud.

Fortunately, NetSuite has strong system generated audit trails which can be leveraged to monitor user activities. However, IT dependent manual controls, such as periodic reconciliations and supervisory reviews are not ideal because they increase the work management must do to have an effective control environment and will ultimately increase the cost of your audit.

Although these mitigating controls can help reduce the effects of poor role design, they will lead to greater expenses and a higher risk of fraud and errors than if well-designed, customized roles were implemented.

### Sample 4 excerpts: System Notes audit trail

NetSuite's System Notes feature provides a vital audit trail for changes made to records within the ERP system, ensuring comprehensive visibility into the modifications of both standard and custom records. ... It records the type of change, specific fields altered, old and new values, and the context (whether made through the interface, CSV upload, web service, or script).

The immutability of NetSuite's System Notes audit trail is a cornerstone of its reliability and integrity. ... Management and auditors can rely on a comprehensive audit trail for any records since System Notes remain active and cannot be disabled.

Examples: 1. Compliance and testing the operational effectiveness of controls (for example, when testing a customer credit limit control, confirm that authorized users made updates exceeding the set threshold). 2. Performance of lookback procedures (forensic or retrospective audits).

### Sample 5 excerpts: Vendor master data

Managing vendor master data in NetSuite comes with its own set of challenges, especially when compared to other ERP systems who clearly separate entry and approval security objects. NetSuite doesn't inherently have this segregation built into its standard functionality and permissions.

In NetSuite, there is no built-in separation between entry and approval permissions for vendor master data. Instead, vendor data management is governed by a single permission called "Vendors," meaning the same users who can create or edit vendor records can also approve changes.

To mitigate this risk, it is essential for organizations to implement an approval workflow using tools like SuiteFlow. ...

For example, if a malicious actor gains access to create or edit vendor records, they could manipulate banking details to divert payments to a fraudulent account. It's a classic fraud scheme and it can wreak havoc on financial operations. Even beyond fraud, keeping inaccurate or outdated vendor information can slow down payments, frustrate business relationships, and potentially lead to compliance headaches.

To stay ahead of these risks, businesses need to take vendor data management seriously. It's not just about limiting who can view or edit records, it's about enforcing workflows that ensure every change is carefully reviewed and approved.

### What these posts tell us

- The two most viewed posts (vendor master 1,805, System Notes 1,234) were narrow, practical NetSuite topics in the NetSuite User Group. Specific beats general.
- Sample 3 is a ready-made seed for topic 4 (mitigating controls) and topic 1 (access model), but it gets rewritten, not reused.
- Fact to recheck before reuse: sample 4 says System Notes can't be disabled. Oracle's help describes a "Log System Notes on Update Only" preference that stops notes on record creation, so the claim needs softening.

## Voice notes (samples 1, 3, 4, and 5)

**Two registers show up:** the 2026 piece (sample 1) is conversational, with questions, "you", and blunt lines. The older pieces (3 to 5) are more formal report style, with "it is essential", "comprehensive", and "cornerstone". Target the sample 1 voice, plus the concrete examples from the older pieces (the Buyer role covering all of procure to pay, banking details redirected to a fraudulent account).

**Also from 3 to 5:** "For instance" and "For example" right after a claim; plain cause and effect ("which poses a significant fraud risk"); a cost argument aimed at management ("will ultimately increase the cost of your audit"); an occasional idiom ("wreak havoc", "compliance headaches").

**Keep:**
- Opens a section with a plain question, then answers it ("So, where should you look first?", "How do you find these risks in a sea of roles and permissions?").
- Talks to the reader as "you" and names the pain directly ("painful and unreliable", "staring at spreadsheets").
- Casual, blunt lines in a technical piece ("you are pretty much asking for your ERP system to be exploited").
- Short, punchy sentences in a row at the close ("Employees come and employees go.").
- Concrete examples in parentheses (journal entries, vendor invoices, refunds, payments).
- Practitioner judgment on order of work: sensitive access matters, not only SoD.

**Tighten when editing:**
- Long sentences with stacked clauses (the "Manual reviews mean..." sentence).
- Grammar slips: "Each of these frameworks emphasize", "formal governance is essential" after a plural list.
- Stock phrases that read as filler or AI-like: "Not all X are created equal", "set it and forget it", "open the door to", the closing three-part line.
- Words our house style bans: robust, toxic access.
- Em dashes: none in our copy.
