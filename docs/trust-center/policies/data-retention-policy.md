# Data Retention Policy

**Status:** Draft, 2026-12-14. Refine before launch (C-0192); periods marked [CONFIRM counsel] need counsel's review. **Owner:** Connor Thompson. **Reviewed:** yearly.

## 1. Purpose

This policy sets how long we keep each kind of data and how we delete it. We keep data only as long as we need it.

## 2. Retention Periods

| Data | Kept for | Then |
|---|---|---|
| Customer access data and reports in the application | For the life of the subscription | Deleted within 60 days after the subscription ends, or sooner on request |
| Free access risk check uploads | Until the results call | Deleted from storage after the call |
| Free access risk check reports and results | Up to 60 days | Deleted |
| Website form requests (demo, starter pack, contact, and others) | As set in `form-data-retention.md` | Deleted |
| Starter pack terms acceptance record | 12 months after its upload is deleted [CONFIRM counsel] | Deleted |
| Application security and support access logs | [TBD, 12 months suggested] | Deleted |
| Backups | [TBD, 35 days suggested] | Overwritten |
| Contracts and invoices | As the law requires [CONFIRM counsel] | Deleted |
| Incident records | At least [TBD, 3 years suggested] | Deleted |

## 3. Deletion

- Deletion in the application runs on a schedule and is logged.
- Deleted data drops out of backups when those backups expire.
- A customer can ask us to delete their data sooner at privacy@[TBD domain]. We confirm in writing once it's done.

## 4. Legal Holds

If the law or a legal claim requires us to keep data, the security owner pauses deletion for that data only, in writing, until the hold ends.
