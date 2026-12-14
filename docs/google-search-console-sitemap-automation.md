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

1. Open Google Cloud Console and create a dedicated project, for example GTI Search Console Sitemap Automation. No Google Cloud billing account or payment method is required for the Search Console API submission workflow. Do not enable billing or attach a payment method for this setup.
2. In APIs & Services → Library, find Google Search Console API and enable it for the project.
3. Open Google Auth Platform. For a single-user integration, select Personal mode if that option is available and appropriate for the account. Personal mode is permanently bound to the Google account that creates it and cannot later be converted to External or Internal. Do not choose External → Testing for the long-lived weekly connection: Google states that refresh tokens for External apps in Testing expire after seven days for non-basic scopes.
4. In Google Auth Platform → Clients, create an OAuth client of type Desktop app. This local desktop client is used only once to obtain Anil's consent and a refresh token. The weekly GitHub Action will use the resulting token without opening a browser.
5. Confirm that the Google account used in the OAuth consent flow has access to the exact Search Console property https://www.globaltradeintell.com/. The Search Console API requires an authorised Google user; a Cloud project or OAuth client alone does not grant site access.

Google references:
- Search Console API authorization: https://developers.google.com/webmaster-tools/v1/how-tos/authorizing
- Sitemap submit method: https://developers.google.com/webmaster-tools/v1/sitemaps/submit
- OAuth desktop application flow: https://developers.google.com/identity/protocols/oauth2/native-app
- OAuth Personal mode and refresh-token behaviour: https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification

## Generate the refresh token locally

Do not send credentials to ChatGPT and do not add them to the repository.

1. Download or clone the GTI repository to your computer and open a terminal in its root folder.
2. Ensure Python 3 is installed.
3. Run:

   python scripts/authorize-google-search-console.py

4. Enter the OAuth Desktop client ID when prompted. Enter the optional client secret only if Google issued one for that client.
5. A browser window opens. Sign in with the Google account that owns the GTI Search Console property and approve the requested webmasters scope.
6. The helper receives the OAuth response on a temporary loopback port on your computer, exchanges it using PKCE, and prints the client ID and refresh token to the local terminal. It does not save them to a file.
7. Keep the terminal output private. If the token is exposed, revoke the application's access in your Google Account and create a replacement.

The helper uses the Desktop-app loopback OAuth flow and PKCE. Google continues to support loopback redirects for Desktop app clients on Windows, macOS and Linux.

## Add GitHub Actions secrets

Open the repository:

https://github.com/aniltrivedi99-ai/global-trade-intel

Navigate to Settings → Secrets and variables → Actions → New repository secret.

Add:

| Secret name | Value |
|---|---|
| GSC_OAUTH_CLIENT_ID | OAuth Desktop client ID printed by the local helper |
| GSC_OAUTH_REFRESH_TOKEN | Refresh token printed by the local helper |
| GSC_OAUTH_CLIENT_SECRET | Optional; add only if a client secret was issued |

Do not add these values as repository variables. Do not put them in source files, workflow YAML, commit messages or chat messages. GitHub encrypts repository secrets and exposes them to the workflow only through the secrets context.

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
- OAuth credentials exist only in GitHub Actions secrets and on the local computer during the one-time consent step.
- No service-account private key, GitHub personal access token, Vercel API token, BigQuery dataset, paid intermediary, Google Cloud billing account or payment method is required.
- The Google Search Console API is quota-limited. This workflow makes one sitemap PUT and one sitemap GET after an eligible article deployment.

## Important indexing limitation

Google's sitemap submit operation notifies Google of the sitemap. Google decides when to download it, crawl the URLs, select canonicals and index individual pages. It does not create an individual Request indexing operation and does not guarantee indexing.

Continue using the read-only URL Inspection integration for per-article status monitoring. Never describe sitemap submission as a successful individual URL indexing request. Do not use Google's Indexing API for ordinary GTI Insights editorial articles.
