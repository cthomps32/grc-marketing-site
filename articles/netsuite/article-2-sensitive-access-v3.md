# Why One NetSuite Permission Can Be a Finding on Its Own

**Status:** draft 2, 2026-11-26. Topic 2 of 5 (`articles/PLAN.md`). For the Countersign Resources page.
**Facts from:** NetSuite Standard Ruleset v1.0, `systems/netsuite/access-model.md`, and `articles/research.md`.

---

Some NetSuite permissions are risky on their own, with no SoD conflict involved. A user who can change vendor bank details, turn off journal entry approval, or assign themselves a role doesn't need a second piece of access to cause harm. These are sensitive access risks, and NetSuite won't flag them for you.

## Sensitive Access and SoD Answer Different Questions

An SoD conflict asks whether one person holds two duties that should be split, such as maintaining vendors and paying them. A sensitive access risk asks whether a single entitlement is risky in anyone's hands without close control. You need both. A user with no SoD conflict can still edit a workflow and remove an approval for the whole account.

NetSuite's native role model doesn't identify SoD conflicts or risky single permissions. Oracle's internal controls guidance says to keep Administrator users to a minimum and review role permissions regularly, but deciding what counts as sensitive is left to you.

## How the Risk Is Ranked

We rank each risk Critical, High, Medium, or Low.

- **Critical:** one person could cause the harm alone (send money to an account they chose, give themselves any role, or switch a control off for everyone), or seeing the data is the harm itself, as with Social Security numbers, bank accounts, and card data.
- **High:** the risk is serious, but finishing the job usually takes a second piece of access.
- **Medium and Low:** access that matters for a review but rarely leads to a loss on its own.

The access level matters as much as the permission. Some risks start at View, because looking is the problem. Others start at Create, because the risk is in what the user can enter.

## Examples

**Vendor bank details (Critical).** A user who can change them can change where a vendor's payments go. Even View is Critical, because it shows the account numbers.

**User administration (Critical).** Administer Users lets a user give login access and any role to anyone, including themselves. That one permission reaches every other risk in the account.

**Workflows (Critical).** SuiteFlow is where most NetSuite approvals live. A user who can edit workflows can change or remove an approval for every record the workflow governs.

**Accounting preferences (Critical).** These include the preference that requires journal entry approval. Turn it off and the control is gone for every user.

**Scripts and deployments (Critical).** A script deployment can run as another role, such as Administrator, and a Custom GL Lines plug-in can change what transactions post to the ledger.

**Employee Social Security numbers and government IDs (Critical).** Seeing them is the risk. They are the raw material of identity theft and fall under breach notification laws.

**Exporting vendor tax IDs (Critical).** Export Lists combined with Vendors turns one screen into a bulk copy that leaves NetSuite. For individual (1099) vendors, the tax ID is often a Social Security number.

**Sales orders (Medium).** A user who can enter and change sales orders sets the prices, discounts, and quantities that flow into the invoice. It ranks Medium because a sales order posts nothing by itself: fulfillment and billing still have to follow.

## What to Do About It

Start with the Critical risks and work down. For each one:

1. **Pull everyone who has it,** using their combined access across all roles plus global permissions.
2. **Remove it where the job doesn't need it.** Removal is the cheapest control there is.
3. **Assign an owner and a mitigating control for access that stays.** For vendor bank details, that's independent verification and approval of each change before the next payment, plus a periodic review of bank detail changes by someone without the access.
4. **Review the activity.** NetSuite's system notes record who changed what, when, and under which role, so a periodic pull of changes shows whether the approval happened.
5. **Review Critical access more often than everything else.** Privileged access gets its own, more frequent review.

When an auditor tests this, expect four questions: who holds the access, who approved it, what they did with it, and who checked. Keep the listing, the approvals, and the change review together so you can answer all four from one place.

Our software checks every NetSuite user against our sensitive access risks and shows each one in plain terms, with its ranking, the reasoning, and a suggested mitigating control. [Book a demo](#) to see it.
