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
- Immediately after a successful Vercel Production deployment on `main` when the deployed commit changes `src/data/articles.ts`. Preview deployments, failed deployments and unrelated builds are skipped.
- Manually through GitHub Actions → GTI Google Search Console monitoring → Run workflow on `main`.
- Pull requests run syntax and self-tests only. They do not receive OAuth secrets or call Google.

The full URL Inspection batch runs once daily and additionally immediately after each qualifying Production article deployment. The monitor checks the homepage and every article slug in the deployed archive, within its 1,500-URL safety cap. This is an indexed-state inspection only: it does not request indexing or guarantee that Google will crawl the new pages. The separate sitemap-submission workflow remains event-driven for the same qualifying Vercel Production article deployments.

## Authentication and GitHub secrets

The monitoring workflow uses a dedicated read-only OAuth token:
- `GSC_MONITOR_OAUTH_CLIENT_ID`
- `GSC_MONITOR_OAUTH_REFRESH_TOKEN`
- `GSC_MONITOR_OAUTH_CLIENT_SECRET` (optional only if Google issued one)

The required scope is `https://www.googleapis.com/auth/webmasters.readonly`. This token is used only for sitemap-status retrieval, URL Inspection and Search Analytics. It cannot submit or modify sitemaps.

The existing sitemap-submission workflow uses its separate write-capable secret names:
- `GSC_OAUTH_CLIENT_ID`
- `GSC_OAUTH_REFRESH_TOKEN`
- `GSC_OAUTH_CLIENT_SECRET` (optional only if Google issued one)

That workflow requires the broader `https://www.googleapis.com/auth/webmasters` scope. Do not reuse a read-only refresh token for sitemap submission.

In GitHub, open Settings → Secrets and variables → Actions. Add the three `GSC_MONITOR_*` values using the read-only OAuth client/token already generated locally. Keep the write-capable `GSC_OAUTH_*` values separately for the existing sitemap submission job. Never paste either token into chat, source files, commits, issue comments or workflow logs. The workflow checks only whether the required secret names are populated; it never prints their values.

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
