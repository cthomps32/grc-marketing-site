# Lead Magnet Copy

**Purpose:** every word of the starter pack flow: the form, the one-line privacy notice, the replies for "Other" and for a system that isn't ready, the upload link email, and the results email. The page around the form is `pages/starter-pack.md`. Decisions behind it: W-0078 (the free SoD check on the visitor's own data), W-0005 and W-0025 (design partner reply), W-0007 (bot protection), W-0044 (every mapped system on the form), PLAN section 6.

**Status:** Phase 2 draft, 2026-11-24; rewritten 2026-11-25 to the SoD check model (W-0078, W-0082). The emailed five-rule pack (W-0004, W-0019) is gone.

---

## 0. What the check covers

The starter pack is a free access risk check on the visitor's own data (Connor, 2026-11-25, W-0078; widened to 20 risks 2026-11-26, W-0099). The form stays at four fields. Within one business day a person on the team emails a secure upload link, what to export, and a link to book a 30-minute results call. We run 20 key access risks, sensitive access and SoD, from the ready ruleset of the system they picked against their export. On the call we show how many of their users and roles hold Critical and High risk access across the 20, using an internal deck built for that ERP, and we show the users and roles behind 5 key SoD conflicts on the call only (W-0131). Afterward we send a short summary of the counts, with no user or role names. Full user-level detail on every risk and suggested mitigating controls come with a plan (W-0095). We delete the export and the results within 60 days of the upload (W-0082). NDA on request.

```
The 20 key risks are picked in a separate chat (Connor, W-0099): risks that read much the same in every ERP, so one list
works across systems, mapped to each system's own rules. Each Ready ERP gets its own PowerPoint deck for the results call;
the decks are internal and shown only on the call, never sent or posted. The pages say "20 key access risks" and give
at most a couple of generic examples until the list is final.
Each check runs against a finished, signed-off release only. The check never reads systems/ live; the risks are
exported from the finished release (PLAN section 6).
```

## 1. The form

```
The site's form copy now lives in pages/starter-pack.md (moved 2026-12-04 for the build; that file wins, and its system
list holds all nine Ready systems, W-0240). This section stays as the record of the decisions behind it.
```

```
Four fields, all required, labels always visible (ban 12, ban 25, standards 3.17). Honeypot and rate limits (W-0007).
System field: Ready systems only, no Other (Connor, 2026-11-26, W-0100; replaces W-0044). A note under the field sends
anyone on another system to the design partner offer. Same list and order as the demo form and pages/erp-systems.md;
the build reads the Ready list from one shared list so they never drift apart. Every request gets the upload link email
(section 4). Sections 3 and 3a are unused while the form lists Ready systems only.
The three extras (UAR readiness checklist, sample access review report, and a sample access risk report for the
system picked) are built before launch and sit on the form as optional, unticked boxes; they go out with the upload
link email (W-0082, W-0134). The sample access risk report is an .xlsx with pivot tables plus a short PDF on how to
read it: about 30 made-up users, 10 sensitive access and 5 SoD risks tailored to that system, with mitigation and
role clean-up suggestions (synthetic data only, SEC-007).
```

**Heading:** Request Your Access Risk Check

**Label:** Name

**Label:** Work email

**Hint:** We send your upload link and call booking here.

**Label:** Company

**Label:** Which system?

**Options:** Oracle NetSuite; SAP Concur; Oracle Fusion Cloud; Microsoft Dynamics 365 Business Central

**Note (always shown under the field):** Running another system? We build its ruleset and Risk Analysis engine with design partners. See the Design Partner Offer.

```
The hint is plain text tied to the field with aria-describedby, so screen readers hear it too (standards 3.17).
"See the Design Partner Offer" links to /erp-systems#design-partners.
```

**Checkbox, unticked, optional:** Email me when [Company] publishes a new ruleset or resource. You can unsubscribe at any time. [Company], [mailing address], privacy@[TBD domain].

```
The marketing opt-in is separate and unticked (CAN-SPAM, GDPR; PRV-019 no pre-ticked boxes). Without it we send only
the emails this check needs.
```

