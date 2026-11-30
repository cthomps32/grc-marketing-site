# Why one Oracle Fusion Cloud privilege can be a finding on its own

**Status:** draft 1, 2026-11-26. Topic 2 of 5 (`articles/PLAN.md`), Fusion Cloud version. For the Countersign Resources page.
**Facts from:** Oracle Fusion Cloud Standard Ruleset v1.0 (26D), `systems/fusion-cloud/access-model.md`, and `articles/research.md`.

---

In most of Fusion's payables flow, paying a fake supplier takes several steps: set up the supplier, enter an invoice, and get it into a payment run. Ad hoc payments skip most of that. One privilege lets a user set up an ad hoc payee with a bank account and pay it from a company bank account, outside payables. No conflict is needed, because one entitlement covers both halves.

That's sensitive access: an entitlement that carries real risk by itself, before any SoD conflict comes into it.

## Sensitive access and SoD ask different questions

An SoD conflict asks whether one person holds two duties that should be split, such as maintaining supplier bank accounts and running payments. A sensitive access rule asks whether a single entitlement is risky in anyone's hands without close control. You need both. A user with no conflict can still change the approval rules every payables invoice routes through.

Our Fusion Cloud ruleset has 952 sensitive access rules alongside its 364 SoD conflicts, written on privileges and aggregate privileges, not role names. Forty-eight of those rules are ranked Critical.

## How a single entitlement earns its ranking

So what makes one entitlement Critical and another Low? In our ruleset, Critical usually means either one person could cause the harm alone (pay an account they control, give themselves any role, change who approves), or seeing the data is the harm itself, as with national identifiers and bank accounts. High means the risk is serious but finishing it takes more access. Medium and Low matter for a review but rarely lead to loss on their own.

Fusion has no access levels to weigh: a user holds a privilege or doesn't, and the action is in its name. View Supplier and Create Supplier are different privileges, so they can sit in different rules with different rankings.

## Examples from our ruleset

Money first. Record and Maintain Ad Hoc Payments (Critical, SA-TRE-0011) is the opening example. Create and Maintain Vendor Banking Detail Master Data (Critical, SA-P2P-0002) covers supplier and payee bank accounts: change one, and the normal payment run pays the new account. The same access reaches employee and customer bank accounts. Set Up and Maintain Payment File Templates (Critical, SA-TRE-0010) covers payment formats and payment process profiles, which decide the layout, checks, and transmission of every payment file.

Then access itself. Administer Users (Critical, SA-ADM-0001) covers user accounts and role assignments. Administer Roles (Critical, SA-ADM-0002) covers roles, their hierarchies, and the data security policies they grant, and widening a role gives everyone who holds it the new access at once. Set Up and Maintain Role Provisioning Rules (Critical, SA-ADM-0017) gives roles to everyone whose assignment matches, including future hires. Set Up and Maintain Data Security Grants (Critical, SA-ADM-0045) opens records of an object to every user of the role it names.

Then setup. Set Up and Maintain Workflows (Critical, SA-CFG-0001) covers the approval rules that route requisitions, purchase orders, payables invoices, journals, and expenses. One change decides who approves, or whether anyone does, for every document the rule covers.

Then data. View and Maintain Employee SSNs and Government IDs (Critical, SA-H2R-0001) covers national identifiers, passports, and visas. View Individual Vendor Tax IDs (Critical, SA-P2P-0030) pairs the supplier income tax view with the PII data policy that shows an individual's ID unmasked. Export HCM Data in Bulk (Critical, SA-H2R-0040) and Load Any HCM Record in Bulk (Critical, SA-DEV-0045) are the bulk paths: one extract can copy the whole workforce's identifiers, bank details, and pay, and one load can change them outside the pages that validate them.

Not everything is Critical, and Fusion shows why. Create and Maintain Vendor Master Data (High, SA-P2P-0001) is High, not Critical. Creating a supplier sets up who gets paid, but paying still needs payment access, and seeing individuals' full tax IDs takes a separate data policy with its own Critical rule. View Audit Trails and System Logs (Low, SA-GEN-0011) is on the list so you know who can read audit history, but reading it changes nothing.

## What to do about it

Start with the Critical rules and work down. For each one:

1. Pull everyone who meets it, combined across all their roles, with their data access as the scope.
2. Ask whether each person needs it, and remove it where they don't. Removal is the cheapest control there is.
3. For access that stays, name an owner and a mitigating control. Each rule in our ruleset suggests one. For supplier bank accounts, that's independent verification of each change before the next payment, and a periodic review of bank detail changes by someone without the access.
4. Review the activity. In Fusion, auditing is disabled by default for all applications ([Oracle](https://docs.oracle.com/en/cloud/saas/financials/24b/fafcf/audit-policies.html)), and business objects have to be configured before it records anything ([Oracle](https://docs.oracle.com/en/cloud/saas/sales/oasal/audit-policies.html)). Confirm the objects behind your Critical rules are audited before you rely on audit history.
5. Recertify people with Critical access more often than everyone else. Privileged access gets its own, more frequent review ([Zluri](https://zluri.com/blog/itgc-audit)).

When an auditor tests this, expect four questions. Who holds the access? Who approved them having it? What did they do with it? Who checked? Keep the listing, the approvals, and the change review together.

Our Fusion Cloud sensitive access rules are published, each with its privileges, ranking, and reasoning. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
