# Why One SAP Concur Role Can Be a Finding on Its Own

**Status:** draft 2, 2026-11-27. Topic 2 of 5 (`articles/PLAN.md`), SAP Concur version. For the Countersign Resources page.
**Facts from:** SAP Concur Standard Ruleset v1.0, `systems/sap-concur/access-model.md`, and `articles/research.md`.

---

Some SAP Concur roles are risky on their own, with no SoD conflict involved. A user who can change the accounts reimbursements are paid from, grant roles, or make themselves an authorized approver doesn't need a second piece of access to cause harm. These are sensitive access risks, and in Concur they have to be found role by role.

## Sensitive Access and SoD Answer Different Questions

An SoD conflict asks whether one person holds two duties that should be split, such as approving expense reports and running reimbursement payments. A sensitive access risk asks whether a single entitlement is risky in anyone's hands without close control. You need both. A user with no SoD conflict can still hold a configuration role that switches off the audit rules every report runs through.

## How the Risk Is Ranked

We rank each risk Critical, High, Medium, or Low.

- **Critical:** one person could cause the harm alone: send money, grant access, or change the controls every report or invoice relies on.
- **High:** the risk is serious, but finishing the job usually takes a second piece of access, or it's limited to the user's groups.
- **Medium and Low:** access that matters for a review but rarely leads to a loss on its own.

Concur has no access levels. SAP puts the action in the role's name instead, so a read-only version of a role can rank lower than its full version.

## Examples

**Reimbursement payments (Critical).** Reimbursement Manager looks like a payments role, but it also lets the holder add and change the funding accounts reimbursements are paid from. One role reaches the company's bank details and the payment itself.

**Vendor payments (Critical).** Invoice Payment Manager manages payment batches, defines the funding accounts, and can import vendor bank details.

**Vendors (Critical).** Invoice Vendor Manager adds, approves, and changes vendors and, where the setup allows it, their bank details.

**User administration (Critical).** Role Administrator grants roles on the Expense, Invoice, and Request tabs, and Company Administration bundles user administration with other admin areas.

**Approval and audit configuration (Critical).** The configuration admin roles can change or remove approval steps, audit rules, and policy checks. Their Restricted versions can't change workflows, but they can make anyone, including the holder, an authorized approver with any limit.

**Acting as other employees (High).** Proxy logon lets a user work as someone else, so reports carry the other employee's name.

**Employee profiles and delegates (High).** Employee Administrator can change who approves each person's reports and who acts as their delegate.

**Expense limit exemptions (Medium).** A user exempt from the amount limits on each expense type can claim more than policy allows on their own reports. It ranks Medium because the report still goes through approval and audit.

## What to Do About It

Start with the Critical risks and work down. For each one:

1. **Pull everyone who has it,** combined across every tab, with each role's groups as the scope. A group-aware role with no group reaches the whole company.
2. **Remove it where the job doesn't need it.** Removal is the cheapest control there is, and in Concur removing a role removes exactly that access.
3. **Assign an owner and a mitigating control for access that stays.** For payment roles, that's independent approval of funding account and vendor bank changes, plus a review of payment batches by someone without the access.
4. **Review the activity.** SAP keeps delegate actions in an audit trail, so delegate use can be checked, not assumed.
5. **Review Critical access more often than everything else.**

When an auditor tests this, expect four questions: who holds the access, who approved it, what they did with it, and who checked. Keep the listing, the approvals, and the change review together so you can answer all four from one place.

Our software checks every SAP Concur user against our sensitive access risks and shows each one in plain terms, with its ranking, the reasoning, and a suggested mitigating control. [Book a demo](#) to see it.
