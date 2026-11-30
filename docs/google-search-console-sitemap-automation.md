# Automatic Google Search Console Sitemap Submission

## What this automation does

When a PASS article is committed to `main` in `src/data/articles.ts`, GitHub Actions:

1. Waits for the Vercel production page and regenerated sitemap to contain the new article.
2. Confirms that `robots.txt` still references `https://www.globaltradeintell.com/sitemap.xml`.
3. Authenticates to Google through GitHub Actions Workload Identity Federation (OIDC).
4. Calls the Google Search Console Sitemaps API to submit the existing sitemap URL again.
5. Reads the sitemap record back and logs Google's recorded submission/download dates and error counts.

This is automatic sitemap notification, not a request to Google's restricted Indexing API. Sitemap submission is a hint: Google decides when to crawl and whether to index each URL. It does not guarantee indexing.

## One-time setup required

The workflow is committed and will trigger on article-data changes, but it remains safely inactive until the Google Cloud identity and Search Console permission are configured once. It requires no long-lived service-account private key.

### 1. Create or select a Google Cloud project

Use a Google Cloud project that you control. Set its ID in your terminal:

```bash
export PROJECT_ID="YOUR_GOOGLE_CLOUD_PROJECT_ID"
export SERVICE_ACCOUNT_ID="gti-gsc-sitemap-bot"
export POOL_ID="gti-github-actions"
export PROVIDER_ID="gti-global-trade-intel"
export REPOSITORY="aniltrivedi99-ai/global-trade-intel"
```

Enable the APIs required for Search Console API access and Workload Identity Federation:

```bash
gcloud services enable searchconsole.googleapis.com iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com --project="$PROJECT_ID"
```

Create the dedicated service account:

```bash
gcloud iam service-accounts create "$SERVICE_ACCOUNT_ID" \
  --project="$PROJECT_ID" \
  --display-name="GTI Search Console Sitemap Automation"
```

Get the project number and service-account email:

```bash
export PROJECT_NUMBER="$(gcloud projects describe "$PROJECT_ID" --format='value(projectNumber)')"
export SERVICE_ACCOUNT_EMAIL="$SERVICE_ACCOUNT_ID@$PROJECT_ID.iam.gserviceaccount.com"
```

### 2. Configure GitHub Workload Identity Federation

Create a workload identity pool:

```bash
gcloud iam workload-identity-pools create "$POOL_ID" \
  --project="$PROJECT_ID" \
  --location="global" \
  --display-name="GTI GitHub Actions"
```

Create an OIDC provider restricted to this repository and the production branch:

```bash
gcloud iam workload-identity-pools providers create-oidc "$PROVIDER_ID" \
  --project="$PROJECT_ID" \
  --location="global" \
  --workload-identity-pool="$POOL_ID" \
  --display-name="GTI production repository" \
  --issuer-uri="https://token.actions.githubusercontent.com" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository,attribute.ref=assertion.ref" \
  --attribute-condition="assertion.repository == '$REPOSITORY' && assertion.ref == 'refs/heads/main'"
```

Allow only this repository identity to impersonate the dedicated service account:

```bash
gcloud iam service-accounts add-iam-policy-binding "$SERVICE_ACCOUNT_EMAIL" \
  --project="$PROJECT_ID" \
  --role="roles/iam.workloadIdentityUser" \
  --member="principalSet://iam.googleapis.com/projects/$PROJECT_NUMBER/locations/global/workloadIdentityPools/$POOL_ID/attribute.repository/$REPOSITORY"
```

The provider condition limits accepted GitHub tokens to the `main` branch. Do not grant this service account broad project roles; its Google-side access is controlled by its Search Console property permission.

### 3. Give the service account access to the GTI Search Console property

Open [Google Search Console](https://search.google.com/search-console), select the exact property:

`https://www.globaltradeintell.com/`

Go to **Settings → Users and permissions → Add user**. Add the value of `SERVICE_ACCOUNT_EMAIL` and grant **Full** permission. Do not grant ownership or broader Google Cloud roles unless independently required.

### 4. Add two GitHub repository Actions variables

Open the repository:

[GitHub repository settings](https://github.com/aniltrivedi99-ai/global-trade-intel/settings/variables/actions)

Under **Actions → Variables**, create:

| Variable name | Value |
|---|---|
| `GCP_WORKLOAD_IDENTITY_PROVIDER` | `projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/gti-github-actions/providers/gti-global-trade-intel` |
| `GSC_SERVICE_ACCOUNT_EMAIL` | `gti-gsc-sitemap-bot@PROJECT_ID.iam.gserviceaccount.com` |

Replace `PROJECT_NUMBER` and `PROJECT_ID` with the values from your project. These identifiers are not private keys, so repository Actions variables are sufficient.

### 5. Test the workflow once

After saving both variables and granting the Search Console permission, open:

[GitHub Actions – Submit GTI sitemap to Google Search Console](https://github.com/aniltrivedi99-ai/global-trade-intel/actions/workflows/submit-gsc-sitemap.yml)

Run **Submit published sitemap → Run workflow**. A successful run should show that the production sitemap was checked, Google's Search Console API accepted the sitemap submission, and the sitemap record was read back.

Every subsequent commit that changes `src/data/articles.ts` on `main` will trigger the same workflow automatically, after the production page and sitemap are available.

## Security and limitations

- The workflow uses short-lived GitHub OIDC credentials through Workload Identity Federation. It does not store a service-account JSON private key in GitHub.
- The workflow requests only the `https://www.googleapis.com/auth/webmasters` OAuth scope for Search Console API operations.
- It does not use Google's Indexing API, submit individual editorial URLs to that restricted API, or claim guaranteed/instant indexing.
- A successful sitemap API response confirms submission acceptance, not sitemap download, page crawl, indexing or ranking.
- If the configuration variables are missing, the workflow logs a warning and skips the submission. It does not silently claim success.
