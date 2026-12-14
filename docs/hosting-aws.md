# Hosting on AWS: Setup Spec

**Status:** decided by Connor, 2026-12-14 (W-0300; Daniel advises, W-0153). Built about two weeks before selling starts
(W-0147). The site goes in the app's AWS production account (W-0297). This file says what to build; the infrastructure
code lives with the app's, not in this repo.

**Rule for every choice below:** the site sits in front of an enterprise GRC product, so each layer fails secure, nothing
is public that doesn't need to be, and nothing relies on one control alone.

## 1. Shape

```mermaid
flowchart LR
  V[Visitor] -->|HTTPS| W[AWS WAF]
  W --> CF[CloudFront]
  CF -->|"OAC, GET pages"| S3[(S3: build/client, private)]
  CF -->|"OAC, SigV4, /api/forms/*"| L[Lambda Web Function: form handlers]
  L --> D[(DynamoDB: rate limits, TTL)]
  L --> SM[Secrets Manager]
```

## 2. Decisions (W-0300)

| | Decision | Why | Not chosen |
|---|---|---|---|
| A | Form functions are a **Lambda Web Function** (regional endpoint) behind CloudFront, locked with **origin access control** (origin type `lambda`, signing `always-amz-auth`, SigV4) | CloudFront signs every origin request, so nothing but our distribution reaches the functions, and plain HTML form posts still work (forms.md: forms work without JavaScript). That is what makes `CloudFront-Viewer-Address` safe to trust for rate limits | API Gateway plus a secret origin header (the secret is the only gate, and a leaked secret lets anyone forge the visitor IP); a Lambda function URL with OAC (needs a body hash header no plain form can send) |
| B | **Two-layer CSP.** Each page carries its own policy as a meta tag, with the SHA-256 hash of each of its inline scripts (`scripts/csp.ts`, at build); CloudFront's response headers policy adds a header CSP with the rules a meta tag can't set (`frame-ancestors`) plus HSTS and the other headers (`scripts/security-headers.ts`) | No `unsafe-inline` anywhere, and each page allows only its own inline scripts plus Turnstile's one approved origin (on every page, since in-site links don't reload the policy). CloudFront caps a CSP header at 1,783 characters, and every page's hashes differ, so one header can't hold them | One header policy with every hash (too long); a CloudFront Function per page (more moving parts) |
| C | **AWS WAF on**, attached to the distribution | A second rate limit and known-bad-traffic filter in front of our own (W-0260 caps stay) | No WAF |
| D | **One US region**, the same one as the app's production account, and not an opt-in region (OAC can't sign into one) | Subprocessors and the privacy policy list one location; one region keeps logs and data together | A region apart from the app's |

The region name is still `[TBD AWS region]` on Subprocessors until it's copied from the app's account.

## 3. CloudFront

- **Origins:** the S3 bucket (OAC, origin type `s3`) and the Lambda Web Function (OAC, origin type `lambda`).
- **Default behavior (pages):** GET and HEAD only; redirect HTTP to HTTPS; the response headers policy from
  `build/cloudfront-response-headers-policy.json` (written at every build; do not edit by hand).
- **`/api/forms/*` behavior:** POST allowed; caching off; an origin request policy that forwards
  `CloudFront-Viewer-Address`, `Origin`, `Sec-Fetch-Site`, and `Content-Type`, and no cookies or query strings.
  Without the first, every post is refused (`no_client_ip`); without the next two, the origin check refuses it (W-0258).
- **Clean URLs:** a viewer request CloudFront Function maps `/pricing` to `/pricing/index.html` and answers
  `/pricing/` with a 301 to `/pricing` (site-stack 13). `scripts/serve-static.ts` does the same locally; match it.
- **Real 404:** custom error responses turn S3's 403 and 404 into `/404.html` with status 404.
- **TLS:** ACM certificate, minimum security policy `TLSv1.2_2021`, HTTP/2 and HTTP/3.
- **Logging:** standard logs to a private S3 bucket, kept 90 days [CONFIRM retention with counsel, form-data-retention].

## 4. S3

- Block Public Access on, at the account and the bucket (standards 5.11). Readable only by the distribution, through OAC.
- Encryption at rest (SSE-S3 or KMS), versioning on so a bad deploy can be rolled back.
- Deploy `build/client` only (site-stack 13): never `build/server` or the two JSON files beside `client`.

## 5. Lambda Web Function

- Resource policy allows only the CloudFront service principal for this distribution (`AWS:SourceArn`).
- Reserved concurrency caps it, so a flood can't run up cost or starve the app's functions.
- Its role reads only its own secrets and writes only its own DynamoDB table and log group (least privilege).
- Secrets (the IP hash key, the Turnstile secret, email provider keys) live in Secrets Manager, read through the one
  settings module (standards 1.10). None in code, environment files, or commits.

## 6. AWS WAF

- AWS managed rule groups: Core rule set, Known bad inputs, and the Amazon IP reputation list. The core rule set starts
  in **count** mode for a week, then moves to block once its matches are reviewed, so it can't drop real leads unseen.
- A rate-based rule on `/api/forms/*` per IP, set above our own per-source limit (`RATE_LIMITS` in `app/config/site.ts`)
  so ours decide normal cases and WAF catches floods. Starting point: 100 requests per 5 minutes per IP [CONFIRM after a
  week of logs].
- WAF logs to the same private log bucket. Alerts on block spikes join the forms alerts (forms.md section 10).

## 7. Deploys

- From CI with short-lived credentials (OIDC role), never long-lived access keys.
- `aws s3 sync build/client` then a CloudFront invalidation. HTML is cached briefly; hashed files under `/assets` long.
- CloudTrail is on for the account already (app); the site adds nothing to it.

## 8. Checked in the repo

- `tests/security-headers.spec.ts`: every page has its policy meta and the headers, and loads with no policy violation.
- `scripts/csp.test.ts`: hashes, the Turnstile allowance on form pages only, the header list and CloudFront's match.
- `app/forms/rateLimit.server.test.ts`: the visitor IP comes only from `CloudFront-Viewer-Address`.
