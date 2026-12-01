```
Page 7 of sitemap.md. Route /security. Launch-site copy (Q-08 B). RSK-008 owns the content. Every statement in
"How we protect your data" is a [LAUNCH CHECK]: it ships only with its evidence. Targets not met at launch move to
"What we're working toward". Review this page every time a fact changes, and change "Last updated" with it.
```

Voice: facts only (copy-registers.md 1)

## Meta

Title: Security | Countersign

Meta description: How Countersign protects your ERP access data: tenant isolation, encryption, minimal collection, and how to report a vulnerability to our security team.

## Hero

# Security and Data Handling at Countersign

Your ERP's users, roles, and entitlements are sensitive, so this page says exactly how we handle them, and what we're still working toward. Last updated [TBD date].

Button: Email the Security Team

## How We Protect Your Data

- Each customer's data is kept apart in two layers: the application, and the database itself through row-level security. [LAUNCH CHECK]
- Data is encrypted in transit and at rest. [LAUNCH CHECK]
- We ask only for the export the ruleset needs: users, roles, and entitlements, never transactions. [LAUNCH CHECK]
- Screenshots and demos on this site use made-up data.
- Our team can't open a customer's data unless that customer grants access for a support request, and every access is logged. [LAUNCH CHECK, SEC-014]
- This site's fonts and icons are served from our own domain, and it runs no ad trackers or third-party tracking scripts. Any analytics run on our own domain and set no cookies. [LAUNCH CHECK, WEB-014; WEB-026: name the tool, or say the site runs none]

## What We're Working Toward

- A SOC 1 Type II report first, since customers may use our reports in their SOX controls, then a SOC 2 Type II report [TBD status at launch, RSK-008]
- OWASP ASVS 5.0 Level 2 for the application [LAUNCH CHECK: move up when tested]
- WCAG 2.2 AA for the application and this site [LAUNCH CHECK: move up when tested]

## Reporting a Vulnerability

Email security@[TBD domain] with what you found and how to reproduce it. We confirm we got it within one business day. The same address is listed in the security.txt file on our website, the standard place security researchers look for it. [CONFIRM, OPS-004]

## Documents We Share

Our security documents, from completed questionnaires to our policy set, are in the Trust Center, each sent on request. [LAUNCH CHECK: see trust-center.md]

Link: See the Trust Center

```
The documents themselves (VPAT FE-016, AI development statement PRV-007, questionnaires and policies RSK-008, status page OPS-005) are listed on the Trust Center, /trust (W-0119). SOC 2 is a roadmap item there.
```

## Close

## Questions from Your Security Review

Send your questionnaire to security@[TBD domain]. We answer each question with what's true today.

Button: Email the Security Team
