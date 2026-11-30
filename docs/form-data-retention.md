# Form Data Retention and Purge Cadence

**Purpose:** how long the marketing site keeps what people type into its forms, and how often old data is deleted. It feeds the privacy policy (PRV-015), retention (PRV-003) and the PII inventory (PRV-001). Covers the site only; the app's customer data follows the MSA and PRV-003.

**Status:** draft proposed by Claude at Connor's request (2026-11-25, W-0027). Counsel reviews it with the privacy policy before launch. **Last updated:** 2026-11-26 (rows for the partner, auditor call, and security document forms, W-0121, W-0122).

---

## What the forms collect

Name, email, company or firm, system (and the "Other" text, or the systems or documents typed into the partner, auditor call, and security document forms), the marketing opt-in tick, the starter pack extras ticks, and the time of the request. The starter pack check also takes the prospect's user access export through the secure upload link (WEB-020), and makes a results PDF from it. The server also sees the sender's IP address for rate limits (W-0007). Nothing else.

## How long we keep it

| Data | Kept for | Then |
|---|---|---|
| Demo request that didn't become a customer | 12 months after the last contact either way | Deleted |
| Starter pack request, no marketing opt-in | 12 months after the request | Deleted |
| Starter pack request for a system whose ruleset isn't ready yet (W-0044) | Until the upload link email is sent, then the row above; at most 24 months after the request (Connor, W-0082) [CONFIRM counsel] | Deleted, with a short email saying the ruleset wasn't ready in time |
| System request (Request a System form, W-0112) that didn't become a design partner | 12 months after the last contact either way [CONFIRM counsel] | Deleted |
| Partner request (Partners form, W-0122) that didn't become a signed partner | 12 months after the last contact either way [CONFIRM counsel] | Deleted |
| Auditor call request (Talk to an Auditor form, W-0121) | 12 months after the last contact either way [CONFIRM counsel] | Deleted |
| Security document request (Trust Center form, W-0122) that didn't become a customer | 12 months after the last contact either way [CONFIRM counsel]; a signed NDA is kept for as long as its own terms say | Deleted |
| Marketing opt-in (updates email) | While subscribed | On unsubscribe: details deleted within 30 days; the email address stays on a suppression list only so we never email it again |
| Requests that became customers | Moved to customer records | The MSA and PRV-003 take over |
| Submissions caught by the honeypot or as spam | 30 days | Deleted |
| IP addresses in rate-limit and server logs | 30 days | Deleted |
| Email service logs (delivery records at Resend or Postmark) | 30 days, set in the provider where it allows | Deleted by the provider |
| Starter pack upload links, results links, and extras download links | 7 days | The link stops working |
| A prospect's user access export for the starter pack check, and its results (W-0078) | Never more than 60 days after the upload (Connor, W-0082) | Deleted, files and results, by the first monthly purge after the export is 28 days old (so at most about 59 days), or sooner if the prospect asks. NDA on request. Counsel confirms with the privacy policy (PRV-015) |
| A person's request to delete their data | Done within 30 days of the request | Confirmed to them by email |

## Purge cadence

1. **Monthly, automated (first business day):** a scheduled job deletes every record past its window in the table above, and logs only how many records it deleted per type, never who.
2. **Quarterly, by hand (first week of January, April, July and October):** someone checks the job ran every month, spot checks that nothing older than its window is left (including the CRM or inbox, if leads are copied there), and records the check.
3. **Yearly (each January), with the privacy policy review:** recheck each window against the law and what sales actually needs, and update this file and the policy together.

## Notes

- Shorter is safer: if sales never reuses leads older than 6 months, cut the 12 month windows.
- Leads copied into a CRM or a shared inbox follow the same windows; the quarterly check covers them.
- The suppression list keeps the email address alone, so an unsubscribe is honored for good (CAN-SPAM).
- Automation idea (DEV-017): the monthly job is a scheduled task on whatever hosts the form back end (PLAN section 9, Q2).
