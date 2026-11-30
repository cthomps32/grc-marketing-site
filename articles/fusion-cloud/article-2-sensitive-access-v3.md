# Why One Oracle Fusion Cloud Privilege Can Be a Finding on Its Own

**Status:** draft 2, 2026-11-27. Topic 2 of 5 (`articles/PLAN.md`), Fusion Cloud version. For the Countersign Resources page.
**Facts from:** Oracle Fusion Cloud Standard Ruleset v1.0 (26D), `systems/fusion-cloud/access-model.md`, and `articles/research.md`.

---

Some Fusion privileges are risky on their own, with no SoD conflict involved. A user who can change supplier bank accounts, pay an ad hoc payee, or change who approves invoices doesn't need a second piece of access to cause harm. These are sensitive access risks, and Fusion won't flag them for you.

## Sensitive Access and SoD Answer Different Questions

An SoD conflict asks whether one person holds two duties that should be split, such as maintaining supplier bank accounts and running payments. A sensitive access risk asks whether a single entitlement is risky in anyone's hands without close control. You need both. A user with no SoD conflict can still change the approval rules every payables invoice routes through.

## How the Risk Is Ranked

We rank each risk Critical, High, Medium, or Low.

- **Critical:** one person could cause the harm alone (pay an account they control, give themselves any role, or change who approves), or seeing the data is the harm itself, as with national identifiers and bank accounts.
- **High:** the risk is serious, but finishing the job usually takes a second piece of access.
- **Medium and Low:** access that matters for a review but rarely leads to a loss on its own.

Fusion has no access levels to weigh. View Supplier and Create Supplier are different privileges, so they can carry different rankings.

## Examples

**Ad hoc payments (Critical).** One privilege lets a user set up a payee with a bank account and pay it from a company bank account, outside payables.

**Supplier bank accounts (Critical).** A user who can change them can change where a supplier's payments go. The same access can reach employee and customer bank accounts.

**User and role administration (Critical).** A user who can assign roles, or change what a role contains, can give anyone access, including themselves. Widening a role gives everyone who holds it the new access at once.

**Role mappings (Critical).** One mapping gives its roles to everyone whose assignment matches, including future hires, with no role request.

**Approval rules (Critical).** These route requisitions, purchase orders, payables invoices, journals, and expenses. One change decides who approves, or whether anyone does.

**Employee national identifiers (Critical).** Seeing them is the risk. They are the raw material of identity theft and fall under breach notification laws.

**Bulk HCM export (Critical).** One extract can copy the whole workforce's identifiers, bank details, and pay.

**Suppliers (High).** Creating a supplier sets up who gets paid, but paying still needs payment access, so it ranks High rather than Critical.

**Sales orders (Medium).** A user who can create and change sales orders sets the price and terms the customer is billed. It ranks Medium because billing still runs through order rules and invoicing.

## What to Do About It

Start with the Critical risks and work down. For each one:

1. **Pull everyone who has it,** combined across all their roles, with their data access as the scope.
2. **Remove it where the job doesn't need it.** Removal is the cheapest control there is.
3. **Assign an owner and a mitigating control for access that stays.** For supplier bank accounts, that's independent verification of each change before the next payment, plus a periodic review of bank account changes by someone without the access.
4. **Review the activity.** Fusion auditing is disabled by default, and each business object has to be set up before it records anything. Confirm the objects behind your Critical risks are audited before you rely on audit history.
5. **Review Critical access more often than everything else.**

When an auditor tests this, expect four questions: who holds the access, who approved it, what they did with it, and who checked. Keep the listing, the approvals, and the change review together so you can answer all four from one place.

Our software checks every Fusion Cloud user against our sensitive access risks and shows each one in plain terms, with its ranking, the reasoning, and a suggested mitigating control. [Book a demo](#) to see it.
