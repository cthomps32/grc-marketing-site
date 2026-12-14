# Information Security Policy

**Status:** Draft, 2026-12-14. Written from decisions made so far; refine before launch (C-0192). Sent to customers on request through the Trust Center.
**Owner:** Connor Thompson, Head of Product and GRC Solutions. **Reviewed:** at least once a year and after any major change.
**Applies to:** [TBD legal entity] ("we"), everyone who works for us (owners, employees, and contractors), and every system that stores or processes customer data.

## 1. Purpose

This policy sets the rules we follow to protect the confidentiality, integrity, and availability of customer data and of our own systems. The four policies listed in section 9 add detail for specific areas.

## 2. Roles

| Role | Who | Responsible for |
|---|---|---|
| Security owner | Connor Thompson | This policy set, risk decisions, incident command, access approvals |
| Business owner | Jorgen Mandl | Vendor contracts, customer notices, and policy review with the security owner |
| Hosting and cloud advisor | Daniel Holthus (consultant) | Hosting and cloud design calls, with the security owner |

Each person signs that they have read this policy set when they start and after each yearly review.

## 3. What We Protect

- **Customer data:** the users, roles, and entitlements a customer uploads or connects by API, and the reports and results we produce from them. We never ask for transactions, balances, or customers' own customer records.
- **Customer rulesets and configurations:** treated as customer data.
- **Our own data:** source code, rulesets, credentials, and business records.

## 4. Core Controls

1. **Tenant isolation:** every query is limited to one customer in two layers: the application layer and Row-Level Security in the database. A query with no customer set returns nothing.
2. **Fail secure:** if a sign-in, permission, or tenant check errors or is unsure, access is denied.
3. **Encryption:** data is encrypted in transit with TLS and at rest with AWS Key Management Service (KMS).
4. **No support access by default:** our team can't open a customer's data unless that customer grants access for a support request, and every such access is logged (see the Access Control Policy).
5. **Secure development:** the application is built to OWASP ASVS 5.0 Level 2. Code changes go through review and automated checks before release. Secrets never go in code, logs, tests, or commits.
6. **Accessibility:** the application and website are built to WCAG 2.2 AA.
7. **Logging:** sign-ins, permission changes, support access, and administrative actions are logged and kept for [TBD, 12 months suggested].
8. **Backups:** the database is backed up daily and backups are encrypted. A restore is tested [TBD, twice a year suggested].
9. **Devices:** company work is done only on devices with full disk encryption, a screen lock, automatic updates, and current anti-malware.

## 5. Risk Management

The security owner keeps a short risk register, reviews it each quarter, and decides how each risk is handled (fixed, reduced, accepted, or transferred). Accepted risks are written down with the reason.

## 6. Security Testing

- Automated dependency and code scanning on every change.
- A security review against ASVS 5.0 Level 2 before launch and before each major release.
- Third-party penetration test: [TBD, decision pending before launch].

## 7. Training

Everyone completes security awareness training when they start and once a year after, covering phishing, handling customer data, and how to report an incident.

## 8. Exceptions and Enforcement

Exceptions need the security owner's written approval, with an end date. Breaking this policy can lead to removal of access and further action.

## 9. Related Policies

- Access Control Policy
- Incident Response Policy
- Vendor Management Policy
- Data Retention Policy
