```
New page (W-0121). Route /talk-to-an-auditor. Reached only from the Talk to an Auditor button on IT Audit, Internal
Audit, and For Audit and Advisory Firms; not in the nav. Same form rules as demo.md: 4 fields (ban 12), labels
always visible, honeypot plus rate limits (W-0007), errors per standards 3.17. The system is typed in, since
auditors test more ERPs than the four Ready ones. Retention: docs/form-data-retention.md, auditor call row.
```

Voice: plain (copy-moves.md, the plain zone)

## Meta

Title: Talk to an Auditor | Countersign

Meta description: Book a 30-minute consulting call with a certified internal auditor to plan how to solve your biggest ITGC problems, and how we might be able to help.

Layout: base (heading left, copy right) (W-0116)

## Hero

# Talk to an Auditor

A 30-minute consulting call with Connor Thompson (CIA, CISA, CISSP) to plan how to solve your biggest ITGC problems, and how we might be able to help.

```
P-21, P-08, true today.
```

## Call Request

Label: Name

Label: Work email

Hint: We'll send the call details here.

Label: Company or firm

Label: Which system?

Hint: Type the ERP you'd like to talk about, like NetSuite or Workday.

Button: Send Call Request

We use these details only to arrange the call and follow up on it. [Privacy Policy](/privacy).

### Form Messages

- Name: Enter your name.
- Work email: Enter an email address, like name@company.com.
- Company or firm: Enter your company or firm's name.
- Which system?: Type the system you'd like to talk about.
- Required: (required)
- Summary: Fix these fields to send your request.
- Sending: Sending Request
- Too many requests: That's a lot of requests from one place. Wait a few minutes and send it again.
- Server error: The request didn't go through on our side. Send it again, or email sales@[TBD domain].
- Bot check failed: The security check didn't go through. Wait for it to finish, then send the request again.
- Bot check running: The security check is still running. Give it a moment, then send the request again.

```
Four fields (ban 12), labels always visible, honeypot plus rate limits (W-0007), errors per standards 3.17, matching
demo.md. Sent: redirect to /thank-you/auditor-call. The server error names sales@, where docs/forms.md routes this
form (copied to Connor); it said audit@, a planned mailbox not on the Contact page. Inbox choice open with Connor.
```

## What the Call Covers

- Your biggest ITGC problems, starting with access controls
- Where testing or reviews keep breaking down, and what companies should be doing about it
- How our software and consulting might help, from access reports to authentication, change management, key control mapping, and building a RACM [LAUNCH CHECK C-0163]

We come with set questions to find the problems quickly, so you leave with a plan to work from. It's an introductory call, not an audit, an assurance engagement, or legal advice. For a walkthrough of the product, book a demo.

Link: Book a Demo

```
Reworded 2026-11-26: the old line, "a working call, not a sales pitch", broke ban 20. Now a consulting call (Connor, 2026-11-28, W-0128, changes W-0121); the set questions and answers are a WEB build item.
```

## Close

## Want the Product Walkthrough Instead?

A 30-minute overview of a full report, its audit trail, and how a finding traces back to the ERP.

Button: Book a Demo
