# Article 2 (sensitive access): LinkedIn post

**Status:** draft 1, 2026-11-26. From Connor's profile, with the carousel (`article-2-carousel.md`) as a document post. Best fit: the NetSuite User Group.

---

Ask finance who can change vendor bank details. Then pull the list.

In NetSuite accounts I've tested, the real list has been longer than finance expected. That one permission is enough to redirect a vendor's next payment, and the normal payment run does the rest. No SoD conflict needed.

That's why sensitive access gets its own review, separate from SoD. A few others I keep finding:

1. Everyday finance users holding Set Up and Maintain Workflows or Accounting Preferences, where a single change can switch an approval off for the whole account.
2. Broad export and saved search rights over SSNs, vendor Tax IDs, and bank data.
3. Integration users built with far more than the integration needs.

Our NetSuite ruleset ranks 70 single-permission rules Critical. I wrote up how we rank them, a dozen examples, and what to do with the people who hold them. Link in the first comment.

#NetSuite #SOX #ITAudit

---

**First comment:** Why one NetSuite permission can be a finding on its own: [article link]

(Word count, post body: about 140.)
