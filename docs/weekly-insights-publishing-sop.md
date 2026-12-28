# GTI Weekly Insights Publishing SOP

## Purpose
Publish every distinct, evidence-led Global Trade Intell Insights article Anil supplies, requests or has prepared for the reporting period in the existing website design. A weekly release may contain multiple articles; there is no one-article-per-week cap. The publishing process is authorised to commit a qualifying article directly to the production branch after all editorial, integrity and technical release gates below pass. Do not request routine article-by-article approval for ordinary, compliant articles. However, the mandatory pre-publication integrity and sensitivity gate in this SOP overrides automatic publication: any material risk or unresolved concern must be brought to Anil's attention and the article must remain unpublished pending his decision.

## Website and repository
- Website: https://www.globaltradeintell.com
- Repository: aniltrivedi99-ai/global-trade-intel
- Production branch: main
- Article data: src/data/articles.ts
- Existing article layout and SEO rendering: src/pages/Insights.tsx, src/pages/InsightDetail.tsx, src/components/SEO.tsx
- Production build pre-renders /insights and every article route. The build script regenerates dist/sitemap.xml from the article records and includes article last-modified dates. Do not manually edit or replace public/sitemap.xml for a new article.

## Editorial selection and research
1. Review official regulatory, customs, trade-policy, market-access, product-compliance, export/import, finance and logistics developments published or officially announced in the preceding seven days. The weekly regulatory watch scope is North America, South America, Europe, Africa, Gulf/GCC, Indian Subcontinent, ASEAN, broader Southeast Asia (kept separate from ASEAN where relevant), East Asia, and Australia & New Zealand.
2. Identify every distinct candidate article supplied or requested for the reporting period, including separate numbered topics from Weekly Regulatory Watch extracts Anil provides. Develop each eligible topic into an original GTI article; a prewritten standalone draft is not required where Anil has supplied source material and requested publication. Prefer primary government, regulator, customs, official gazette, treaty, standards-body or international-organisation sources. There is no one-article-per-week limit.
3. Verify the exact legal or policy status, publication date, effective date/deadline, affected product/sector, scope, exceptions and affected party. Distinguish final measures from draft proposals, investigations, customs registration, guidance and media reports. Never turn a proposal or investigation into a rule in force.
4. Include at least three working HTTPS source URLs, preferably primary official sources. Open and check each source. Do not invent sources, quotes, dates, duties, tariff codes, eligibility criteria or market statistics.
5. Aim for a 350–500-word main article body, excluding FAQs and source list. Write for business readers with practical exporter/importer implications and actions. Avoid filler, keyword stuffing, generic AI prose, unverified forecasts and legal conclusions.
6. If there is no sufficiently important, verifiable weekly development, choose a useful evergreen trade/compliance/market-access explainer supported by current official sources. If even that cannot be properly evidenced, do not publish; report the reason and provide a proposed topic for the next cycle.

## Mandatory pre-publication integrity, conflict and sensitivity gate
Complete this gate on the full draft before creating or committing its article record. Review the headline, article body, examples, FAQs, source quotations, images and alt text, SEO title/description/keywords, and any named people, companies, countries or groups. This is a mandatory release gate, not an optional editorial check.

### A. Copyright, plagiarism and third-party rights
- Write original GTI analysis in your own words. Do not copy, closely paraphrase, translate or reproduce another publisher's article, report, newsletter, database, research, chart, table, photograph, infographic or other protected expression.
- Use source links and accurate attribution, but understand that attribution alone does not grant permission to reproduce copyrighted material.
- Keep quotations exceptional, brief, clearly marked and attributed; do not reproduce substantial text or distinctive wording from a source. Prefer factual summaries and independent analysis.
- Use only the existing GTI image assets and aliases authorised in this SOP unless a separately validated asset with documented reuse rights is available. Do not use a web-found image, logo, illustration or chart merely because it is publicly accessible.
- Check that no third-party confidential, proprietary or client-supplied material is being exposed or republished without documented permission.
- If ownership, licence, permission, substantial similarity or fair-use status is uncertain, HOLD publication and notify Anil. Do not decide that attribution alone resolves the issue.

