# GTI Google Search Discovery and Indexing — No Additional Cloud Billing

## Purpose

GTI's publishing process should make every successfully published Insights article discoverable to Google without requiring Anil to submit an individual URL each week or activate a paid Google Cloud billing account.

This workflow provides automatic sitemap-based discovery and indexing-status monitoring. It does not and cannot guarantee that Google will crawl or index every article.

## Existing website setup

- Website: https://www.globaltradeintell.com
- Sitemap: https://www.globaltradeintell.com/sitemap.xml
- robots.txt: https://www.globaltradeintell.com/robots.txt
- Repository: aniltrivedi99-ai/global-trade-intel
- Production branch: main
- Article data: src/data/articles.ts
- Sitemap generation: scripts/prerender.mjs

The production build regenerates the sitemap from the current article records and includes each article URL and its last-modified date. The stable sitemap URL is already submitted in Google Search Console. The site's robots.txt references the same sitemap URL.

When an article passes GTI's integrity gate and is deployed successfully, the build therefore updates the sitemap automatically. Google can retrieve the updated sitemap through its already-known sitemap URL and robots.txt discovery. No new Google Cloud project, API enablement, service account, Workload Identity Federation setup, GitHub Actions variable, service-account key or billing account is required for this existing discovery route.

## Post-publication checks

For every successfully deployed article:

1. Verify that the public article URL returns HTTP 200 and has the expected canonical URL and indexable content.
2. Verify that https://www.globaltradeintell.com/sitemap.xml returns HTTP 200 and contains the new article URL with the correct lastmod date.
3. Verify that https://www.globaltradeintell.com/robots.txt still references the stable sitemap URL.
4. Use the connected IndexGlow Google URL Inspection integration, when available, to inspect the exact article URL. Record Google's coverage state, indexing state, Google-selected canonical, last crawl time and any reported issue.
5. Use the connected IndexGlow sitemap status report to read Google's last-submitted and last-downloaded timestamps and any sitemap errors or warnings.
6. If Google reports that the URL is unknown or not indexed, report that state accurately and continue monitoring. Do not claim indexing merely because the page is live or listed in the sitemap.

These are read-only monitoring checks. Do not attempt to call an unavailable IndexGlow write action or claim a sitemap/API submission that was not confirmed by a successful tool result.

## Google crawling and indexing limitations

- A sitemap is a discovery signal, not a guarantee that Google will crawl or index every listed URL.
- Google controls crawl timing and indexing decisions. New pages may take several days or longer to be discovered and evaluated.
- The Google Indexing API is not available for ordinary GTI Insights articles; it is limited to eligible job-posting and livestream pages.
- Do not request manual indexing of each article as a routine weekly task.
- Do not resubmit the same stable sitemap on every publication merely to try to accelerate crawling. Keep its contents, lastmod data, public accessibility and robots.txt reference correct.
- If Google identifies a material technical or indexing issue, diagnose the specific issue before proposing a change. Never promise instant or guaranteed indexing.

## Billing and security

This workflow intentionally avoids requiring GTI to link a Cloud Billing account or activate a free trial. The Google Search Console API itself is free of charge, but Google Cloud projects without an active billing account may be unable to use Google Cloud services, including otherwise free services. Do not ask Anil to enable billing, add a payment method, start a free trial, create a service-account key or configure a paid cloud resource for this sitemap-discovery process.

## Completion report

Report:
- Article URL and publication date
- Successful HTTP response and canonical verification
- Sitemap inclusion and lastmod verification
- robots.txt sitemap reference
- Actual Google URL Inspection state, when available
- Actual Google sitemap status and last download date, when available
- Any crawl/indexing limitations or issue requiring attention

Distinguish successful website publication and sitemap discovery from actual Google crawling and indexing.
