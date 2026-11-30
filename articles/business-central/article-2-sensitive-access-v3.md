# Why One Business Central Permission Can Be a Finding on Its Own

**Status:** draft 2, 2026-11-27. Topic 2 of 5 (`articles/PLAN.md`), Business Central version. For the Countersign Resources page.
**Facts from:** Business Central Standard Ruleset v1.0 (release 29.2, W1), `systems/business-central/access-model.md`, and `articles/research.md`.

---

Some Business Central permissions are risky on their own, with no SoD conflict involved. A user who can change vendor bank accounts, widen their own posting dates, or assign themselves a permission set doesn't need a second piece of access to cause harm. These are sensitive access risks, and Business Central won't flag them for you.

## Sensitive Access and SoD Answer Different Questions

An SoD conflict asks whether one person holds two duties that should be split, such as maintaining vendors and paying them. A sensitive access risk asks whether a single entitlement is risky in anyone's hands without close control. You need both. A user with no SoD conflict can still change their own posting dates through User Setup.

Permission sets are lists of objects and actions, and a user-defined set can be named anything. So the risk has to be found in what a set reaches, not in what it's called.

## How the Risk Is Ranked

We rank each risk Critical, High, Medium, or Low.

- **Critical:** one person could cause the harm alone (redirect a payment, give themselves any access, or switch a control off), or seeing the data is the harm itself, as with Social Security numbers and bank accounts.
- **High:** the risk is serious, but finishing the job usually takes a second piece of access.
- **Medium and Low:** access that matters for a review but rarely leads to a loss on its own.

The action matters as much as the object. Business Central's actions don't stack, so Read, Insert, Modify, and Delete each carry their own risk. Some risks start at Read, because looking is the problem.

## Examples

**Vendor bank accounts (Critical).** A user who can change them can change where a vendor's payments go. Even Read is Critical, because it shows account numbers, IBANs, and SWIFT codes.

**Customer bank accounts and direct debit mandates (Critical).** The same risk on the other side: the accounts the company collects from.

**User administration (Critical).** A user who can create users and assign permission sets can give anyone access, including themselves.

**Permission set administration (Critical).** One changed set changes the access of everyone who holds it, including the default sets new users get.

**Posting dates and approval limits (Critical).** User Setup holds each user's posting date window and approval limits. One change can reopen a closed period or lift approvals for that user.

**Approval workflows (Critical).** A user who can edit workflows can change or remove the approvals they enforce.

**Change log setup (Critical).** The change log is the record other reviews rely on, and it only records the tables and fields it's set up for.

**Employee Social Security numbers and government IDs (Critical).** Seeing them is the risk. They are the raw material of identity theft and fall under breach notification laws.

**Direct changes to general ledger entries (High).** Writing to ledger entries outside posting changes balances with no document or journal behind it.

**Sales orders (Medium).** A user who can create and change sales orders sets the customers, items, quantities, and prices that flow into the invoice. It ranks Medium because an order posts nothing until it's shipped or invoiced.

## What to Do About It

Start with the Critical risks and work down. For each one:

1. **Pull everyone who has it,** combined across every set from every source, within each company.
2. **Remove it where the job doesn't need it.** Removal is the cheapest control there is.
3. **Assign an owner and a mitigating control for access that stays.** For vendor bank accounts, that's verifying each change with the vendor through a known contact before the next payment, plus a periodic review of changes by someone without the access.
4. **Review the activity.** The change log records only the tables and fields you set it up for, so confirm the sensitive tables are on it before you rely on it.
5. **Review Critical access more often than everything else.**

When an auditor tests this, expect four questions: who holds the access, who approved it, what they did with it, and who checked. Keep the listing, the approvals, and the change review together so you can answer all four from one place.

Our software checks every Business Central user against our sensitive access risks and shows each one in plain terms, with its ranking, the reasoning, and a suggested mitigating control. [Book a demo](#) to see it.