### B. Actual or potential conflicts of interest
- Check whether the draft could create an actual, potential or perceived conflict involving GTI, Anil, a client, prospect, supplier, commercial partner, competitor, sponsor or another financially interested party.
- Look for undisclosed sponsorship, paid placement, referral or affiliate interests, preferential promotion, personal or commercial relationships relevant to the subject, client-sensitive information, or analysis that could improperly favour one party.
- Do not infer that a conflict exists merely because a company is mentioned. Use only known, evidenced relationships. If a material relationship may exist but cannot be determined from available context, HOLD and ask Anil to clarify before publication.
- Do not disclose a client's identity, transaction, documents, non-public business information or engagement details unless publication permission is clearly established.

### C. Harm, fairness, reputation and reader sensitivities
- Do not publish defamatory, disparaging, harassing, threatening, discriminatory, hateful, inflammatory or humiliating content, or unsupported allegations about a named person, business, government, community or organisation.
- Treat allegations, investigations, complaints, court proceedings and regulatory actions according to their verified procedural status. Do not present an allegation as a proven finding, imply guilt without a final finding, or omit material context that would make the account misleading.
- Use respectful, neutral and professional language about nationalities, countries, cultures, religions, communities, caste, race, ethnicity, gender, political groups and other identities. Do not stereotype, demean, provoke or exploit sensitive events or readers' sentiments.
- Avoid sensational headlines, fear-based marketing, ridicule, political advocacy presented as trade advice, and unnecessarily graphic or distressing material.
- Do not include personal data, private contact details, sensitive personal information or identifiable case details unless they are necessary, lawfully and appropriately sourced, and safe to publish. Prefer public institutional contacts over personal data.
- Do not provide dangerous, unlawful or materially misleading instructions. Explain genuine business risks proportionately and distinguish confirmed facts from uncertainty.

### D. GTI SOP, evidence and editorial integrity
- Confirm that the article fits GTI's export-import consulting scope, professional positioning, approved editorial tone and the topic-selection rules in this SOP.
- Check all material claims against the cited sources, including dates, legal status, rates, tariff/HS codes, scope, exclusions, eligibility, deadlines and country of origin. Do not present assumptions, estimates, media claims or AI-generated content as verified facts.
- Do not invent quotations, statistics, legal interpretations, buyer/supplier endorsements, client results, testimonials, market rankings or guarantees.
- Check for factual balance, misleading omissions, duplicate or substantially repetitive coverage, misleading SEO metadata, keyword stuffing, and claims that GTI or a client has performed an action that has not been confirmed.
- A technical or editorial defect that can be corrected without changing the substance may be corrected before publication. If the correction changes a material claim, the evidence is inconclusive, or a requirement in this SOP cannot be met, HOLD and notify Anil.

### E. Decision and mandatory hold procedure
Classify the integrity gate as one of the following:
- **PASS — CLEAR TO PUBLISH:** No material copyright, conflict, harm, sensitivity, confidentiality, factual-integrity or SOP concern remains. Continue with automatic publication; no routine prior approval is required.
- **HOLD — ANIL'S REVIEW REQUIRED:** A credible concern is identified, a material fact or permission is uncertain, a potential conflict cannot be ruled out, or the draft may violate this SOP. Do not commit the article to `main`, do not trigger publication, and do not attempt to bypass the concern by silently rewriting it. Notify Anil before publication with the proposed title/topic, exact flagged passage or asset, risk category, supporting evidence/source, why it is a concern, and the proposed safe options. Wait for Anil's explicit direction before publishing, revising for publication or abandoning the topic.
- **REJECT — DO NOT PUBLISH:** The draft is clearly infringing, harmful, discriminatory, materially misleading, confidential without permission, or otherwise incompatible with GTI's SOP. Do not publish. Notify Anil with the reason and, where appropriate, propose a materially safer alternative topic.

When uncertain between PASS and HOLD, choose HOLD. Absence of evidence of a conflict is not proof of a conflict; do not invent one. Explain what is known and what remains unknown. The no-routine-approval authorisation applies only to drafts that receive PASS.

