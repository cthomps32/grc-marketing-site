# Incident Response Policy

**Status:** Draft, 2026-12-14. Refine before launch (C-0192); notice times need counsel's review. **Owner:** Connor Thompson. **Reviewed:** yearly and after every incident.

## 1. Purpose

This policy sets how we find, handle, and learn from security incidents, and how we tell customers.

## 2. What Counts as an Incident

Any event that harms, or could harm, the confidentiality, integrity, or availability of customer data or our systems. Examples: a stolen password or device, unexpected access to customer data, malware, a cloud setting left open, a lost backup, or an outage of the application.

## 3. Reporting

Anyone who suspects an incident tells the security owner right away, at security@[TBD domain] or by phone. Outside researchers report through our vulnerability disclosure page and security.txt. Reporting is never punished.

## 4. Severity

| Level | Meaning | Response starts |
|---|---|---|
| Critical | Customer data exposed or likely exposed, or the application down for all customers | Right away |
| High | A real threat to customer data or a major feature down | Within 4 hours |
| Medium | Limited effect, contained, no customer data at risk | Within 1 business day |
| Low | Minor issue or near miss | Within 3 business days |

## 5. Response Steps

1. **Identify:** confirm what happened and set the severity.
2. **Contain:** stop the harm, for example by revoking keys, blocking access, or taking a system offline.
3. **Investigate:** find the cause and which customers and data were affected, keeping logs and evidence.
4. **Recover:** fix the cause, restore service, and check that it holds.
5. **Notify:** see section 6.
6. **Learn:** within 10 business days, write a short review: what happened, why, and what changes. Track each change to done.

The security owner leads every incident. The business owner handles customer and legal contact. The hosting advisor helps with cloud work.

## 6. Customer Notice

If an incident affects a customer's data, we tell that customer without undue delay and within [CONFIRM counsel: 72 hours] of confirming it. The notice says what happened, what data was affected, what we've done, and what the customer should do. We follow any shorter time in a customer's contract and any notice the law requires.

## 7. Records

Every incident is logged with its timeline, decisions, and review, and kept for at least [TBD, 3 years suggested].

## 8. Testing

We walk through a sample incident at least once a year.
