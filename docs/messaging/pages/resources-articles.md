```
Page 5b of sitemap.md. Route /resources/articles. Resources dropdown, Learn column (W-0087, W-0111).
Lists the 21 drafts in articles/ by topic (W-0111): the five topics in articles/PLAN.md, each with its four ERP
versions. Titles are each draft's headline in Title Case (W-0042); the one-line summaries are ours, not article
wording. Layout: simple list (W-0116). No graphics (3D paused).
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: Articles | Countersign

Meta description: Articles on ERP access risk from Countersign: access models, sensitive access, controls, mitigating controls, and access reviews for NetSuite, SAP Concur, Fusion, and Business Central.

Layout: simple list (W-0116)

## Hero

# Articles on ERP Access Risk

Articles written for each ERP we map: how it grants access, which single entitlements are risky, the four areas to control, mitigating controls that hold up in testing, and what to test in a user access review.

Written by Connor Thompson, CIA, CISA, CISSP

Button: Book a Demo

Button: Get a Starter Pack

## Access Models

How each ERP grants access: the smallest right, how rights are bundled into roles, how users get them, and the paths that skip the role.

- **How NetSuite Access Works, and Where a Role Review Misses It** (NetSuite, `/resources/articles/netsuite-access-model`): Access belongs to the user: roles, global permissions, employee records, and integration logins all add to it.
- **How SAP Concur Access Works, and Where a Role Review Misses It** (SAP Concur, `/resources/articles/sap-concur-access-model`): One identity across Expense, Request, Invoice, and Travel, where groups, delegates, and approvers decide what a role reaches.
- **How Oracle Fusion Cloud Access Works, and Where a Role Review Misses It** (Oracle Fusion Cloud, `/resources/articles/fusion-cloud-access-model`): Job and abstract roles inherit duty roles and privileges several levels deep, and data security decides which records they reach.
- **How Business Central Access Works, and Where a Permission Set Review Misses It** (Business Central, `/resources/articles/business-central-access-model`): A user's access is their license, every permission set that reaches them, and the company on each assignment.

[LAUNCH CHECK C-0107]

```
Each article: byline "By Connor Thompson, CIA, CISA, CISSP" on its own page; publish date [TBD] in this file only,
never on the canvas (W-0118, 2A). On the canvas only the NetSuite Access Model title links; on the built site each
article has its own page at the route shown (W-0112). Each article ships only after Connor's edit, the voice and
anti-slop pass, and the final fact check (articles/PLAN.md, Process).
```

## Why Sensitive Access Matters

Why some single entitlements are risky on their own, with examples from each ruleset by rule name and ranking.

- **Why One NetSuite Permission Can Be a Finding on Its Own** (NetSuite, `/resources/articles/netsuite-sensitive-access`): How a single permission earns its ranking, starting with who can change vendor bank details.
- **Why One SAP Concur Role Can Be a Finding on Its Own** (SAP Concur, `/resources/articles/sap-concur-sensitive-access`): How one role, such as Reimbursement Manager, can reach both the funding accounts and the payment itself.
- **Why One Oracle Fusion Cloud Privilege Can Be a Finding on Its Own** (Oracle Fusion Cloud, `/resources/articles/fusion-cloud-sensitive-access`): How one privilege can set up an ad hoc payee and pay it from a company bank account.
- **Why One Business Central Permission Can Be a Finding on Its Own** (Business Central, `/resources/articles/business-central-sensitive-access`): How one permission on the payment file setup can change where every payment it formats is sent.

[LAUNCH CHECK C-0108]

## The Five Key Areas to Control

Master data, high-risk configuration, customization and development, high-risk transactions, and sensitive data, with examples from each ERP.

- **The Five Key Areas of NetSuite Access to Control** (NetSuite, `/resources/articles/netsuite-four-areas`): Why a journal approval test can pass all year while one accounting preference could have switched it off.
- **The Five Key Areas of SAP Concur Access to Control** (SAP Concur, `/resources/articles/sap-concur-four-areas`): Why a clean expense approval test can miss who is able to make someone an approver or raise a limit.
- **The Five Key Areas of Oracle Fusion Cloud Access to Control** (Oracle Fusion Cloud, `/resources/articles/fusion-cloud-four-areas`): Why a clean invoice approval test can miss who is able to change the approval rules.
- **The Five Key Areas of Business Central Access to Control** (Business Central, `/resources/articles/business-central-four-areas`): Why a clean journal approval test can miss a posting date window set wider than the company's.

[LAUNCH CHECK C-0109]

## Mitigating Controls for SoD Conflicts

When a conflict can't be removed: system versus manual mitigation, and what holds up in testing.

- **Mitigating SoD Conflicts in NetSuite: What Holds Up in Testing** (NetSuite, `/resources/articles/netsuite-mitigating-controls`): System versus manual mitigation, and why a reviewer who can edit vendor bank details breaks the control.
- **Mitigating SoD Conflicts in SAP Concur: What Holds Up in Testing** (SAP Concur, `/resources/articles/sap-concur-mitigating-controls`): System versus manual mitigation, and why a reviewer who also approves, or acts as a delegate, breaks the control.
- **Mitigating SoD Conflicts in Oracle Fusion Cloud: What Holds Up in Testing** (Oracle Fusion Cloud, `/resources/articles/fusion-cloud-mitigating-controls`): System versus manual mitigation, and why auditing has to be on all year for a bank change review to count.
- **Mitigating SoD Conflicts in Business Central: What Holds Up in Testing** (Business Central, `/resources/articles/business-central-mitigating-controls`): System versus manual mitigation, and why the change log has to cover vendor bank accounts all year.

[LAUNCH CHECK C-0110]

## What to Test in a User Access Review

What a thorough review checks, at the level each ERP grants access, not just the role name.

- **What to Test in a NetSuite User Access Review** (NetSuite, `/resources/articles/netsuite-access-reviews`): The full population, every permission and access level behind each role, and a list the reviewer can read.
- **What to Test in an SAP Concur User Access Review** (SAP Concur, `/resources/articles/sap-concur-access-reviews`): Roles, plus who each person approves for, who their delegates are, and which groups their roles reach.
- **What to Test in an Oracle Fusion Cloud User Access Review** (Oracle Fusion Cloud, `/resources/articles/fusion-cloud-access-reviews`): The duty roles and privileges inside each role, not just its name, and a list the reviewer can read.
- **What to Test in a Business Central User Access Review** (Business Central, `/resources/articles/business-central-access-reviews`): The objects inside each permission set, not just its name, and a list the reviewer can read.

[LAUNCH CHECK C-0111]

## SOX Access Testing

What testers ask when they test ERP user access and SoD, and where those tests most often fail.

- **SOX Access Testing for ERP Systems: What Testers Ask, and What Fails** (Every ERP, `/resources/articles/sox-access-testing`): The population, rules that explain themselves, testing at the entitlement level, covered conflicts, and reviews a tester can rely on.

[LAUNCH CHECK C-0112]

## Close

## See These Risks in Your Own Reports

In a 30-minute demo, we show you the software on test data and how the risks in the articles above appear as findings.

Button: Book a Demo