## Article record
Before editing, fetch the latest complete src/data/articles.ts from main. Reconcile the complete reporting-period intake across current conversation messages, supplied pasted text/attachments, relevant Library files and existing ChatGPT-prepared drafts. Read the exact source material, not just a summary. Cross-check each candidate title, slug, legal instrument, subject and search intent against the existing archive and live Insights URLs.

The controlling publication rule is to include EVERY distinct new article Anil supplies, requests or has prepared for GTI during the reporting period, subject to the exceptions below. A weekly release may contain multiple article records; there is no one-article-per-week limit. When Anil provides numbered sections from a Weekly Regulatory Watch as article material, treat each distinct section as a candidate for a separate Insights article, unless it is already covered or does not add material new information. Develop the supplied source section into original GTI article copy with primary-source verification; a prewritten standalone draft is not required.

For each candidate, classify it as:
- NEW ARTICLE: a distinct subject or a genuinely separate legal/commercial issue not already covered. If it passes the complete pre-publication gate, publish it.
- DUPLICATE / REPEAT: the same article, substantially same subject, legal instrument and search intent already published or included in the current batch. Do not publish a second URL.
- NO MATERIAL CHANGE: same subject with no new legal status, scope, rate, date, procedure, affected party, compliance action or analysis. Do not create a new article merely by rewording or changing the headline.
- UPDATE EXISTING: same existing article subject but with verified, material new information. Update the existing URL in place, preserve its slug, and update dateModifiedISO; do not create a near-duplicate URL. Do this only after checking the change is significant and the article body/SEO remain accurate.
- HOLD / REJECT: insufficient primary-source evidence, a material integrity concern or another failed release gate. Do not publish until resolved or reject as required.

Each NEW ARTICLE must independently pass the complete integrity gate. One HOLD/REJECT candidate must not block unrelated PASS articles unless it affects the whole release or build. Append all eligible NEW ARTICLE PASS records together in one valid TypeScript array edit, with correct commas. Include all PASS records in one production commit where practical. Do not republish records already present, and do not treat a report's topic suggestion as a completed standalone draft; it may be researched and developed as a new article only when it is a distinct, useful candidate and Anil has authorised the report content for GTI Insights. Do not alter or reorder existing article records except an explicitly justified UPDATE EXISTING action.

Every new record must include:
- slug: unique lowercase kebab-case URL segment
- title: clear human-facing headline
- excerpt: specific useful summary (not keyword-stuffed)
- category: one of Trade Policy, Compliance, Market Trends, Supply Chain, Technology
- date: readable publication date in India local date
- dateISO and dateModifiedISO: YYYY-MM-DD using the India local publication date
- autoPublished: true
- readTime
- image, imageAvif, imageWebp, imageAlt
- seoTitle, seoDescription, searchKeywords (4 or more relevant phrases)
- byline: Global Trade Intell Research Desk
- sections: at least 3 meaningful sections, each with unique id, heading and paragraph array; main body at least 300 words
- faqs: 3–5 useful question/answer pairs
- sources: at least 3 checked HTTPS URLs with descriptive source labels
- content: [] when using sections

Use the matching existing imported image aliases already present in src/data/articles.ts:
- Trade Policy: euRegulationsImg / euRegulationsAvif / euRegulationsWebp
- Compliance: complianceChecklistImg / complianceChecklistAvif / complianceChecklistWebp
- Market Trends: emergingMarketsImg / emergingMarketsAvif / emergingMarketsWebp (or aseanFtaImg / aseanFtaAvif / aseanFtaWebp for ASEAN content)
- Technology: aiTradeDataImg / aiTradeDataAvif / aiTradeDataWebp
- Supply Chain: supplyChainImg / supplyChainAvif / supplyChainWebp
Write imageAlt to describe the actual selected image accurately. Do not add new imports or image assets unless the process has an available, validated asset.

## SEO requirements — mandatory for every article
SEO optimisation is a release requirement for every new and materially updated article, not an optional metadata task.

