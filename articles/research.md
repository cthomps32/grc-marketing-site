# Article Research

**Purpose:** the research behind the system articles on the Countersign site and their LinkedIn posts. Read this before drafting any article. Facts are paraphrased from the sources listed beside them; recheck any fact older than six months before it goes in a published article.

**Researched:** 2026-11-26. **Base set:** NetSuite. Every other system reuses the same five topics (see `PLAN.md`).

---

## 1. What performs on LinkedIn

### Format

| Finding | Source |
|---|---|
| Native document posts (PDF carousels) are the top LinkedIn format, averaging about 6.6% to 7.0% engagement in 2026. | [Socialinsider 2026 benchmarks](https://www.socialinsider.io/blog/linkedin-content-study/), [Social Media Today](https://www.socialmediatoday.com/news/report-shows-document-posts-on-linkedin-see-more-engagement/816551/) |
| Company page posts are only 1-2% of the feed (down from 7% in 2021). Personal profiles carry reach. | [Sales and Marketing Engineers](https://www.salesandmarketingengineers.co.uk/the-ultimate-linkedin-posting-guide-for-2026) |
| Text-only posts from people outperform the image posts employees default to, because they read as authentic and not promotional. | [DSMN8, 500k-post dataset](https://dsmn8.com/?p=24730) |
| External links reportedly cut distribution (one guide says by about 60%). Keep the article on our site; post a native carousel or text post and put the link in the first comment. | [Digital Applied](https://www.digitalapplied.com/blog/linkedin-algorithm-2026-engagement-strategy-guide) |
| The first 60 to 90 minutes matter. Post when someone can reply to every comment. | [River Editor, 300 posts tested](https://rivereditor.com/blogs/2026-linkedin-algorithm-what-works-300-posts-tested), [Whitehat SEO](https://whitehat-seo.co.uk/blog/increase-engagement-on-linkedin) |
| Detailed first-person experience beats generic advice. | [DEV, 2026 algorithm testing](https://dev.to/synergistdigitalmedia/linkedins-2026-algorithm-the-engagement-bait-era-is-finally-over-68) |
| Accounts that switched to AI-first writing saw reach collapse; readers spot stock openers like "Three things I learned from" and closing rhetorical questions. | [Heyzine-hosted report](https://cdnc.heyzine.com/flip-book/pdf/54b910c76620e6d2f5b6b562975bf64d62f93425.pdf) |

**Connor's own past posts (all document posts in NetSuite LinkedIn groups):** vendor master data 1,805 impressions, System Notes audit trail 1,234, sensitive access 1,067, all in the NetSuite User Group. The same posts in the smaller NetSuite GRC group got 31 to 59. Narrow, practical NetSuite topics posted to the large user group did best. See `voice-samples.md`.

**How we use it:** each article gets (1) the full article on our site, (2) a 6 to 10 slide PDF carousel of its key points, and (3) a first-person text post from Connor's profile, link in the first comment.

### Topics and angles that do well in GRC and IT audit

- **The auditor's follow-up questions.** A well-shared post listed what auditors ask after they read the policy: who did the review, when, what population, were all in-scope systems covered, and were exceptions fixed. Lesson: write from the tester's chair. ([Hamza Munir post](https://pk.linkedin.com/in/hamza-munir-381900252))
- **Plain explainers of one control.** "UAR in ITGC" style posts (objective, steps, evidence, key takeaway) get reshared widely by IT audit people. ([Uje G. activity](https://ca.linkedin.com/in/uje-g))
- **Named failure modes.** Rubber-stamped reviews, service accounts missing from the list, terminated users still active, reviews done but never acted on. ([BD Emerson](https://www.bdemerson.com/article/itgc), [tray.ai](https://tray.ai/blog/user-access-review/), [Safeguard](https://safeguard.sh/resources/blog/access-reviews-that-actually-revoke-something))
- **A hard, sourced number up front.** See section 2.
- **Personality.** Troy Fine built a large GRC following partly with audit memes; the GRC Engineering crowd (Ayoub Fandi, Troy Fine) argues for evidence over screenshots. A dry line or a short story from a real engagement helps. ([Podbean interview](https://podbean.com/site/EpisodeDownload/PB15D1F64JWF3Q), [GRC Engineer podcast](https://podcasts.apple.com/us/podcast/grc-engineer/id1775887180))

---

## 2. Hook statistics (sourced)

| Stat | Source |
|---|---|
| KPMG 2026 IT SOX survey: user access review deficiencies are the #1 challenge (36%), key report and IPE deficiencies #2 (28%). | [KPMG, Mastering IT scoping for SOX](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf) |
| Common ICFR adverse findings include untimely access removal for terminated or transferred staff and weak privileged access controls. | [KPMG, IT controls and ICFR](https://kpmg.com/us/en/articles/2024/it-controls-and-icfr.html) |
| Most common ITGC findings: terminated users whose access outlived them, shared admin accounts nobody can tie to a person, and reviews performed but never acted on. | [BD Emerson](https://www.bdemerson.com/article/itgc) |
| Companies often assume the SaaS provider's SOC report covers user access to their own instance. It does not. | [BD Emerson](https://www.bdemerson.com/article/itgc) |
| PCAOB staff report 2025 Part I.A deficiency rates fell across several firm categories. Use carefully: it cuts against "audits are getting worse" framing. | [PCAOB](https://pcaobus.org/news-events/news-releases/news-release-detail/pcaob-staff-update-on-2025-inspections-of-public-company-audits-shows-continued-audit-quality-improvement) |

Do not use the "39% of audits flagged" or "stock drops 2-5% on material weakness" figures that show up on vendor blogs; they are unsourced there.

---

## 3. Findings by article topic

### Topic 1: Access model

- NetSuite permissions are grouped by type (Transactions, Reports, Lists, Setup, Custom Records) and assigned to roles; each permission carries a level (View, Create, Edit, Full). ([Netwrix](https://blog.netwrix.com/netsuite-roles-and-permissions), [Oracle permissions overview](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N325094.html))
- Netwrix counts 636 permissions governing 4,923 tasks, searches, and records. Vendor figure; soften or recheck before quoting.
- **Global permissions** sit on the employee record and apply across every role the user holds; where they conflict with role permissions, global permissions win. Oracle's own help says the feature is not preferred. A review that only reads roles misses these. ([Oracle, Global Permissions](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N326630.html))
- Users can hold several roles; conflicts can come from the combination, not any one role.
- **Standard roles** (read 2026-11-26): Oracle publishes each standard role's permissions and levels. Standard roles can't be modified; Oracle says to customize a copy before assigning. The Buyer role has Purchase Order at Full and Item Receipt, Bills, and Vendors at Edit, plus SOAP and REST Web Services at Full and Export Lists. A/P Clerk: Vendors, Bills, and Pay Bills. A/R Clerk: Customers, Invoice, and Customer Payment. Bookkeeper: Vendors, Pay Bills, Check, Customers, Invoice, Customer Payment, Make Journal Entry, and Employees at Edit. Read through a page-reading tool; recheck the A/P Clerk level column on the page itself (its header was unlabeled in the extract). Permissions on certain standard roles changed with 2025.1. ([Oracle Standard Roles Permissions Table](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N295396.html), [Oracle Users, Roles, and Permissions Setup](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/subsect_157590081585.html), [Oracle Reviewing Permissions Assigned to Roles](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N326209.html))
- **Administrator role:** has all permissions at all levels; Oracle recommends a custom administrator role over the standard one. ([Oracle Standard Roles Permissions Table](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N295396.html), [Oracle, The Administrator Role](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/bridgehead_4610746707.html))
- Integrations and AI agents get access through roles too (see topic 2).
- **Replicating for other systems:** same questions every time. What is the smallest right (entitlement)? How is it bundled (role, permission set, duty role)? How does a user get it? What paths skip the role (global permissions, direct grants, delegates, proxies)? Where are data restrictions (subsidiary, business unit, ledger)?

### Topic 2: Why sensitive access matters

- NetSuite's native role model does not flag SoD conflicts or risky single permissions on its own. ([Netwrix](https://netwrix.com/en/resources/blog/separation-of-duties-access-controls/))
- Oracle's own internal-controls guidance: keep Administrator users to a minimum, review role permissions regularly, and record which roles go with each job. ([Oracle, Set Up Internal Controls](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_163040278533.html), [Internal Controls for NetSuite Access](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/bridgehead_1507658939.html))
- Oracle community guidance on what to audit: Full-level permissions, financial transaction permissions, employee record rights, web services, SuiteScript and customization rights, File Cabinet, SuiteAnalytics Workbook, and token-based authentication roles; also inactive employees with active access. ([Oracle Community](https://community.oracle.com/netsuite/english/discussion/comment/16916452))
- **Integrations are changing:** as of NetSuite 2027.1 no new token-based authentication (TBA) integrations can be created for SOAP, REST, or RESTlets; existing ones keep working, with full end of support tentatively 2028.2. New OAuth 2.0 authorization-code integrations need PKCE. ([Oracle TBA for developers](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_156347873375.html), [RSM](https://technologyblog.rsmus.com/technologies/netsuite/netsuite-2026-1-critical-changes-clients-must-address-now/), [Apideck](https://www.apideck.com/blog/netsuite-tba-to-oauth-2-migration))
- **2FA for all employee roles in 2027.1**, per Oracle's release notice. Recheck wording before quoting. ([Oracle notice](https://oracle.hydrogen.sagittarius.connect.product.adaptavist.com/en/cloud/saas/netsuite/ns-online-help/section_158921905537.html))
- **AI agents:** the NetSuite AI Connector Service (MCP) runs AI tools with the connected user's role. Roles need MCP Server Connection and Log in using OAuth 2.0 Access Tokens. Administrator and full-permission roles are blocked. Oracle advises separate, narrower roles for AI connections. The point for our article: an AI agent inherits whatever is wrong with the role. ([Oracle risks and controls](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_9002708453.html), [Oracle required permissions](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_0714080625.html), [Software Reviews](https://www.softwarereviews.com/vendor-technology-notes/netsuite-separates-ai-access-from-ai-choice-that-is-worth-attention-in-any-erp-evaluation))
- Oracle added MCP-ready roles mapped to CFO, Controller, AR Analyst, AP Analyst, and Treasury Analyst (March 2026). ([CPA Practice Advisor](https://www.cpapracticeadvisor.com/2026/03/31/oracle-netsuite-rolls-out-upgrades-to-ai-connector-service/180577/))
- **The 5 to 10 examples come from our own v1.0 ruleset**, by rule name and ranking, not from this file.

### Topic 3: The four areas to control (master data, high-risk configuration, high-risk transactions, sensitive data)

This is Connor's framework, so the article is built from his experience and our ruleset. Supporting points:

- Classic SoD chain: if one person can create a vendor, approve its payment, and reconcile the account, nothing checks the transaction. That is the master data plus transaction argument in one line. ([Netwrix](https://netwrix.com/en/resources/blog/separation-of-duties-access-controls/))
- Configuration that turns controls off is the quiet risk: approval workflows (SuiteFlow), subsidiary and department restrictions, and setup permissions that change how controls behave. Changing a workflow can remove an approval for everyone at once. ([Houseblend](https://www.houseblend.io/articles/en/roles-permissions-netsuite-audit-sod), [Netwrix](https://blog.netwrix.com/netsuite-roles-and-permissions))
- Sensitive data: Advanced Employee Permissions split employee data into Self, Public, Confidential, Compensation, System Access, Record Full, and Administration. Good worked example for "sensitive data" in NetSuite. ([Oracle permissions overview](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N325094.html))
- Data exports (saved searches, workbooks, CSV export) belong here too; tie to our sensitive access rules for exports.

### Topic 4: Mitigating controls for SoD risks

- Mitigating controls are usually detective: they catch misuse of a conflict in time to fix it before loss or misstatement. Removing the conflict (preventive) is still better. ([SAPinsider](https://sapinsider.org/designing-effective-mitigating-control/))
- Two kinds: system mitigation (configuration blocks the misuse, monitored through change control) and manual mitigation (someone reviews a report). System mitigation costs more to set up. ([Mastering SAP](https://masteringsap.com/designing-effective-mitigating-control/))
- Design the control around what could actually happen if the conflict were used, and cover every path. ([Mastering SAP](https://masteringsap.com/designing-effective-mitigating-control/))
- A common audit dispute: a detective control reduces the risk but does not remove the conflict. Example: CEO and board approval of journal entries helps but leaves the conflict in place. ([Zluri](https://www.zluri.com/eye-on-identity/segregation-of-duties-journal-entries-audit))
- Auditors want a full trail for accepted SoD risk: the conflict identified, assessed, mapped to the process, tied to a specific control with owner and frequency, and evidence that it ran. ([NHI Mgmt Group](https://nhimg.org/articles/segregation-of-duties-is-becoming-a-continuous-identity-control/))
- A year-end manual review cannot restore reliance on automated controls the system supports. ([BD Emerson](https://www.bdemerson.com/article/itgc))
- Keeping some conflicts with mitigating controls, rather than chasing zero, is an accepted approach when management shows the residual risk is evaluated and controlled. ([EY via Scribd](https://www.scribd.com/document/341756178/Segregation-of-duties-EY-pdf); secondary copy, recheck before citing)
- NetSuite tools for mitigation: SuiteFlow approval workflows, subsidiary and department restrictions, system notes (who changed what, when, and by which role), and the Login Audit Trail. ([Houseblend](https://www.houseblend.io/articles/en/roles-permissions-netsuite-audit-sod), [Netwrix](https://blog.netwrix.com/netsuite-roles-and-permissions))
- Small NetSuite finance teams often can't split duties. That is the honest angle for this article.

### Topic 5: What to test in a UAR, and at what granularity

- Auditors check not just that access was reviewed but that access marked for removal was removed, and when. ([Zluri](https://www.zluri.com/eye-on-identity/user-access-reviews-best-practices-successful-audits))
- SOX reviews need attestation at more than one level (reviewer, then owner and management sign-off). ([Zluri SOX UAR](https://www.zluri.com/blog/sox-user-access-review))
- Population completeness: a real case had 18 people with direct database access who never showed up in reviews. Service accounts and app-local accounts are the usual gaps. ([Zluri SOX UAR](https://www.zluri.com/blog/sox-user-access-review), [tray.ai](https://tray.ai/blog/user-access-review/))
- Rubber-stamping is a data problem: reviewers approve everything when they get entitlement names they can't read, no usage data, and nothing that ranks risk. Put the riskiest entitlements at the top. An all-approve, no-comment review reads as low-quality evidence. ([SecurityWeek](https://www.securityweek.com/your-line-business-hates-access-certifications-you-should-too/), [Zluri annual UAR](https://www.zluri.com/eye-on-identity/annual-user-access-review-procedure-audit-compliance), [Safeguard](https://safeguard.sh/resources/blog/access-reviews-that-actually-revoke-something))
- Self-review must go to another reviewer. ([Zluri annual UAR](https://www.zluri.com/eye-on-identity/annual-user-access-review-procedure-audit-compliance))
- Role-level review is faster but only works if the roles themselves were reviewed at the entitlement level. ([Linford & Co](https://linfordco.com/blog/user-access-review-best-practices/))
- Privileged access gets its own, more frequent review. ([Zluri ITGC](https://zluri.com/blog/itgc-audit))
- **NetSuite granularity checklist** (from topic 1 sources): every role per user, not just the default role; global permissions on the employee record; permission level, not just permission name; subsidiary restrictions; inactive employees still holding roles; integration and AI connector users; last login from the Login Audit Trail (an integration role needs View Login Audit Trail for this, per [1Password's NetSuite setup](https://support.1password.com/saas-manager-netsuite/)).
- The user listing itself is a key report (IPE): show how it was pulled and that it is complete. Ties to the KPMG #2 stat.

---

## 4. Writing rules for every article

**House rules (from `website/docs/messaging/positioning.md`):**
- Voice: technical-dry with proof. "We" for the work, "you" for the reader.
- House words: entitlement (use "permission" only as NetSuite's own term), SoD conflict (never violation or toxic combination), sensitive access rule, ranking (Critical, High, Medium, Low), ruleset, release.
- Never name a competitor. Never say auditors accept our evidence. No unsourced stat. Never: AI-native, platform, unified, seamless, robust, best-in-class, honest, simply.
- Rules appear by rule name, with any ID beside it.

**Connor's rules:** no em dashes; serial comma; never the word "accesses"; fix grammar silently.

**AI tells to strip** (from humanizer, stop-slop, no-ai-slop, and SlopMonster):
- Em dashes and dash pileups.
- Stock words: delve, tapestry, landscape, robust, crucial, pivotal, testament, navigate, leverage, seamless.
- "It's not X, it's Y" contrasts and arguing with nobody ("I'm not saying X, but").
- Rule-of-three lists everywhere; every paragraph the same length.
- Throat-clearing openers and summary closers ("In today's world", "In conclusion", "Ultimately").
- Hedge stacks ("may potentially help to").
- Bold-colon bullet lists for everything; headings that sound like ads.
- Closing rhetorical question or "What do you think?" bait.
- Fix by subtracting, not adding warmth or emoji. ([unslop write-up](https://dev.to/mohamedabdallah14/claude-rewrote-my-resume-and-i-couldnt-send-it-so-i-built-unslop-2hhd))
- Real samples of the author's writing steer a model better than rule lists. ([Anaconda](https://www.anaconda.com/blog/deslopping-ai-prose))

**What makes it sound human:** a specific moment from a real engagement, a named control, a number with its source, a short sentence after a long one, and an opinion the author would defend.

---

## 5. Anti-AI-writing tools reviewed

| Repo | What it does | Notes |
|---|---|---|
| [ItsssssJack/SlopMonster](https://github.com/ItsssssJack/SlopMonster) | Lints copy for AI tells, scores it on a 5-point rubric, has a model from another family rewrite it, then lints again. | Python, MIT, about 1.3k stars. Likely needs a second AI provider's API key. |
| [blader/humanizer](https://github.com/blader/humanizer) | Skill built on Wikipedia's "Signs of AI writing"; 26 patterns. Voice calibration from 2 to 3 paragraphs of your own writing. | MIT, about 73k stars. Best base. |
| [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | Single skill file of rules for removing AI patterns. | Lightweight. |
| [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | Removes 20+ slop patterns while keeping the author's voice; lists what it changed. | MIT. |

**Installed 2026-11-26 (Connor approved option A):** humanizer (commit a32f244, v4.0.0), stop-slop (8da1f03), no-ai-slop (000650b). All MIT. Each SKILL.md and reference file was read first: plain editing instructions, no scripts, no network calls. Copies are in `articles/skills/`. Remote tools can't write to `.claude/`, so Connor moves them to `grc-project/.claude/skills/` if he wants Claude Code to load them automatically.

**Where they clash with our rules (our rules win):**
- humanizer keeps dashes when the writer's sample uses them. Connor's samples have em dashes; our rule is still none.
- no-ai-slop allows 1 or 2 em dashes in long drafts. Ours: none.
- stop-slop says to cut every adverb and every passive sentence. Too strict for audit writing, where passive voice is sometimes the accurate choice ("access was removed on March 3"). Treat as a strong lean, not a ban.
- no-ai-slop allows a curated "honestly" or "simply"; our house words list bans "honest" and "simply" outright.

**Order of use per draft:** the voice skill drafts, then humanizer marks and rewrites tells, then no-ai-slop's eval.md checks the result, with stop-slop's phrase lists as a final scan.

---

## 6. Business Central (researched 2026-11-26)

System facts come from `systems/business-central/access-model.md` (sources cited there by number) and the v1.0 ruleset. Added for the articles:

- SUPER can read, use, update, and delete all data and all application objects within the license, and Business Central requires at least one user with SUPER in each database. SUPER (DATA) covers all data, typically for an accounting manager who doesn't change Business Central. ([Microsoft, Special permission sets](https://learn.microsoft.com/nb-no/dynamics365/business-central/dev-itpro/administration/administration-special-permission-sets), [Microsoft, Special permission sets (th-th)](https://learn.microsoft.com/th-th/dynamics365/business-central/dev-itpro/administration/administration-special-permission-sets))
- A Team Member user given SUPER is still limited by the Team Member license. ([Microsoft, access controls](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/public/access-controls-d365-business-central))
- The change log only logs tables and fields you specify, and you activate it on Change Log Setup; turning it on or off is itself logged. ([Microsoft, Auditing changes](https://learn.microsoft.com/dynamics365/business-central/across-log-changes), [Microsoft (en-ca)](https://learn.microsoft.com/en-ca/dynamics365/business-central/across-log-changes))
- Changes to the Permission, Permission Set, User, User Property, Tenant Permission Set Rel., and Change Log Setup tables are always logged and can't be turned off from Change Log Setup. ([Microsoft, Security auditing](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/security/security-auditing))
- The change log is turned off while Business Central upgrades to the next version. ([Microsoft (ko-kr)](https://learn.microsoft.com/ko-kr/dynamics365/business-central/across-log-changes))
- Broad standard sets: a partner write-up says D365 Business Full Access includes many other sets and gives wide access ([Stoneridge](https://stoneridgesoftware.com/understanding-permission-sets-in-dynamics-365-business-central/)); a partner warns most licenses give new users full access by default unless License Configuration is changed (access-model.md source 21). Both secondary; soften when used.

---

## 7. Oracle Fusion Cloud (researched 2026-11-26)

System facts come from `systems/fusion-cloud/access-model.md` (sources cited there by number) and the v1.0 ruleset (26D). Added for the articles:

- By default, auditing is disabled for all applications; enabling it needs the Manage Audit Policies privilege. ([Oracle, Audit Policies (Financials 24B)](https://docs.oracle.com/en/cloud/saas/financials/24b/fafcf/audit-policies.html))
- Business objects and attributes must be configured before audit is enabled, or auditing stays inactive; the Audit Level setting then turns it on. ([Oracle, Audit Policies (Sales)](https://docs.oracle.com/en/cloud/saas/sales/oasal/audit-policies.html), [Oracle, Set Up Auditing (26A)](https://docs.oracle.com/en/cloud/saas/applications-common/26a/facia/set-up-auditing-for-oracle-fusion-applications.html))
- Setting Audit Level to None stops auditing, and Oracle specifies no retention period for audited data. ([Oracle, Audit Policies (HCM 24B)](https://docs.oracle.com/en/cloud/saas/human-resources/24b/faich/audit-policies.html))

---

## 8. SAP Concur (researched 2026-11-26)

System facts come from `systems/sap-concur/access-model.md` (SAP's pages saved in `systems/sap-concur/concur-sources-2026-11/`, cited there by number) and the v1.0 ruleset (SAP Concur 2026.11). Outside facts used in the articles are the shared UAR, SoD, and SOX sources in sections 2 and 3 above; no new outside sources were added.
