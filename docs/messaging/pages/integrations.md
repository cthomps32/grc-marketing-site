```
Page 2a of sitemap.md. Route /product/integrations. Product dropdown, How It Works column (W-0087, W-0111).
The two ways in match Home and Product word for word (W-0074). The API option needs DB-011 (ingestion per ERP) and
SEC-013 (connector credential security) built for every ERP the page names; the upload option needs DB-011's file
validation. Launch-site copy (Q-08 B, W-0023). Every claim about the software is a [LAUNCH CHECK]. No graphics (3D paused).
Synthetic data only in any screen (SEC-007).
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: Integrations: API and Upload | Countersign

Meta description: Bring your ERP's users, roles, and entitlements into Countersign by read-only API connection or by file upload, with every file checked before a report runs.

Layout: base (heading left, copy right) (W-0116)

## Hero

# How Your Access Data Gets into Countersign

Connect your ERP with a read-only API connection, or upload an export of your users, roles, and entitlements. Either way, we read only what the ruleset needs, and every file is checked before a report runs. [LAUNCH CHECK C-0075]

Button: Book a Demo

Button: Get a Starter Pack

## Connect by API

Countersign reads users, roles, and entitlements straight from your ERP through a read-only integration role.

- We publish the integration role for each ERP, with the minimum level of access it needs to read security data, so your admin sees exactly what it can reach.
- Connections use OAuth 2.0 where the ERP supports it.
- Credentials are kept in a separate secrets vault for each customer and rotated on a schedule.
- You can switch the connection off at any time from your ERP.

[LAUNCH CHECK C-0076]

```
SEC-013: per-tenant secrets vault, certificate rotation, OAuth 2.0 (not NetSuite TBA; NetSuite ends support for new TBA
integrations in 2027.1), and a published read-only, least-privilege integration role spec. Each bullet is a launch check.
```

## Upload an Export

Export your ERP's users, roles, and entitlements and upload the file. Training and Docs has a downloadable export guide for each ERP, the same guides that walk you through pulling reports for the free access risk check. [LAUNCH CHECK C-0077]

Before a report runs, every file is checked:

- The file type is confirmed from the file's own contents, never from its name.
- Every row is parsed strictly, with the columns the ruleset needs checked for and duplicates flagged.
- Size limits and a malware scan apply to every upload.
- A file that fails tells you which row and column to fix.

[LAUNCH CHECK C-0078]

Link: See Training and Docs

```
DB-011 and standards 5.5 (file signature and strict parsing; CSV has no signature, so it is checked by strict parsing).
Export steps per ERP: OPS-006 and the starter pack's export guide (W-0082, still [TBD]). The link moves to the
Training and Docs page once batch 4 builds it.
```

## What We Read, and What We Don't

We read users, their status, the roles they hold, and the entitlements and access levels behind each role, including non-employee and integration users. We never ask for transactions, balances, or your customers' records. [LAUNCH CHECK C-0079]

```
Matches Security's "users, roles, and entitlements, never transactions" line. Restrictions are read only where a
ruleset's access model uses them (P-29).
```

## By ERP

| ERP | Connect by API | Upload an export |
|---|---|---|
| Oracle NetSuite | [TBD] | Yes |
| SAP Concur | [TBD] | Yes |
| Oracle Fusion Cloud | [TBD] | Yes |
| Microsoft Dynamics 365 Business Central | [TBD] | Yes |

[LAUNCH CHECK C-0080]

```
DB-011 decides upload versus API pull per ERP. Upload is shown as Yes for all four, since the starter pack check already
runs on exports; the API column stays [TBD] until each connector is built, and a row with no API at launch says "Upload
only". Same order as the forms' Ready list (W-0100).
```

## Every Run Is Recorded

Whichever way your data comes in, the report records where it came from, when, and how many users, roles, and entitlements it held. [LAUNCH CHECK C-0081]

Link: See the Audit Trail

## Close

## See How Your Data Would Get In

In a 30-minute demo, we walk you through the product, show both ways in for your ERP, and talk through your access risk and compliance needs.

Button: Book a Demo
