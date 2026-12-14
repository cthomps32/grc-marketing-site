# Confirmation Emails

**Purpose:** the short automatic email each of five forms sends the visitor right after a request (Connor, 2026-12-01, W-0163). The starter pack sends none at submit; a person sends its upload link email (`lead-magnet.md` section 4). Design: `docs/forms.md` section 6.

```
Transactional only: strictly about the request, no pitch, so no unsubscribe line (L-016). Plain text first, with a
simple HTML version that reads the same; no tracking pixels. Sent from the routed role mailbox (docs/forms.md section 1),
so a reply reaches a person. No emoji (standards 3.13). Every email ends with the same footer.

Visitor text (W-0255, W-0256; security assessment Finding 1): the only visitor text an email may carry is [first name],
the first word of the name field, used only when it is letters (any script, with accents) joined by single hyphens or
apostrophes (straight or curly), at most 50 characters. Otherwise the greeting is "Hi there,". No other typed text, ever: a stranger can put anyone's address in
the form, so anything typed would reach that person from our real domain. [system name] comes only from our Ready list
(app/content/systems.ts), by the code the dropdown sent. Visitor text never goes in a header (subject, From, To);
the only visitor value in a header is the checked email address in To.

Cap: one confirmation per recipient address per 24 hours, across all five forms. Over the cap, the request is still
saved and the team still notified, but no confirmation is sent, and the log says confirm_capped (or confirm_cap_error when the cap couldn't be checked, which
also sends nothing) (W-0256).
```

**Footer (every email):**

> [TBD legal entity], [TBD business mailing address]
>
> You're getting this because you sent a request at [TBD domain].

## Demo

**Subject:** We got your demo request

> Hi [first name],
>
> Thanks for asking for a Countersign demo for [system name]. A person on our team will reply within one business day with times for a 30-minute call.
>
> If you need to add anything, reply to this email.
>
> Countersign

## Request a System

**Subject:** We got your system request

> Hi [first name],
>
> Thanks for asking us to map your system. A person on our team will reply within one business day about building its ruleset with your company as a design partner.
>
> Countersign

```
The system is never named here: this form's system is the visitor's own text, and confirmations carry none (W-0256).
```

## Partners

**Subject:** We got your partner request

> Hi [first name],
>
> Thanks for your interest in partnering with Countersign. A person on our team will reply within one business day.
>
> Countersign

## Talk to an Auditor

**Subject:** We got your request for an auditor call

> Hi [first name],
>
> Thanks for asking for a call with one of our auditors. We'll reply within one business day with times for a 30-minute call.
>
> Countersign

## Security Documents

**Subject:** We got your security document request

> Hi [first name],
>
> Thanks for asking for our security documents. A person on our team will reply within three business days. Some documents need an NDA first; if so, we'll send it.
>
> Countersign