### Extras (optional, unticked)

**Checkbox, unticked, optional:** Also send the UAR readiness checklist

**Checkbox, unticked, optional:** Also send a sample access review report

**Checkbox, unticked, optional:** Also send a sample access risk report for my system

**Button:** Request My Access Risk Check

**Sending state (button disabled, standards 3.7):** Sending

```
Every button is in Title Case (Connor, 2026-11-25, W-0083). The visitor sends no data with the form; the export only
ever goes through the secure upload link (WEB-020).
```

### Errors

- **Name:** Enter your name.
- **Work email:** Enter an email address, like name@company.com.
- **Company:** Enter your company's name.
- **Which system?:** Pick the system you run.
- **Too many requests:** That's a lot of requests from one place. Wait a few minutes and send it again.
- **Server error:** The request didn't go through on our side. Send it again, or email sales@[TBD domain].
- **Bot check failed:** The security check didn't go through. Wait for it to finish, then send the request again.
- **Bot check running:** The security check is still running. Give it a moment, then send the request again.

## 2. The privacy notice

One line, directly under the button, the same shape on every form (WEB-010):

> We use these details to set up your access risk check and, if you tick the box, send our updates. Privacy Policy.

```
"Privacy Policy" links to /privacy. Demo and contact form version: "We use these details only to arrange the call and
follow up on it. Privacy Policy." The export itself is covered by the page's Your Data section, the upload page, and the
privacy policy (PRV-015, counsel reviews). The lead data and the prospect exports go in the PII inventory (PRV-001) before
the form goes live.
```

## 3. The "Other" reply

Shown on the thank you page when Other is picked (`pages/thank-you-starter-pack.md`), and sent as an email from a person on the team within one business day. Terms are the design partner terms on the pricing page (W-0025).

**Subject:** Mapping [system name] with [company]

> Hi [first name],
>
> Thanks for requesting an access risk check. We can't run it on [system name] yet. Our ready rulesets today cover NetSuite, Oracle Fusion Cloud, Microsoft Dynamics 365 Business Central, and SAP Concur. [LAUNCH CHECK]
>
> We'd like to map [system name] with your company as a design partner. You'd send us an export of the system's roles and entitlements and join a feedback call each month in the first year. In return, you get 50% off your first year of the software and 20% off your second, on a two-year term, starting once your ruleset and reporting pass our acceptance check, with nothing to pay for the software before then. [CONFIRM terms with Jorgen, L-034]
>
> If that's worth a 30-minute call, reply with a few times that suit you, or book one here: [TBD booking link].
>
> [Sender first name]
> [Sender title], Countersign
> [TBD business mailing address]

```
Sent from a person's role mailbox (sales@), not a no-reply address. Every email we send, transactional or not, ends with our legal name and postal address (CAN-SPAM, CASL; legal review L-016, W-0149). Keep the upload and results emails strictly about the check: no design partner pitch, or they count as commercial and need the unsubscribe line too. Not a marketing email, so no unsubscribe line,
but the postal address stays in the signature (WEB-017). Any partner quote later must disclose the discount (WEB-008).
The ready list is read from the shared system list at send time, so it always matches the ERP Systems page.
[system name] is the visitor's own text: escape it, and cap its length (W-0007 length limits).
```

## 3a. The "not ready yet" reply

For a system we map that has no ready ruleset yet (W-0044). Shown on the thank you page (`pages/thank-you-starter-pack.md`) and sent at once as a transactional email. When that ruleset is signed off, the upload link email in section 4 goes out, with no extra step for the visitor.

**Subject:** Your [system name] access risk check, once the ruleset is ready

