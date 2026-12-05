```
New page (Connor, Q-06 B, 2026-11-25). Route /demo. Every Book a Demo button lands here; the button also sits in the
sticky header on every page. Form rules: 4 fields max (ban 12, WEB-010), labels always visible, errors per standards 3.17,
honeypot plus rate limits (W-0007). Any email domain accepted (Q-15 A).
```

Voice: plain (copy-moves.md, the plain zone)

## Meta

Title: Book a Demo | Countersign

Meta description: Book a 30-minute Countersign demo: we show you the software and the reports it produces, learn where access risk and compliance hurt most for your team, and explain how we'd help.

## Hero

# Book a Demo of Countersign

Tell us which system you run. We reply within one business day with times for a 30-minute call.

## Demo Request

Label: Name

Label: Work email

Hint: We'll send the call details here.

Label: Company

Label: Which system?

Placeholder: Pick one

Options: Oracle NetSuite; SAP Concur; Oracle Fusion Cloud; Microsoft Dynamics 365 Business Central; SAP S/4HANA; Microsoft Dynamics 365 Finance and Operations; Oracle PeopleSoft; Acumatica; Sage Intacct

Hint: Running another system? We build its ruleset and Risk Analysis engine with design partners. [See the Design Partner Offer](/erp-systems#design-partners).

Button: Send Demo Request

We use these details only to arrange the call and follow up on it. [Privacy Policy](/privacy).

```
The system hint is always shown under the field, as on the canvas. Placeholder is the empty first choice
("Pick one", from the canvas). Options must match the names in app/content/systems.ts, in order; the form
sends each system's code (docs/forms.md section 4). Honeypot hidden from people and screen readers.
Sent: redirect to /thank-you/demo. Ready systems only, no Other (W-0100): all nine Ready rows on ERP Systems
(Connor, 2026-12-04), each tagged there with its launch check.
```

### Form Messages

- Name: Enter your name.
- Work email: Enter an email address, like name@company.com.
- Company: Enter your company's name.
- Which system?: Pick the system you run.
- Required: (required)
- Summary: Fix these fields to send your request.
- Sending: Sending Request
- Too many requests: That's a lot of requests from one place. Wait a few minutes and send it again.
- Server error: The request didn't go through on our side. Send it again, or email sales@[TBD domain].
- Bot check failed: The security check didn't go through. Wait for it to finish, then send the request again.
- Bot check running: The security check is still running. Give it a moment, then send the request again.

```
The summary sits at the top on submit, with a link to each field (standards 3.17); same wording as the other forms.
```

## What Happens on the Call

We show you the software and the reports it produces, learn where access risk and compliance hurt most for your team, and explain how we'd help. If you'd like one, we send a written quote afterward.

30 minutes, run by one of our founders. We reply within one business day.

```
The line above was on the canvas only; added to match it (W-0157, canvas wins), with the L-010 wording.
Matches Home's close (Connor, 2026-11-25, W-0084). Screens in the demo use a synthetic tenant (SEC-007).
```
