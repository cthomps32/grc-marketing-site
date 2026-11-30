# Why one Business Central permission can be a finding on its own

**Status:** draft 1, 2026-11-26. Topic 2 of 5 (`articles/PLAN.md`), Business Central version. For the Countersign Resources page.
**Facts from:** Business Central Standard Ruleset v1.0 (release 29.2, W1), `systems/business-central/access-model.md`, and `articles/research.md`.

---

The data exchange definition is the setup that builds a payment file: which field goes where, and which account and amount each line sends to the bank. Change it, and every payment it formats can go somewhere new. In our review of Microsoft's standard sets, the basic set gives most users direct write access to those definitions. Nobody pulls that list, because it doesn't look like payment access.

That's sensitive access: one entitlement that carries real risk by itself, before any SoD conflict comes into it.

## Sensitive access and SoD ask different questions

An SoD conflict asks whether one person holds two duties that should be split, such as maintaining vendors and creating payment files. A sensitive access rule asks whether a single entitlement is risky in anyone's hands without close control. You need both. A user with no conflict at all can still change their own posting dates through User Setup.

Business Central won't sort that out for you. Permission sets are lists of objects and actions, and a user-defined set can be named anything. Our Business Central ruleset has 245 sensitive access rules alongside its 195 SoD conflicts, written on objects and actions, not set names. Seventeen of those rules are ranked Critical.

## How a single permission earns its ranking

So what makes one permission Critical and another Low? In our ruleset, Critical usually means either one person could cause the harm alone (redirect a payment, give themselves any access, switch a control off), or seeing the data is the harm itself, as with Social Security numbers and bank accounts. High means the risk is serious but finishing it takes more access. Medium and Low matter for a review but rarely lead to loss on their own.

Each rule lists the objects behind it and each action that carries the risk, direct and indirect separately. Business Central's actions don't stack, so a rule names Read, Insert, Modify, or Delete one by one.

## Examples from our ruleset

Money first. Set Up and Maintain Payment File Templates (Critical, SA-TRE-0010) is the opening example. Create and Maintain Vendor Banking Detail Master Data (Critical, SA-P2P-0002) fires at Read, because the Vendor Bank Account table holds the account numbers, IBANs, and SWIFT codes payments go to, and changing it redirects the next payment. Create and Maintain Customer Payment Instruments (Critical, SA-O2C-0002) is the same risk on the other side: customer bank accounts and the SEPA direct debit mandates the company collects through.

Then access itself. Administer Users (Critical, SA-ADM-0001) covers creating users and security groups and assigning permission sets, including to oneself. Administer Roles (Critical, SA-ADM-0002) covers changing permission sets and the default sets each license gives new users. One changed set changes the access of everyone who holds it. Hold Wildcard Access to All Objects (Critical, SA-ADM-0042) is the SUPER pattern: a wildcard reaches every object of its type, so the license is the only limit.

Then setup that controls rely on. Set Up and Maintain User Posting Dates and Approval Limits (Critical, SA-CFG-0059) covers the User Setup line that holds a user's posting date window and approval limits. One change can reopen a closed period and lift approvals for that user. Set Up and Maintain Workflows (Critical, SA-CFG-0001) covers the approval workflows themselves. Set Up and Maintain Change Log and Field Monitoring (Critical, SA-CFG-0063) is Critical because the change log is the record every other review relies on. Create and Maintain Scripts and Deployments (Critical, SA-DEV-0004), Business Central's per-tenant extensions, is code that runs for every user and can change how postings behave.

Then data. View and Maintain Employee SSNs and Government IDs (Critical, SA-H2R-0001) fires at Read: the field has no masking, and Read shows it for every employee and resource. Those numbers are the raw material of identity theft and fall under breach notification laws.

Two High rules round it out. Change General Ledger Entries Directly (High, SA-R2R-0052) is direct Insert, Modify, or Delete on G/L entries, outside posting. It changes balances with no document or journal behind it. Create and Maintain AI Agents and Skills (High, SA-DEV-0020) covers agents and the MCP server, which act in the company with whatever permissions they're given.

Not everything is Critical. View Effective Permissions and Permission Conflicts (Low, SA-ADM-0043) is on the list so you know who can see how access is built, but seeing it changes nothing.

## What to do about it

Start with the Critical rules and work down. For each one:

1. Pull everyone who meets it, combined across every set from every source, within each company.
2. Ask whether each person needs it, and remove it where they don't. Removal is the cheapest control there is.
3. For access that stays, name an owner and a mitigating control. Each rule in our ruleset suggests one. For vendor bank accounts, that's verifying each change with the vendor through a known contact before the next payment, and a periodic review of changes by someone without the access.
4. Review the activity. The change log records only the tables and fields you set it up for ([Microsoft](https://learn.microsoft.com/dynamics365/business-central/across-log-changes)), so confirm the sensitive tables are on it before you rely on it.
5. Recertify people with Critical access more often than everyone else. Privileged access gets its own, more frequent review ([Zluri](https://zluri.com/blog/itgc-audit)).

When an auditor tests this, expect four questions. Who holds the access? Who approved them having it? What did they do with it? Who checked? Keep the listing, the approvals, and the change review together.

Our Business Central sensitive access rules are published, each with its objects, ranking, and reasoning. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
