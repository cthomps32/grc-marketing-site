# Why one SAP Concur role can be a finding on its own

**Status:** draft 1, 2026-11-26. Topic 2 of 5 (`articles/PLAN.md`), SAP Concur version. For the Countersign Resources page.
**Facts from:** SAP Concur Standard Ruleset v1.0 (2026.11), `systems/sap-concur/access-model.md`, and `articles/research.md`.

---

The Reimbursement Manager role looks like a payments role for the finance team. It also lets the holder add and change the Expense Pay funding accounts that reimbursements are paid from, and change how payment batches run. One role reaches the company's bank details and the payment itself. No conflict is needed to make it risky.

That's sensitive access: one entitlement that carries real risk by itself, before any SoD conflict comes into it.

## Sensitive access and SoD ask different questions

An SoD conflict asks whether one person holds two duties that should be split, such as approving expense reports and running the reimbursement payments. A sensitive access rule asks whether a single entitlement is risky in anyone's hands without close control. You need both. A user with no conflict can still hold a configuration role that switches off the audit rules every report runs through.

In Concur, each role is the entitlement, so this question is asked role by role. Our SAP Concur ruleset has 108 sensitive access rules alongside its 71 SoD conflicts, covering both the Professional roles and the Standard edition's checkbox permissions. Sixteen of those rules are ranked Critical.

## How a single role earns its ranking

So what makes one role Critical and another Low? In our ruleset, Critical usually means one person could cause the harm alone: send money, grant access, or change the controls every report or invoice relies on. High means the risk is serious but finishing it takes more access, or it's limited to the user's groups. Medium and Low matter for a review but rarely lead to loss on their own.

Concur has no access levels. SAP puts the action in the role's name instead, as with Audit, Read Only, or Restricted twins, so a read-only twin can land in a lower rule than its full version.

## Examples from our ruleset

Money first. Process Expense Reimbursement Payments (Critical, SA-E2R-0027) is the opening example. Process Vendor Payments (Critical, SA-P2P-0006) covers Invoice Payment Manager, which manages Invoice Pay batches, defines the checking and ACH funding accounts, and can import vendor bank details. One holder could redirect a vendor's payment and send it. Create and Maintain Vendor Master Data (Critical, SA-P2P-0001) covers Invoice Vendor Manager, which adds, approves, and changes vendors and, where the invoice group allows it, enters their bank details.

Then access itself. Administer Users (Critical, SA-ADM-0001) covers Role Administrator, which grants roles on the Expense, Invoice, and Request tabs. Hold Bundled Administration Areas (Critical, SA-ADM-0013) covers Company Administration, which opens user and permission administration alongside payment card and approval queue administration. Reset User Passwords (Critical, SA-ADM-0014) covers Password Manager. Set Up and Maintain Single Sign-On (Critical, SA-ADM-0006) covers SSO Manager.

Then configuration. Set Up and Maintain Workflows (Critical, SA-CFG-0001) covers the configuration admin roles, which can change or remove approval steps, audit rules, and policy checks for everything they cover. Set Up and Maintain Expense Approver Limits and Audit Rules (Critical, SA-CFG-0025) covers the Restricted twin. It can't change workflows or policies, but it can make anyone, including the holder, an authorized approver with any limit, or switch off audit rules.

Some High rules round it out. Act as Other Employees in Expense (High, SA-E2R-0015) covers Expense Proxy Logon: the user works as someone else, so reports carry the other employee's name. Administer User Profiles and Delegates (High, SA-ADM-0011) covers Employee Administrator, which can change who approves and who acts as a delegate. Purge Archived Transactions (High, SA-GEN-0003) covers Data Retention Administrator, which holds and purges users.

Lower down, the read-only roles still matter. View User Accounts and Employee Records (High, SA-ADM-0016) covers the read-only administrator roles, because seeing employee records is a privacy question even when nothing changes.

## What to do about it

Start with the Critical rules and work down. For each one:

1. Pull everyone who meets it, combined across every tab, with each role's groups as the scope. A group-aware role with no group reaches the whole company ([SAP](https://developer.concur.com/api-reference/user-provisioning/spend/v4.spend-role-code-definition.html)).
2. Ask whether each person needs it, and remove it where they don't. Removal is the cheapest control there is.
3. For access that stays, name an owner and a mitigating control. Each rule in our ruleset suggests one. For payment roles, that's independent approval of funding account and vendor bank changes, and a review of payment batches by someone without the access.
4. Review the activity. SAP keeps every delegate action in an audit trail ([SAP](https://help.sap.com/docs/sap-concur/delegate-configuration-setup-guide)), so delegate use can be checked, not assumed.
5. Recertify people with Critical access more often than everyone else. Privileged access gets its own, more frequent review ([Zluri](https://zluri.com/blog/itgc-audit)).

When an auditor tests this, expect four questions. Who holds the access? Who approved them having it? What did they do with it? Who checked? Keep the listing, the approvals, and the change review together.

Our SAP Concur sensitive access rules are published, each with its roles, ranking, and reasoning. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
