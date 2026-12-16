# GTI Google Search Console monitoring

## Purpose

This workflow extends GTI's existing automatic sitemap submission with a separate, read-only monitoring run. It retrieves:
- Google's stored sitemap status (last submitted/downloaded time, errors and warnings);
- URL Inspection status for the homepage and every article slug in `src/data/articles.ts`;
- property-level daily Search Analytics totals for the latest 28 complete Pacific Time dates, using a three-day reporting buffer;
- property-level period totals; and
- page-level Search Analytics performance.

The workflow does not submit sitemaps, request individual indexing, change website content, commit reports to the website repository, or use Google's separate Indexing API.

## Workflow

File: `.github/workflows/monitor-google-search-console.yml`  
Script: `scripts/monitor-google-search-console.py`

Execution:
- Daily at 00:30 India time (19:00 UTC on the previous calendar day).
- Manually through GitHub Actions → GTI Google Search Console monitoring → Run workflow on `main`.
- After a successful Vercel Production deployment whose commit is part of the current `main` history and changes `src/data/articles.ts`.
- Pull requests run syntax and self-tests only. They do not receive OAuth secrets or call Google.

The deployment gate deliberately does not compare the Vercel deployment ref to the literal word `main`: Vercel's GitHub deployment-status event supplies the deployment commit SHA in that field. The workflow instead verifies that the SHA is an ancestor of `origin/main`, and checks the actual deployment environment label begins with `Production`.

## Authentication and GitHub secrets

The monitoring workflow reuses the existing repository Actions secrets:
- `GSC_OAUTH_CLIENT_ID`
- `GSC_OAUTH_REFRESH_TOKEN`
- `GSC_OAUTH_CLIENT_SECRET` (optional for a Desktop OAuth client; use only if Google issued one)

The existing sitemap-submission helper requires the full Search Console `webmasters` OAuth scope. That scope also permits the read-only monitoring requests. A refresh token with only `webmasters.readonly` is not sufficient for the existing sitemap submission workflow. Use the repository's `scripts/authorize-google-search-console.py` helper locally if a new full-scope token is required. Never paste tokens into ChatGPT or commit them.

The GitHub connector cannot read or create repository secret values. Secret values remain under the repository owner's control in GitHub Settings → Secrets and variables → Actions. The workflow checks whether the required names are populated without printing their values.

## Reporting and data interpretation

- Reporting dates are calculated in `America/Los_Angeles`, as required by Search Console reporting.
- The period is 28 complete calendar days ending three days before the current Pacific Time date.
- Daily and period summary requests use `aggregationType=byProperty`.
- Page grouping requests use `aggregationType=auto`; the actual `responseAggregationType` is recorded (normally `byPage`).
- Property-level and page-level totals must not be added together or compared as equivalent totals.
- Dates for which the API returns no row are recorded as `NO ROW RETURNED`, not as zero clicks or impressions.
- URL Inspection records the version Google currently knows in its index. It does not perform a live URL test and does not request a crawl or indexing.
- The workflow inspects the homepage plus every current article slug. A safety cap of 1,500 URL Inspection requests per run leaves room below Google's documented per-site daily quota of 2,000; if the archive exceeds that cap, the workflow stops rather than silently omitting articles.

## Output files

The workflow uploads a GitHub Actions artifact named `gti-google-search-console-{run number}` containing:
- daily property-level CSV;
- page-level CSV;
- URL Inspection CSV; and
- metadata JSON with the reporting window, aggregation types, API call counts, sitemap status and inspection classifications.

Artifacts are retained for 90 days. Reports are not committed to `main`, so monitoring does not cause extra Vercel deployments or alter the production website.

## Existing sitemap submission

The existing `.github/workflows/submit-google-search-console-sitemap.yml` remains responsible for sitemap submission after eligible production article deployments. This PR corrects its deployment gate to account for Vercel's actual commit-SHA and Production environment values. Sitemap submission is a discovery notification; it is not proof that an individual article has been crawled or indexed.

## GA4 separation

The existing GA4 weekly ranking remains unchanged. It continues to use `screenPageViews` across all traffic sources for the top-four Insights ranking. Search Console clicks and impressions are separate SEO diagnostics and do not replace that GA4 ranking metric.

## References

- Search Analytics query: https://developers.google.com/webmaster-tools/v1/searchanalytics/query
- URL Inspection API: https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect
- Search Console API usage limits: https://developers.google.com/webmaster-tools/limits
- Search Analytics data and pagination: https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data