> Hi [first name],
>
> Thanks for requesting an access risk check for [system name]. That ruleset is at the [stage] stage on our ERP Systems page, so we can't run your check yet. We'll email your secure upload link the day the ruleset is signed off.
>
> [Planned systems only: [system name] starts from a customer's own export, so a design partner is the fastest way to a ruleset.]
>
> If your company would like [system name] mapped with your input, we take a few design partners at a time: 50% off your first year of the software and 20% off your second, on a two-year term, starting once your ruleset and reporting pass our acceptance check. The terms are on our pricing page. [CONFIRM terms with Jorgen, L-034]
>
> Book a 30-minute call: [link to /demo]
>
> Countersign
> [TBD business mailing address]

```
[stage] is the system's label from pages/erp-systems.md (In final review, Mapping in progress, Started, or Planned),
read at send time. Never promise a date (P-10). One later email only: the upload link email. Any other email needs the
marketing opt-in. A waiting request is kept until the check is offered, 24 months at most (Connor, W-0082; counsel
confirms), in docs/form-data-retention.md. [system name] here comes from our own list, not visitor text.
```

## 4. The upload link email

Sent by a person on the team from sales@, within one business day of the request (Connor, 2026-11-25, W-0082), from one template for every system. Plain text first, with a simple HTML version that reads the same; no tracking pixels (WEB-014 lean).

**From:** [Sender first name] at Countersign <sales@[TBD domain]> [CONFIRM sender names once WEB-017 is set up]

**Subject:** Your [system name] access risk check: upload link and results call

**Preview text:** Upload your user access reports, then book a 30-minute call to walk through the results.

> Hi [first name],
>
> Thanks for requesting an access risk check for [system name]. Here's how it works.
>
> 1. Export these reports from [system name]: [export steps for this system] [TBD per system]
> 2. Upload them here: [secure upload link]. The link works for 7 days. If it expires, reply to this email and I'll send a new one.
> 3. Book your 30-minute results call: [booking link]. Pick a time at least one business day after your upload, so we have time to run the check.
>
> We run 20 key access risks from our premium [ruleset name], which covers [system release], against your reports. On the call, we show how many of your users and roles hold Critical and High risk access across the 20, and the users, roles, and entitlements behind 5 key SoD conflicts, with suggestions to clean them up. Afterward we send you a short summary of the counts.
>
> We use your reports only for this check, and we delete the reports and the results within 60 days of the upload. If you need an NDA first, reply and we'll sign one before you send anything.
>
> [If they ticked an extra: Download your UAR readiness checklist: [link]] [Download your sample access review report: [link]] [Download your sample access risk report: [link]]
>
> [Sender first name]
> [Sender title], Countersign
> [TBD business mailing address]
>
> You're getting this because you requested an access risk check at [TBD domain]. [If they ticked the opt-in: You also asked for updates when we publish a new ruleset or resource. Unsubscribe: [link]]
>
> [TBD legal entity], [TBD business mailing address]

```
[secure upload link]: WEB-020 (encrypted, expires in 7 days, malware scan, strict file validation, DB-011 format checks).
[export steps for this system]: one short export guide per ready system, written with its ruleset [TBD per system].
[ruleset name] and [system release] come from that system's finished release at send time (NetSuite today: NetSuite
Standard Ruleset v1.0, NetSuite 2026.2). "Premium" describes the ruleset, never a plan name, unless PRD-027 makes it one
(W-0082). Extras: signed, expiring links (7 days, INF-009 private storage), never attachments.
[booking link]: a plain link to the calendar tool, never an embed (PRV-019).
CAN-SPAM: the postal address is required in any marketing email; it's in every email here so the template is one.
No emoji anywhere (standards 3.13).
```

## 5. The results email

Sent after the call by the person who ran it.

**Subject:** Your [system name] access risk check results

> Hi [first name],
>
> Thanks for your time today. Your results summary is here as a PDF: [secure results link]. The link works for 7 days.
>
> We'll delete your reports and these results within 60 days of your upload, on [deletion date]. If you'd like them gone sooner, reply and we'll delete them now.
>
> If you'd like to see the full ruleset against your processes, book a demo: [link to /demo]
>
> [Sender first name]
> [Sender title], Countersign
> [TBD business mailing address]

```
The results summary holds counts of users and roles by risk and ranking, no user or role names (W-0095, W-0099; names are
shown on the call only, W-0131), but it still
comes from the prospect's data, so it goes by the same secure, expiring link as the upload, never as an attachment. [deletion date] comes from the retention job (docs/form-data-retention.md), not typed by hand.
```
