```
Page 5c of sitemap.md. Route /resources/erp-access-guides. Resources dropdown, Learn column (W-0087, W-0111).
Each ERP's five articles grouped under one tab (W-0111), layout D (W-0116). The tab can't be picked from a link on the
canvas; on the built site each ERP page's "See the <ERP> Guides" link opens this page at that ERP's tab
(#netsuite and so on). The access lines summarize each ERP page's access model row. On the canvas only the NetSuite
Access Model title links (W-0118). No graphics (3D paused). W-0134: each tab leads with one downloadable PDF access
model guide for that ERP, built from its topic 1 article and the ruleset Access Model tab in a customer-facing
structure (built W-0139, `assets/access-guides/`, source in `_tools/access-guides/`) [CONFIRM Connor's read of each PDF]; the
articles stay listed under it. On the built site each link downloads its PDF.
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: ERP Access Guides | Countersign

Meta description: A downloadable access model guide for each ERP Countersign maps: NetSuite, SAP Concur, Oracle Fusion Cloud, and Business Central, plus the articles for each.

Layout: D, topic explorer (W-0116)

## Hero

# ERP Access Guides

One downloadable guide for each ERP we map that breaks down how it grants access, written for that ERP's own access model, with our articles on what to control and what to test in a user access review.

Button: Book a Demo

Button: Get a Starter Pack

## Pick Your ERP

```
Each row is one tab and its panel (layout D). The built site keeps every panel's text in the page.
```

## NetSuite

NetSuite grants access through permissions at View, Create, Edit, or Full, bundled into roles a user can switch between.

Link: Download the NetSuite Access Guide (PDF)

Link: See the NetSuite Page

### NetSuite Articles

- **How NetSuite Access Works, and Where a Role Review Misses It** (NetSuite, `/resources/articles/netsuite-access-model`): Access belongs to the user: roles, global permissions, employee records, and integration logins all add to it.
- **Why One NetSuite Permission Can Be a Finding on Its Own** (NetSuite, `/resources/articles/netsuite-sensitive-access`): How a single permission earns its ranking, starting with who can change vendor bank details.
- **The Five Key Areas of NetSuite Access to Control** (NetSuite, `/resources/articles/netsuite-four-areas`): Why a journal approval test can pass all year while one accounting preference could have switched it off.
- **Mitigating SoD Conflicts in NetSuite: What Holds Up in Testing** (NetSuite, `/resources/articles/netsuite-mitigating-controls`): System versus manual mitigation, and why a reviewer who can edit vendor bank details breaks the control.
- **What to Test in a NetSuite User Access Review** (NetSuite, `/resources/articles/netsuite-access-reviews`): The full population, every permission and access level behind each role, and a list the reviewer can read.

```
The NetSuite guides cite the NetSuite Standard Ruleset v1.0, signed off (P-01). Each guide still ships only after Connor's edit and the final fact check.
```

## SAP Concur

SAP Concur grants access through roles SAP defines, scoped by groups and extended by delegates, proxies, and approver assignments.

Link: Download the SAP Concur Access Guide (PDF)

Link: See the SAP Concur Page

### SAP Concur Articles

- **How SAP Concur Access Works, and Where a Role Review Misses It** (SAP Concur, `/resources/articles/sap-concur-access-model`): One identity across Expense, Request, Invoice, and Travel, where groups, delegates, and approvers decide what a role reaches.
- **Why One SAP Concur Role Can Be a Finding on Its Own** (SAP Concur, `/resources/articles/sap-concur-sensitive-access`): How one role, such as Reimbursement Manager, can reach both the funding accounts and the payment itself.
- **The Five Key Areas of SAP Concur Access to Control** (SAP Concur, `/resources/articles/sap-concur-four-areas`): Why a clean expense approval test can miss who is able to make someone an approver or raise a limit.
- **Mitigating SoD Conflicts in SAP Concur: What Holds Up in Testing** (SAP Concur, `/resources/articles/sap-concur-mitigating-controls`): System versus manual mitigation, and why a reviewer who also approves, or acts as a delegate, breaks the control.
- **What to Test in an SAP Concur User Access Review** (SAP Concur, `/resources/articles/sap-concur-access-reviews`): Roles, plus who each person approves for, who their delegates are, and which groups their roles reach.

[LAUNCH CHECK C-0113]

```
These guides cite this ERP's v1.0 ruleset, so they publish only once it is signed off (launch gate, ERP pages).
```

## Oracle Fusion Cloud

Oracle Fusion Cloud grants access through job and abstract roles that inherit duty roles and privileges, limited by data security.

Link: Download the Oracle Fusion Cloud Access Guide (PDF)

Link: See the Fusion Cloud Page

### Oracle Fusion Cloud Articles

- **How Oracle Fusion Cloud Access Works, and Where a Role Review Misses It** (Oracle Fusion Cloud, `/resources/articles/fusion-cloud-access-model`): Job and abstract roles inherit duty roles and privileges several levels deep, and data security decides which records they reach.
- **Why One Oracle Fusion Cloud Privilege Can Be a Finding on Its Own** (Oracle Fusion Cloud, `/resources/articles/fusion-cloud-sensitive-access`): How one privilege can set up an ad hoc payee and pay it from a company bank account.
- **The Five Key Areas of Oracle Fusion Cloud Access to Control** (Oracle Fusion Cloud, `/resources/articles/fusion-cloud-four-areas`): Why a clean invoice approval test can miss who is able to change the approval rules.
- **Mitigating SoD Conflicts in Oracle Fusion Cloud: What Holds Up in Testing** (Oracle Fusion Cloud, `/resources/articles/fusion-cloud-mitigating-controls`): System versus manual mitigation, and why auditing has to be on all year for a bank change review to count.
- **What to Test in an Oracle Fusion Cloud User Access Review** (Oracle Fusion Cloud, `/resources/articles/fusion-cloud-access-reviews`): The duty roles and privileges inside each role, not just its name, and a list the reviewer can read.

[LAUNCH CHECK C-0114]

```
These guides cite this ERP's v1.0 ruleset, so they publish only once it is signed off (launch gate, ERP pages).
```

## Business Central

Business Central grants access through permission sets on objects and actions, capped by the user's license and scoped by company.

Link: Download the Business Central Access Guide (PDF)

Link: See the Business Central Page

### Business Central Articles

- **How Business Central Access Works, and Where a Permission Set Review Misses It** (Business Central, `/resources/articles/business-central-access-model`): A user's access is their license, every permission set that reaches them, and the company on each assignment.
- **Why One Business Central Permission Can Be a Finding on Its Own** (Business Central, `/resources/articles/business-central-sensitive-access`): How one permission on the payment file setup can change where every payment it formats is sent.
- **The Five Key Areas of Business Central Access to Control** (Business Central, `/resources/articles/business-central-four-areas`): Why a clean journal approval test can miss a posting date window set wider than the company's.
- **Mitigating SoD Conflicts in Business Central: What Holds Up in Testing** (Business Central, `/resources/articles/business-central-mitigating-controls`): System versus manual mitigation, and why the change log has to cover vendor bank accounts all year.
- **What to Test in a Business Central User Access Review** (Business Central, `/resources/articles/business-central-access-reviews`): The objects inside each permission set, not just its name, and a list the reviewer can read.

[LAUNCH CHECK C-0115]

```
These guides cite this ERP's v1.0 ruleset, so they publish only once it is signed off (launch gate, ERP pages).
```

## Close

## See Your ERP's Findings in a 30-Minute Demo

We show you the software in a demo environment built on made-up data for your ERP, learn where access risk hurts most for your team, and explain how we'd help.

Button: Book a Demo
