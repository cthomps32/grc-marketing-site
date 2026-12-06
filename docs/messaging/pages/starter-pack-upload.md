```
Page 15b of sitemap.md. Route /starter-pack/upload. noindex, not in the XML sitemap. Reached only from the upload link
email (../lead-magnet.md section 4); the link is /starter-pack/upload#t=<token>. Design and checks: docs/forms.md
section 9 (W-0161). Artboards: Starter Pack Upload and Starter Pack Upload: States (W-0285);
the canvas wins (W-0157). Accepts CSV only (W-0161).
[system name] and [company] come from our own records for that link, never from the URL.
Every state below replaces the Upload Form block; the header and footer stay.
```

Voice: plain (copy-moves.md, the plain zone)

## Meta

Title: Upload Your Reports | Countersign

Meta description: Upload the user access reports for your free access risk check.

## Checking State

```
Shown while the page checks the link. Announced politely to screen readers (role="status").
```

Checking your upload link.

## Upload Form

# Upload Your [system name] Reports

For [company]'s free access risk check. Upload the CSV reports from the export steps in our email. You can upload up to 5 files.

Label: Your name

Hint: We record who accepted the terms for your company.

Label: Reports (CSV files)

Hint: CSV only, up to 20 MB each. Names and email addresses are optional: our email shows how to swap them for user IDs.

Checkbox: I agree to the [Free Access Risk Check Terms](/starter-pack/terms) on behalf of my company.

```
The box is unticked and required. "Free Access Risk Check Terms" links to /starter-pack/terms (opens in the same
tab; the page keeps the link valid).
Ticking records time, name, company, and terms version (L-007). [TBD, legal review Question 4: the EU and UK line
from the terms page shows here too until counsel approves.]
```

Button: Upload My Reports

We use your reports only for this check and delete them and the results within 60 days of the upload. [Privacy Policy](/privacy).

### Form Errors

- Your name: Enter your name.
- Reports: Choose at least one CSV file.
- Terms box: Tick the box to accept the terms for your company.
- Summary: Fix these fields to upload your reports.
- Required: (required)

```
Error summary at the top on submit, as on every form (standards 3.17). Summary and Required added by Claude
(2026-12-04), worded as on the other forms; Connor to confirm.
```

## Uploading State

```
One progress bar per file, each with a text label for screen readers; the button is disabled.
```

Uploading [file name]: [percent]%

Checking your files. This can take a minute.

## File Problems

```
Shown inline under the Reports field, one line per file that failed. The other files keep their place.
The visitor fixes the file and uploads again; the link still works.
```

- **Wrong file type:** [file name] isn't a CSV file. Save it as CSV (comma separated) and upload it again.
- **Too large:** [file name] is over 20 MB or 250,000 rows. Split it into smaller files, or reply to our email and we'll help.
- **Missing columns:** [file name] is missing these columns: [column list]. Check the export steps in our email, then upload it again.
- **Too many files:** You can upload up to 5 files. Remove one and try again.
- **Malware found:** Our scan flagged [file name], so we deleted it. Check the file with your IT team, then upload a clean copy.
- **Upload failed:** [file name] didn't finish uploading. Check your connection and try again.

## Success

# Thanks, We Have Your Reports

We're running your check now. If you haven't booked your results call yet, use the booking link in our email. Pick a time at least one business day from now.

We delete your reports and the results within 60 days of the upload, or sooner if you ask.

```
No button: the next step is the booking link in the email. [TBD: add a Book a Time button once the calendar tool is
picked, legal call 10.]
```

## Link Expired

# This Upload Link Has Expired

Upload links work for 7 days. Reply to our email and we'll send you a new one.

## Link Already Used

# These Reports Are Already Uploaded

This link was used to upload your reports, so it won't take more files. To add or replace a file, reply to our email and we'll send a new link.

## Link Not Recognized

```
Missing token, mistyped link, or a token we don't know. Same wording either way, so the page doesn't say which.
```

# We Can't Find This Upload Link

Check that you opened the full link from our email. If it still doesn't work, email sales@[TBD domain] and we'll send a new one.

## Too Many Tries

That's a lot of uploads from this link. Wait a few minutes and try again.

## Server Error

Your upload didn't go through on our side. Try again, or email sales@[TBD domain].

## No JavaScript

```
Shown in <noscript>; the upload needs JavaScript because files go straight to secure storage.
```

This page needs JavaScript to upload your reports securely. Turn it on and reload the page, or email sales@[TBD domain] and we'll find another way.
