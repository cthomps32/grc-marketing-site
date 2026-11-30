# Article 4 (mitigating controls): LinkedIn post

**Status:** draft 1, 2026-11-26. From Connor's profile, with the carousel (`article-4-carousel.md`) as a document post. Best fit: the NetSuite User Group.

---

A signed review isn't a mitigating control if the reviewer can change what they're reviewing.

I've seen mitigating controls fail in testing on exactly that: the person performing the control had access to the records, data, or settings they were overseeing. I've also seen them fail because they covered one path when the conflict had several.

In NetSuite, a few paths to check:

1. Vendor bank details live on the vendor record and in Electronic Bank Payments entity bank records. Reviewing one misses the other.
2. A check needs no AP bill, so a review of bills doesn't cover someone who can create a vendor and write it a check.
3. A CSV import can switch off the workflows on the records it loads. Your approval workflow never sees them.

And if a workflow is your control, whoever can change the workflow is part of the control.

Full write-up on system versus manual mitigation, and what holds up in testing, in the first comment.

#NetSuite #SOX #ITAudit

---

**First comment:** Mitigating SoD conflicts in NetSuite: what holds up in testing: [article link]

(Word count, post body: about 150.)
