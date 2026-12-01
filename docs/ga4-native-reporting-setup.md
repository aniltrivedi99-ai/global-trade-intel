# GTI native GA4 tracking and weekly article ranking

This setup removes any dependency on Supermetrics. The website sends GA4 page-view events directly to the GTI web stream. A scheduled GitHub Actions workflow uses Google's Analytics Data API to read page views and update the four most-read Insights articles.

## Confirmed GTI Analytics identifiers

- GA4 property: `GTI Website`
- GA4 Property ID: `566494631`
- Web stream: `GTI Website`
- Measurement ID: `G-NSTJJPSD8B`
- Canonical website: `https://www.globaltradeintell.com`
- Reporting timezone: `Asia/Kolkata`

The Measurement ID is a public website identifier, not an API credential.

## Website tracking behavior

The GA4 Google tag is loaded only when the hostname is `www.globaltradeintell.com`. Vercel preview deployments and local development are excluded so they do not pollute production readership data.

The implementation relies on GA4 Enhanced Measurement for:
- the initial page load; and
- page changes detected through browser-history events in the React single-page application.

Do not add a second manual `page_view` sender or a second GA4 tag. That could double-count page views.

After the production deployment, verify in GA4:
1. Admin → Data streams → GTI Website → Enhanced measurement → Page views → Show advanced settings.
2. Confirm **Page loads** and **Page changes based on browser history events** are enabled.
3. Open the public GTI website in a fresh browser session.
4. In Reports → Realtime (and, if needed, Admin/DebugView with a debug-enabled session), verify one `page_view` for the homepage and another for each client-side article navigation.
5. Confirm the `page_location` changes to the article URL on each navigation. Do not enable a manual event sender if these events are already arriving correctly.

GA4 can take time to populate standard reports. The Realtime report is the first place to verify collection.

## Google Cloud read-only reporting access

The scheduled report uses GitHub Actions Workload Identity Federation (OIDC), not a long-lived service-account key. The service account needs only:
- permission to be impersonated by this specific repository's main-branch workflow; and
- the **Viewer** role on the GTI Website GA4 property.

It does not need write access to Analytics and the workflow does not modify Analytics settings.

An existing Google Cloud project can be used. If a project is not available, create/select one in Google Cloud Console. Enable the **Google Analytics Data API** (`analyticsdata.googleapis.com`) in that project.

