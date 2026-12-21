# GTI automatic Google Search Console sitemap submission

## Purpose

This integration submits the existing GTI sitemap once after a successful Vercel Production deployment that includes a change to the article archive. It uses Google's Search Console Sitemaps API and OAuth 2.0. It does not use Google's restricted Indexing API and does not request indexing of individual URLs.

Canonical property: https://www.globaltradeintell.com/  
Sitemap: https://www.globaltradeintell.com/sitemap.xml  
OAuth scope: https://www.googleapis.com/auth/webmasters

## What the GitHub Action does

Workflow: .github/workflows/submit-google-search-console-sitemap.yml  
API script: scripts/submit-google-search-console-sitemap.py  
Local authorisation helper: scripts/authorize-google-search-console.py

The workflow listens for GitHub deployment_status events sent by Vercel. It proceeds only when the event reports:
- a successful deployment;
- the main branch; and
- the Production environment.

It then verifies that the deployed commit changed src/data/articles.ts. Preview deployments, failed deployments and unrelated main-branch deployments are skipped. A manual workflow_dispatch run from main is also available for the first submission or a deliberate retry.

Before calling Google, the script:
1. Fetches the public canonical sitemap and robots.txt over HTTPS.
2. Confirms both return HTTP 200.
3. Parses the sitemap XML and confirms it is a urlset.
4. Confirms every unique slug in the deployed src/data/articles.ts has a matching sitemap URL and a lastmod value.
5. Confirms robots.txt contains the canonical sitemap directive.
6. Refreshes an OAuth access token using the stored refresh token.
7. Calls the Search Console Sitemaps API PUT method for the one fixed GTI property and sitemap.
8. Reads the sitemap resource back from Google and records lastSubmitted, lastDownloaded, errors and warnings.

The script never prints OAuth tokens. If validation or API submission fails, the GitHub Actions job fails and the failure is visible in the workflow log. A successful sitemap submission is not described as individual article indexing.

## One-time Google setup

This integration is designed for a single authorised GTI Google account. Use the Google account that owns or has full access to the Search Console URL-prefix property https://www.globaltradeintell.com/.

1. The daily read-only Google Search Console monitoring integration is already active. Its existing GitHub Actions secrets are `GSC_MONITOR_OAUTH_CLIENT_ID` and `GSC_MONITOR_OAUTH_REFRESH_TOKEN`.
2. Reuse that same Desktop OAuth client ID for the sitemap-write consent. Do not create another Google Cloud project or OAuth client solely for sitemap submission. The existing monitor refresh token is read-only and must remain unchanged.
3. The sitemap workflow needs a separate refresh token with the broader `https://www.googleapis.com/auth/webmasters` scope. The local helper below requests this scope. Keep the read-only `webmasters.readonly` token for daily monitoring and use the new write-enabled token only for the sitemap workflow.
4. Confirm that the Google account used in the OAuth consent flow has access to the exact Search Console property https://www.globaltradeintell.com/. No billing account or payment method is required for this Search Console API submission workflow.

Google references:
- Search Console API authorization: https://developers.google.com/webmaster-tools/v1/how-tos/authorizing
- Sitemap submit method: https://developers.google.com/webmaster-tools/v1/sitemaps/submit
- OAuth desktop application flow: https://developers.google.com/identity/protocols/oauth2/native-app
- OAuth Personal mode and refresh-token behaviour: https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification

## Generate the refresh token locally

Do not send credentials to ChatGPT and do not add them to the repository.

1. Use the existing local GTI repository copy and ensure Python 3 is installed.
2. Run:

   python scripts/authorize-google-search-console.py

3. Enter the same OAuth Desktop client ID already used for the working read-only monitor. Enter the optional client secret only if Google issued one for that client.
4. A browser window opens. Sign in with the same Google account that owns the GTI Search Console property and approve the requested `webmasters` (read/write) scope.
5. The helper receives the OAuth response on a temporary loopback port on your computer, exchanges it using PKCE, and prints the client ID and new write-capable refresh token to the local terminal. It does not save them to a file. Do not replace the existing `GSC_MONITOR_OAUTH_REFRESH_TOKEN` read-only token.
6. Keep the terminal output private. If the new token is exposed, revoke the application's access in your Google Account and create a replacement.