### Search intent and keyword research
- Before drafting, identify the intended reader, target geography, product/sector where relevant, and the single primary search intent the page should satisfy.
- Review current Google Search Console query/page data for GTI, the existing Insights archive, and current search results for the topic. Identify the actual questions and terminology used by exporters, importers, manufacturers and trade professionals. Distinguish informational, compliance/action, market-research and commercial-service intent.
- Select one primary query/topic and a concise set of genuinely relevant supporting phrases. Check existing GTI URLs for overlap and cannibalisation before assigning the topic. Give each article a distinct search purpose; do not create multiple pages targeting substantially the same query and intent.
- Do not invent monthly search volumes, keyword difficulty, traffic estimates or ranking positions. Label any third-party estimate with its source and date. SearchKeywords is a site content/schema field, not evidence that Google uses the meta-keywords tag as a ranking signal.

### On-page content optimisation
- Write a unique, concise, descriptive seoTitle aligned with the search intent. Put the subject/product/regulatory measure early and add “| GTI” only where it reads naturally. Aim for a compact title, but do not treat 60 characters as a hard Google limit; review actual wording and likely search-result display width.
- Write a unique, accurate seoDescription that explains what the reader will learn and why it matters. Avoid keyword lists, repetition, generic claims and promises that the article does not fulfil.
- Ensure the visible H1 clearly describes the article. Use an informative excerpt and descriptive H2/H3 headings that reflect the reader's questions. Use the primary phrase naturally in the title, H1, opening and at least one relevant subheading where appropriate; never force exact-match repetition.
- Provide substantial original analysis and practical information proportional to the topic's complexity: exact legal status, scope, dates, exclusions, affected parties, operational steps, documents, risks and source-backed examples as relevant. Do not pad to a word target. Every material assertion must be supported. A short article is acceptable only when the issue genuinely requires little explanation; thin generic filler is not.
- Include 3–5 useful FAQs that answer real follow-up questions, links to at least three checked primary or authoritative sources, accurate publication/modified dates, a descriptive image alt text, and the relevant Article/Breadcrumb structured data.
- Add 1–3 contextual internal links to relevant existing GTI Insights or service pages where the page renderer supports them. Links must be crawlable, relevant and useful; never invent a URL or force unrelated links.
- Maintain a helpful, people-first editorial standard. Do not mass-produce near-duplicate pages or publish generic text for the purpose of targeting keywords. Original GTI analysis, reliable sourcing and useful trade-specific actions take priority over keyword density.

### Technical SEO and pre-release checks
- Every article must be statically pre-rendered at its final public URL with a unique title, meta description, self-referencing canonical, visible article H1/body, correct Article and BreadcrumbList JSON-LD, working internal/source links and a valid image.
- Build validation must fail if the article route is not pre-rendered, its canonical is missing or points to another URL, or title/description metadata is missing. Validate the production page after deployment, not just the React source.
- Confirm the production page returns HTTP 200, canonical equals its public URL, its sitemap entry and lastmod are present, robots.txt points to the stable sitemap, and its image and source links load. Inspect Google's recorded URL status when the integration is available. Distinguish “unknown to Google”, “crawled”, “indexed” and “ranking”; they are not interchangeable.
- The site’s core routes (home, About, Services, Insights and Contact) must also be statically pre-rendered with route-specific title, description and canonical metadata.

