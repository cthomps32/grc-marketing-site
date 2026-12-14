# Vendor Management Policy

**Status:** Draft, 2026-12-14. Refine before launch (C-0192). **Owners:** Jorgen Mandl (contracts) and Connor Thompson (security review). **Reviewed:** yearly.

## 1. Purpose

This policy sets how we choose, review, and track the outside companies we rely on, especially those that process customer data (our subprocessors).

## 2. Vendor Tiers

| Tier | Meaning | Examples |
|---|---|---|
| 1 | Processes customer data or runs production | AWS |
| 2 | Processes website visitor or lead data, or our business email | Microsoft 365, Cloudflare, email sending provider |
| 3 | No access to customer or personal data | Design tools, office software |

## 3. Before We Sign

For Tier 1 and Tier 2 vendors, before any data is shared:

- Check their security evidence, such as a SOC 2 Type II or ISO 27001 report.
- Sign a data processing agreement that covers confidentiality, security, breach notice, and deletion when the service ends.
- Confirm where data is stored.
- The security owner approves, and the business owner signs.

## 4. Subprocessor List

Every Tier 1 vendor, and every Tier 2 vendor that handles personal data, is on our public Subprocessors page with what it does, what data it handles, and where. A new software subprocessor is added to the page before it starts, and customers who asked for notice are emailed first.

## 5. Ongoing Review

Once a year, we check each Tier 1 and Tier 2 vendor's latest security report and whether we still need it. We act on any vendor breach notice as an incident under the Incident Response Policy.

## 6. Ending a Vendor

When we stop using a vendor, we remove its access, get confirmation that our data is deleted or returned, and update the Subprocessors page.