The helper uses the Desktop-app loopback OAuth flow and PKCE. Google continues to support loopback redirects for Desktop app clients on Windows, macOS and Linux.

## Add GitHub Actions secrets

Open the repository:

https://github.com/aniltrivedi99-ai/global-trade-intel

Navigate to Settings → Secrets and variables → Actions → New repository secret.

Add:

| Secret name | Value |
|---|---|
| GSC_OAUTH_REFRESH_TOKEN | New refresh token printed by the helper after granting the `webmasters` scope |
| GSC_OAUTH_CLIENT_ID | Optional override. The workflow falls back to the existing `GSC_MONITOR_OAUTH_CLIENT_ID` |
| GSC_OAUTH_CLIENT_SECRET | Optional override. The workflow falls back to `GSC_MONITOR_OAUTH_CLIENT_SECRET` when available |

For the current GTI repository, the only new required secret is the write-capable `GSC_OAUTH_REFRESH_TOKEN`. The workflow reuses the already-configured monitor OAuth client ID by default. Do not add tokens as repository variables or put them in source files, workflow YAML, commit messages or chat messages. GitHub encrypts repository secrets and exposes them to the workflow only through the secrets context. The existing read-only monitor token remains separate and unchanged.

## First submission and test

After the secrets are saved:
1. Open GitHub → Actions → Submit GTI sitemap to Google Search Console.
2. Select Run workflow, choose branch main, and run it once.
3. The job should validate the live sitemap and robots.txt, submit the sitemap to Google, and read back its sitemap status.
4. Check the workflow log for the API submission HTTP status, Google lastSubmitted, lastDownloaded, errors and warnings.
5. Independently check Search Console → Sitemaps for the same property.

A successful API response confirms that Google accepted the sitemap submission. It does not mean Google immediately downloaded the sitemap or indexed every article.

## Weekly automatic operation

After the first successful setup, no weekly manual action is required:
- A new GTI article batch is committed to main.
- Vercel builds and deploys the production commit.
- Vercel sends a successful Production deployment_status event to GitHub.
- The sitemap workflow checks that the deployment is for main/Production and that src/data/articles.ts changed.
- The workflow validates the deployed sitemap and robots.txt, submits the sitemap once, and reads Google's sitemap status.
- The normal GTI publisher/SEO monitoring continues to inspect each article URL and distinguish unknown, discovered/crawled and indexed states.

Vercel's GitHub integration can send deployment_status events; if those events have been disabled in the Vercel project's Git settings, re-enable them. The manual workflow_dispatch option is retained for deliberate retries.

## Permissions and security

- Required Google scope: https://www.googleapis.com/auth/webmasters. Google documents this as Search Console read/write access; the read-only webmasters.readonly scope cannot submit a sitemap.
- The Google scope is account-level rather than limited to one website. The submitted site and sitemap URLs are hard-coded in this script to the GTI www property; the code does not list, inspect or mutate other properties.
- The workflow uses only the GitHub Actions default token with contents: read. It does not write to the repository.
- The read-only monitor OAuth credentials remain in the `GSC_MONITOR_*` GitHub Actions secrets. The new write-capable refresh token is stored separately as `GSC_OAUTH_REFRESH_TOKEN`; the workflow falls back to the monitor's client ID and optional client secret. The token itself exists only in GitHub Actions secrets and briefly on the local computer during consent.
- No service-account private key, GitHub personal access token, Vercel API token, BigQuery dataset, paid intermediary, Google Cloud billing account or payment method is required.
- The Google Search Console API is quota-limited. This workflow makes one sitemap PUT and one sitemap GET after an eligible article deployment.

## Important indexing limitation

Google's sitemap submit operation notifies Google of the sitemap. Google decides when to download it, crawl the URLs, select canonicals and index individual pages. It does not create an individual Request indexing operation and does not guarantee indexing.

Continue using the read-only URL Inspection integration for per-article status monitoring. Never describe sitemap submission as a successful individual URL indexing request. Do not use Google's Indexing API for ordinary GTI Insights editorial articles.