### Performance review and continuous improvement
- Each weekly cycle, use the latest available final Google Search Console data for GTI. Review page and query performance over the latest 28 days and compare with the preceding 28 days when data is available. Report clicks, impressions, CTR and average position, with dates and data limitations.
- Identify (a) indexed pages with impressions but weak CTR, (b) pages ranking around positions 8–30 that may benefit from a factual update, (c) queries with impressions but no clicks, (d) pages with little/no visibility, (e) duplicate/cannibalising intent, and (f) pages whose Google-selected canonical differs from the intended canonical.
- Prioritise changes by business relevance, search intent, evidence, and opportunity—not simply by raw impressions. Recommend or make a metadata refinement only where the title/description is genuinely weak; update page content when the evidence or practical guidance has materially changed. Preserve existing URLs unless a redirect strategy is explicitly justified.
- Inspect new and materially updated URLs through the available Google URL Inspection integration, in batches of up to 20. Report the actual returned status and last-crawl date. Check the stable sitemap's last download, errors and warnings. Do not repeatedly submit an unchanged sitemap as a substitute for useful internal linking or content quality.
- Keep a weekly SEO action log in the publishing completion report: pages reviewed, issues found, fixes made, URLs held for substantive rewrite, and the next highest-priority actions. Never claim an article is indexed, ranking, or improved unless Search Console/URL Inspection data supports the claim.
- Explain that Google controls crawling, indexing, canonical selection and rankings; sitemap submission and technically correct metadata do not guarantee indexing or a particular ranking.

## Release and deployment gates
### Mandatory pre-publication build validation and batch-level error isolation

This is a release gate for every new-article batch and every code/content change that affects the Insights routes or prerendered output.

