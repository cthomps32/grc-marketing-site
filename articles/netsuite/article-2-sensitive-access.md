# Why one NetSuite permission can be a finding on its own

**Status:** draft 1, 2026-11-26. Topic 2 of 5 (`articles/PLAN.md`). For the Countersign Resources page.
**Facts from:** NetSuite Standard Ruleset v1.0, `systems/netsuite/access-model.md`, and `articles/research.md`.

---

Ask finance who can change vendor bank details and you'll usually get two or three names. In accounts I've tested, the real list has been longer than finance expected. That matters because in NetSuite, changing a vendor's bank details sends its next payment to the new account, and the normal payment run does the rest. One permission does it, with no conflict and no second person.

That is sensitive access: an entitlement that carries real risk by itself, before any SoD conflict comes into it.

## Sensitive access and SoD ask different questions

An SoD conflict asks whether one person holds two duties that should be split, such as maintaining vendors and paying them. A sensitive access rule asks whether a single entitlement is risky in anyone's hands without close control. You need both. A user with no SoD conflict can still hold Set Up and Maintain Workflows and switch an approval off for the whole account.

NetSuite won't flag either one for you. Its native role model doesn't identify SoD conflicts or risky single permissions ([Netwrix](https://netwrix.com/en/resources/blog/separation-of-duties-access-controls/)), so someone has to define the rules first. Oracle's own internal controls guidance says to keep Administrator users to a minimum and review role permissions regularly ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_163040278533.html)). It leaves the list of what counts as sensitive to you.

Our NetSuite ruleset has 400 sensitive access rules alongside its 328 SoD conflicts. Seventy of those rules are ranked Critical.

## How a single permission earns its ranking

So what makes one permission Critical and another Low? In our ruleset, Critical usually means one of two things. Either one person could cause the harm alone (send money to an account they chose, give themselves any role, switch a control off for everyone), or seeing the data is the harm itself, as with Social Security numbers, bank accounts, and card data. High means the risk is serious but finishing the job needs another piece of access. Medium and Low cover access that matters for a review but rarely leads to loss on its own.

Each rule names the permissions behind it and the lowest access level that carries the risk. That level matters. Some rules fire at View, because looking is the problem. Others start at Create, because the risk is in what the user can enter.

## Examples from our ruleset

Money movement comes first. Create and Maintain Vendor Banking Detail Master Data (Critical, SA-P2P-0002) is the vendor bank example from the opening, and it fires at View because View already shows the account numbers. Set Up and Maintain Payment File Templates (Critical, SA-TRE-0010) is quieter. The template is code that writes every field of the payment file sent to the bank, so one change could point every payment it formats at an account the user picked. We rank it Critical on a fail-secure basis, because whether the bank's own checks would catch the change isn't confirmed.

Control over access is next. Administer Users (Critical, SA-ADM-0001) lets a user give login access and any role to anyone, including themselves or a ghost employee. That one permission reaches every other risk in the account.

Then comes the setup your controls run on. Set Up and Maintain Workflows (Critical, SA-CFG-0001) covers SuiteFlow, where approvals live. One change can switch approval off for every record the workflow governs. Set Up and Maintain Accounting Preferences (Critical, SA-CFG-0003) includes the preference that requires journal entry approval. Turn it off and that control is gone for every user. I've found both held by everyday finance users. Create and Maintain Scripts and Deployments (Critical, SA-DEV-0004) goes further: a deployment can run as another role, such as Administrator, and a Custom GL Lines plug-in can change what every transaction posts.

Data is the last group. View and Maintain Employee SSNs and Government IDs (Critical, SA-H2R-0001) is Critical because seeing those numbers is the risk. They are the raw material of identity theft and fall under breach notification laws. Export Vendor Tax IDs (Critical, SA-GEN-0027) pairs Export Lists with Vendors. For individual (1099) vendors the Tax ID is often a Social Security number, and the export turns one screen into a bulk copy that leaves NetSuite. I've seen broad export and saved search rights over exactly this kind of data.

Integrations belong in the same conversation. I've seen integration users built with far more than the integration needed. A role with SOAP Web Services at Full and Vendors at View meets Export Vendor Tax IDs via SOAP (Critical, SA-GEN-0041). We rank that Critical on a fail-secure basis until it's confirmed whether the API returns the field. Lower down, Log In Through Access Tokens (Medium, SA-DEV-0009) and Use the AI Connector Service (Medium, SA-DEV-0011) are Medium because the connection acts only within the user's role. The risk is in what that role holds.

Not everything is Critical. View Audit Trails and System Logs (Low, SA-GEN-0011) is on the list so you know who can see the logs, but seeing them doesn't move money or change records.

## What to do about it

Start with the Critical rules and work down. For each one:

1. Pull everyone who meets it, using combined access across all their roles plus global permissions.
2. Ask whether each person needs it for their job, and remove it where they don't. Removal is the cheapest control there is.
3. For the access that stays, name an owner and a mitigating control. Each rule in our ruleset suggests one. For vendor bank details, that's independent verification and approval of each change before the next payment, and a periodic review of bank detail changes by someone without the access.
4. Review the activity. NetSuite's system notes record who changed what, when, and under which role ([Houseblend](https://www.houseblend.io/articles/en/roles-permissions-netsuite-audit-sod)), so a periodic pull of vendor bank detail changes shows whether the approval happened.
5. Recertify the people who hold Critical access more often than everyone else. Privileged access gets its own, more frequent review ([Zluri](https://zluri.com/blog/itgc-audit)).

When an auditor tests this, expect four questions. Who holds the access? Who approved them having it? What do they do with it? And who checked? Keep the listing, the approvals, and the change review together, so you can answer all four from one folder.

Our NetSuite sensitive access rules are published, each with its permissions, ranking, and reasoning. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