**Billing prerequisite:** Google's documented Workload Identity Federation setup asks you to verify that billing is enabled on the Google Cloud project before configuring the pool/provider. This GTI workflow does not create BigQuery datasets or use a paid reporting intermediary, but the Cloud project may still need an active billing account for this authentication route. Do not link a billing account, enable billing, add a payment method or create resources that may incur charges without Anil's explicit approval. If the selected project does not already have billing enabled, stop and ask Anil before proceeding. Google reference: [Workload Identity Federation setup](https://docs.cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines).

### Create the service account and Workload Identity Federation

The following are example commands for Google Cloud Shell. Replace `YOUR_GCP_PROJECT_ID` with the actual Google Cloud project ID. The numeric Google Analytics Property ID (566494631) is not the same as the Google Cloud project ID.

```bash
export PROJECT_ID="YOUR_GCP_PROJECT_ID"
export PROJECT_NUMBER="$(gcloud projects describe "$PROJECT_ID" --format='value(projectNumber)')"
export POOL_ID="github-actions"
export PROVIDER_ID="gti-insights-main"
export SERVICE_ACCOUNT_ID="gti-ga4-reporter"
export SERVICE_ACCOUNT="$SERVICE_ACCOUNT_ID@$PROJECT_ID.iam.gserviceaccount.com"

gcloud services enable analyticsdata.googleapis.com --project="$PROJECT_ID"

gcloud iam service-accounts create "$SERVICE_ACCOUNT_ID" \
  --project="$PROJECT_ID" \
  --display-name="GTI GA4 read-only reporting"

gcloud iam workload-identity-pools create "$POOL_ID" \
  --project="$PROJECT_ID" \
  --location="global" \
  --display-name="GitHub Actions"

gcloud iam workload-identity-pools providers create-oidc "$PROVIDER_ID" \
  --project="$PROJECT_ID" \
  --location="global" \
  --workload-identity-pool="$POOL_ID" \
  --display-name="GTI Insights main-branch workflow" \
  --issuer-uri="https://token.actions.githubusercontent.com" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository,attribute.ref=assertion.ref" \
  --attribute-condition="assertion.repository == 'aniltrivedi99-ai/global-trade-intel' && assertion.ref == 'refs/heads/main'"

gcloud iam service-accounts add-iam-policy-binding "$SERVICE_ACCOUNT" \
  --project="$PROJECT_ID" \
  --role="roles/iam.workloadIdentityUser" \
  --member="principalSet://iam.googleapis.com/projects/$PROJECT_NUMBER/locations/global/workloadIdentityPools/$POOL_ID/attribute.repository/aniltrivedi99-ai/global-trade-intel"
```

Then in Google Analytics:
1. Admin → Property access management for **GTI Website**.
2. Add the service-account email shown by the command above.
3. Assign the **Viewer** role at the property level. Do not grant Editor or Administrator.

The Workload Identity Provider resource is:

```text
projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/github-actions/providers/gti-insights-main
```

## GitHub repository variables

In the repository `aniltrivedi99-ai/global-trade-intel`, open Settings → Secrets and variables → Actions → Variables and add:

| Variable | Value |
|---|---|
| `GA4_PROPERTY_ID` | `566494631` |
| `GCP_WIF_PROVIDER` | Full provider resource name shown above, with the real project number |
| `GCP_SERVICE_ACCOUNT` | Service-account email created above |
| `GA4_TRACKING_START_DATE` | First India-local date on which production GA4 page-view collection has been verified |

These are configuration identifiers, not service-account private keys. The workflow uses OIDC and does not require a JSON key or another credential to be stored in GitHub.

Set `GA4_TRACKING_START_DATE` only after the production tag has been deployed and a real page view has been verified. Use the first complete India-local calendar day after that verification date, not the potentially partial verification day. The website will continue using publication-date order until the complete 28-day reporting window begins on or after this date.

## Weekly schedule and ranking logic

- The workflow runs every Monday at 09:00 India time (03:30 UTC), before the GTI Weekly Insights Publisher's 10:00 India-time run.
- It calls the GA4 Data API with metric `screenPageViews` and dimension `pagePath`.
- It applies no source, medium, channel, device or country restriction. Views from all traffic sources are included.
- It counts only exact canonical paths matching current `/insights/{slug}` article records. Non-article paths and query/trailing-path variants are excluded.
- The reporting window is the previous 28 complete India-local calendar days.
- Ties are ordered by publication date, newest first.
- `src/data/article-rankings.ts` is generated by the workflow. Do not edit it manually.
- The Insights page renders the top four in ranking order, then all remaining articles by publication date. Until a full 28-day post-install window is available, or if the reporting period has no article views, the page retains publication-date order.
- A successful ranking update is committed to `main`; Vercel's Git integration deploys the updated Insights ordering.

## Cost and credential safeguards

- No Supermetrics subscription is used.
- The workflow uses Google's read-only Analytics Data API and GitHub OIDC federation.
- It does not create a BigQuery dataset, purchase Supermetrics or store a long-lived service-account key.
- Google's documented WIF setup requires verifying that billing is enabled on the Cloud project. GTI will not enable billing or attach a payment method without Anil's explicit approval.
- The weekly GA4 Data API calls are read-only and use the property's standard API quotas. Do not make broader cost claims or create additional billable Google Cloud resources without checking their pricing and obtaining approval.
- If Google Cloud/API permissions or GA4 property access are missing, the workflow must not fabricate article views or rankings. Resolve the setup variables and property Viewer permission before enabling the weekly reporting.