- **Stage before production:** Prepare the candidate batch on a uniquely named `prepublish/*` branch created from the latest `main`. Do not write new or updated article records directly to `main` before the candidate build passes.
- **Run the production-equivalent check:** A push to a `prepublish/*` branch triggers `.github/workflows/validate-insights-release.yml`. The workflow checks out the exact candidate commit, uses Node.js `24.x` (the Vercel project's configured version), runs `npm install` (matching Vercel's configured install behaviour for this repository; `npm ci` is not usable because the current lockfile omits optional platform-specific esbuild and Rollup entries), and runs the exact production build command `npm run build`. The validator does not modify or commit the lockfile. That command runs Vite and `scripts/prerender.mjs`, including route metadata/canonical checks and sitemap generation. The workflow is validation-only: it has read-only repository permissions, does not write commits, does not deploy to Vercel, and does not change secrets or settings.
- **Require the exact commit to pass:** Wait for a successful validation run whose head SHA exactly matches the candidate branch commit. A successful build of an earlier commit or a different branch is not evidence that the current candidate passed.
- **Correct only safe mechanical defects:** If validation fails, inspect the actual GitHub Actions log and the exact diagnostic. Correct a clearly identified, deterministic mechanical defect on the staging branch (for example, a missing comma between adjacent top-level article objects, an unambiguous syntax/formatting defect, or an incorrect image alias where the matching existing imported asset is certain). Re-run the complete workflow after every correction. Do not automatically or silently rewrite legal claims, rates, dates, HS codes, scope, sources, rights/permissions, conflicts, privacy-sensitive content or other editorial substance. Material uncertainty returns the affected article to HOLD.
- **Isolate article-level failures:** If a defect belongs to one candidate and cannot safely be corrected, remove only that candidate from the staged batch, classify it HOLD with the exact reason, and rerun validation for the remaining eligible PASS articles. Do not omit or block unrelated PASS candidates. If the error is shared by the application, build configuration, dependency lockfile, common asset system or prerender process, treat it as a batch-wide technical blocker and resolve it before promoting any part of the batch.
- **Promote only after validation:** Once the exact staging commit passes, check that its recorded base is still an ancestor of the latest `main`. Promote it to `main` only by a normal fast-forward update. Never force-push. If `main` has moved or the fast-forward is rejected, re-fetch the latest `main`, reconcile/rebase the staging branch without overwriting newer work, and rerun the build workflow on the resulting exact candidate commit before promotion.
- **Keep publishing continuous:** One article HOLD/REJECT or one isolated article-level defect must not stop other eligible PASS articles in the same release. If a shared technical issue prevents a reliable complete build, do not bypass the gate or claim publication; resolve the shared issue and continue the same batch where practical. Report the exact blocker and any isolated candidates.
- **No unrelated changes:** Do not use this process to alter site design, CSS, layout, navigation, homepage, services, contact pages, domains, Vercel settings, GA4 ranking data or unrelated article records. The validation workflow must not introduce a second deployment or perform any publication action.
1. Fetch the latest main branch file and use its current blob SHA. If main moved since retrieval, re-fetch and reconcile instead of overwriting newer changes.
2. Complete the mandatory pre-publication integrity, conflict and sensitivity gate above. Only a PASS authorises automatic publication. HOLD and REJECT outcomes must never be committed or deployed.
3. Ensure every new article record in the release is complete and fact-checked against its sources. Confirm unique slugs, no repeated/no-change subjects, and the autoPublished=true validation requirements above.
4. Create a uniquely named staging branch from the latest main commit, using the prefix prepublish/ (for example, prepublish/gti-insights-YYYYMMDD). Make one valid TypeScript array edit to src/data/articles.ts containing all eligible PASS new records and any approved in-place updates. Do not promote article changes to main yet. Push the staging branch so .github/workflows/validate-insights-release.yml runs. If updating an existing article for material new information, preserve its URL and update only the authorised article record and dateModifiedISO. The user's explicit instruction authorises automatic publication of PASS articles, subject to successful pre-publication build validation.
5. The Vercel Git integration automatically starts the production build after the main-branch commit. Do not claim publication merely because the GitHub commit succeeded.
6. Confirm Vercel deployment target production, branch main, matching commit SHA, and READY state. Confirm www.globaltradeintell.com is an alias.
7. Verify every new or updated public article URL returns HTTP 200 and contains the expected page title, canonical URL, article body, Article/BreadcrumbList JSON-LD and production image URLs. Verify the public sitemap returns HTTP 200, contains every new/updated article URL and its lastmod date, and that robots.txt still points to https://www.globaltradeintell.com/sitemap.xml.
8. If build, deployment, page, canonical, source or sitemap validation fails, do not describe any affected article as published. Diagnose safely; do not push repeated speculative fixes. Notify the user and provide the failure and recovery action.
9. Do not make any unrelated homepage, service, contact, navigation, theme, layout, visual design, domain, Vercel-project or existing-article changes. Do not modify already-published article facts unless separately authorised.
10. Automatic Google sitemap submission is performed by the dedicated GitHub Actions workflow .github/workflows/submit-google-search-console-sitemap.yml, not by a manual weekly step in this publisher. After the article batch is committed to main and Vercel reports the matching commit's Production deployment as successful, Vercel's deployment_status event triggers the workflow. The workflow proceeds only for main + Production + successful state + a commit that changed src/data/articles.ts. Preview deployments, failed deployments and unrelated commits are skipped.
11. The GitHub Action validates the canonical production-domain sitemap and robots.txt, confirms HTTP 200, parses the sitemap, and checks every unique article slug from the deployed src/data/articles.ts is represented by one sitemap URL with lastmod. It confirms robots.txt references https://www.globaltradeintell.com/sitemap.xml. If any validation fails, it must not submit and must fail the Action.
12. Once the live sitemap validation passes, scripts/submit-google-search-console-sitemap.py refreshes the stored Google OAuth token and makes exactly one PUT to the Google Search Console Sitemaps API for property https://www.globaltradeintell.com/ and sitemap https://www.globaltradeintell.com/sitemap.xml. It then performs a GET of that sitemap resource and records the returned lastSubmitted, lastDownloaded, errors and warnings. The workflow does not submit individual article URLs and does not request manual indexing for each page.
13. The Google API connection is enabled with OAuth 2.0 using the minimum scope that Google exposes for sitemap write: https://www.googleapis.com/auth/webmasters. Credentials must be stored only in GitHub Actions repository Secrets: GSC_OAUTH_CLIENT_ID and GSC_OAUTH_REFRESH_TOKEN, with GSC_OAUTH_CLIENT_SECRET optional when issued. Never store OAuth credentials in the repository, GitHub variables, source code, workflow YAML or chat. Use the dedicated personal-use Google OAuth configuration documented in docs/google-search-console-sitemap-automation.md, and do not choose External/Testing for a long-lived token because Google says those refresh tokens expire after seven days for non-basic scopes.
14. The OAuth scope is account-level. The integration code is fixed to the GTI www property and stable sitemap; it only calls the Sitemaps API submit and get methods. Do not use the Google Indexing API for ordinary editorial articles. Google documents that API for JobPosting pages and livestreaming event pages with BroadcastEvent in VideoObject. Google controls sitemap download, crawling, canonical selection and indexing. Sitemap submission is a discovery hint, not a guarantee of indexing. Continue URL Inspection monitoring for every new/updated article and unresolved recent pages, recording actual states, Google-selected canonical, last crawl, sitemap association and referring URLs.
15. The connected IndexGlow and Google Search Console by LT integrations are read-only for this workflow; the IndexGlow submit_sitemap action is not available in the current connection. Do not call an unavailable action or claim it succeeded. The repository-native GitHub Actions integration is the authorised sitemap-write path. It listens for successful Vercel Production deployment_status events on main that changed src/data/articles.ts; it skips preview deployments, failed builds and unrelated commits. It validates the canonical live sitemap and robots.txt before calling the Search Console Sitemaps API and reading status back.
16. The read-only GSC monitor already has the OAuth Desktop client ID and optional client secret stored as GSC_MONITOR_OAUTH_CLIENT_ID and GSC_MONITOR_OAUTH_CLIENT_SECRET. The sitemap workflow reuses those values by default. Its only new required credential is a separate GSC_OAUTH_REFRESH_TOKEN granted the broader https://www.googleapis.com/auth/webmasters scope. Keep GSC_MONITOR_OAUTH_REFRESH_TOKEN read-only and unchanged. Use the existing Desktop OAuth client locally with scripts/authorize-google-search-console.py to grant the broader scope; do not create another Google Cloud project/client just for sitemap submission. Add only the resulting GSC_OAUTH_REFRESH_TOKEN to GitHub Actions repository Secrets. Never paste credentials in chat. After adding it, run Actions → Submit GTI sitemap to Google Search Console → Run workflow once from main. The 21 December article deployment passed the Production event gate but the sitemap job failed at the missing write-token check; Google last_submitted remained 24 November 2026 and last_downloaded 15 December 2026. Do not claim automatic sitemap submission is active until the one-time run returns successful sitemap PUT and follow-up GET.
17. The monitor now runs both on its daily schedule and immediately after each successful main/Production Vercel deployment whose commit changes src/data/articles.ts. The first qualifying article-release run should be checked to confirm this new trigger; do not infer that a docs-only deployment inspects article pages. URL Inspection is read-only and does not send a URL-specific indexing request.
18. No user needs to press Request indexing for every new article as a normal weekly process. Google's Indexing API is not available for ordinary GTI editorial articles. For exceptional URLs that remain unknown after sitemap submission and reasonable recrawling, provide their direct Search Console inspection links for optional UI-only Test Live URL / Request indexing. Never describe sitemap submission as an individual indexing request or claim any URL indexed without an actual Google inspection result.

## Weekly SEO operating rule
Run the SEO review every week as part of the scheduled GTI Weekly Insights Publisher cycle. Do not wait for Anil to remind you, request a report or approve routine PASS changes. The weekly run must reconcile the complete article batch, apply the mandatory SEO and integrity gates to every candidate, publish every distinct PASS article, monitor the latest available Search Console data and provide a combined article-publication plus SEO-performance report. A HOLD or REJECT item must never be published. A low-performing existing article should be refreshed only after verifying its facts, reader purpose and search intent; do not rewrite merely to change dates or chase a keyword.

## Insights trending-article ranking (GA4)
The Insights page must display the four most-read article pages in the first row, ordered from rank 1 to rank 4, followed by every other article in publication-date-descending order. The ranking metric is GA4 total article page views across all traffic sources, using the trailing 28 complete India-local calendar days, refreshed once per weekly publishing cycle.

- The website uses GA4 Measurement ID `G-NSTJJPSD8B` on the canonical production hostname only. Vercel preview and local development hostnames must not send production GA4 data.
- The website uses the GA4 Enhanced Measurement browser-history page-view mechanism for its React single-page application. Confirm that Page loads and Page changes based on browser history events are enabled in the GTI Website web stream. Do not add a second manual page_view sender or another GA4 tag; avoid duplicate page views.
- Use the GA4 Data API with metric `screenPageViews` and dimension `pagePath`, without a channel/source filter. This includes organic, direct, referral, social, email and other traffic. Do not substitute sessions, users, Search Console clicks/impressions, Vercel requests or social engagement.
- Restrict results to exact canonical paths `/insights/{slug}` present in `src/data/articles.ts`. Exclude the Insights listing, homepage, query-string variants, trailing-path variants, services/contact pages and other non-article routes.
- The generated ranking module is `src/data/article-rankings.ts`, written only by `scripts/refresh-ga4-insights-ranking.py` in the scheduled GitHub Actions workflow `.github/workflows/refresh-ga4-insights-ranking.yml`. Do not edit the generated module manually.
- The snapshot records status, metric, all-channel scope, the complete reporting window, refresh timestamp and each article slug with its page-view count and publication date. Do not add ranking fields to the Article TypeScript schema.
- Sort by page views descending; use publication date descending as deterministic tie-break. The Insights page places the top four first and renders all remaining articles once, sorted by publication date descending. Its existing card appearance is retained; the responsive desktop grid accommodates four cards across.
- Only activate ranking after the configured production tracking start date is at least as early as the first date in the complete 28-day reporting window and the window contains at least one article page view. Until then, or if no article views are present, retain the publication-date ordering.
- The GA4 reporting workflow uses GitHub Actions OIDC Workload Identity Federation and a read-only service account. The account must have the Viewer role on the GTI Website GA4 property. Never store long-lived service-account keys or OAuth tokens in the repository or website code.
- The weekly reporting workflow runs Monday 09:00 India time, before the GTI Weekly Insights Publisher automation at 10:00. It commits refreshed ranking data to main; Vercel then deploys the changed Insights order.
- Do not introduce paid Supermetrics, BigQuery or another paid analytics intermediary. Google's documented Workload Identity Federation setup asks that billing be enabled on the Cloud project; do not link a billing account, enable billing, add a payment method or create potentially billable resources without Anil's explicit approval. If the existing project lacks billing, stop and report the prerequisite before proceeding. Do not imply that the setup is guaranteed to work without billing.
- As verified on 21 December 2026, src/data/article-rankings.ts remains status=collecting with no reporting window, refresh timestamp or article entries. The GA4 reporter workflow's latest recorded run (14 December) found all four required GitHub repository variables empty: GA4_PROPERTY_ID, GA4_TRACKING_START_DATE, GCP_WIF_PROVIDER and GCP_SERVICE_ACCOUNT. The job was a no-op: checkout, OIDC authentication, GA4 Data API fetch and commit were skipped. A job conclusion of success in this configuration does not mean ranking data was refreshed. Do not edit article-rankings.ts or fabricate the top four. These four repository variables must be populated from the existing, authorised GTI GA4 property and Google Cloud Workload Identity Federation setup; do not create duplicate resources or enable billing/add a payment method without Anil's approval.
- Until GA4 tracking, API access and route-change measurement are verified and a full 28-day post-install window is available, do not label articles trending or fabricate a popularity order.
- Preserve the website's existing overall design and navigation. Only change article ordering and the grid column count required to display four ranked cards across on larger desktop screens.

## Weekly completion report
After each release, provide a batch reconciliation table listing every candidate Anil supplied/requested or identified in the reporting period, with its classification (NEW ARTICLE / DUPLICATE / NO MATERIAL CHANGE / UPDATE EXISTING / HOLD / REJECT), decision and reason. For every published or updated article, report:
- article title and public URL
- publication date or last-modified date
- short summary of audience relevance
- SEO title, description and focus keywords
- primary sources
- Git commit
- Vercel production deployment state
- confirmation that the live Insights page displays the new distinct article link
- confirmation that the sitemap includes the URL and correct lastmod
- any caveat or indexing status that has actually been verified
State the exact number of new articles published and existing articles materially updated. Do not report only the first article when the release contains multiple.

If a connected Vercel or GitHub action is unavailable in a scheduled run, do not pretend a commit or deployment occurred. Provide the prepared article content and clearly flag the required action.
