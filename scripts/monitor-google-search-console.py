#!/usr/bin/env python3
"""Read-only GTI Google Search Console monitoring.

Runs Search Analytics, sitemap-status retrieval, and URL Inspection for the
homepage and every published article slug in src/data/articles.ts.

This script does not submit sitemaps, request individual indexing, or call
Google's separate Indexing API. OAuth credentials are read only from the
GSC_MONITOR_OAUTH_* environment variables.
"""

from __future__ import annotations

import csv
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any
from zoneinfo import ZoneInfo


ROOT = Path(__file__).resolve().parents[1]
ARTICLES_FILE = ROOT / "src" / "data" / "articles.ts"

SITE_URL = "https://www.globaltradeintell.com/"
SITEMAP_URL = "https://www.globaltradeintell.com/sitemap.xml"

OAUTH_TOKEN_URL = "https://oauth2.googleapis.com/token"
API_V3_BASE = "https://www.googleapis.com/webmasters/v3"
URL_INSPECTION_URL = (
    "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect"
)
SEARCH_CONSOLE_SCOPE = "https://www.googleapis.com/auth/webmasters.readonly"

REPORT_TIMEZONE = "America/Los_Angeles"
REPORTING_BUFFER_DAYS = 3
REPORTING_PERIOD_DAYS = 28
ROW_LIMIT = 25000
MAX_URL_INSPECTIONS = 1500
URL_INSPECTION_DELAY_SECONDS = 0.12
MAX_HTTP_ATTEMPTS = 4

ARTICLE_SLUG_RE = re.compile(
    r"""["']?slug["']?\s*:\s*["']([a-z0-9-]+)["']"""
)
USER_AGENT = "GTI-Google-Search-Console-Monitor/1.0"


class MonitoringError(RuntimeError):
    """Raised when monitoring configuration or API access fails."""


class ApiRequestError(MonitoringError):
    def __init__(self, status: int, method: str, url: str, message: str):
        super().__init__(f"{method} {url} returned HTTP {status}: {message}")
        self.status = status


def http_json(
    url: str,
    *,
    method: str = "GET",
    payload: dict[str, Any] | None = None,
    form: dict[str, str] | None = None,
    access_token: str | None = None,
    timeout: int = 45,
) -> dict[str, Any]:
    """Send a JSON API request with bounded retries for transient failures."""

    headers = {
        "User-Agent": USER_AGENT,
        "Accept": "application/json",
    }

    if access_token:
        headers["Authorization"] = f"Bearer {access_token}"

    data: bytes | None = None
    if form is not None:
        data = urllib.parse.urlencode(form).encode("utf-8")
        headers["Content-Type"] = "application/x-www-form-urlencoded"
    elif payload is not None:
        data = json.dumps(payload).encode("utf-8")
        headers["Content-Type"] = "application/json"

    request = urllib.request.Request(
        url,
        data=data,
        headers=headers,
        method=method,
    )

    for attempt in range(MAX_HTTP_ATTEMPTS):
        try:
            with urllib.request.urlopen(request, timeout=timeout) as response:
                body = response.read()
                if not body:
                    return {}
                try:
                    return json.loads(body)
                except json.JSONDecodeError as exc:
                    raise MonitoringError(
                        f"{method} {url} returned invalid JSON."
                    ) from exc

        except urllib.error.HTTPError as exc:
            body = exc.read().decode("utf-8", errors="replace")
            transient = exc.code in (429, 500, 502, 503, 504)

            if transient and attempt < MAX_HTTP_ATTEMPTS - 1:
                retry_after = exc.headers.get("Retry-After")
                try:
                    delay = min(30, max(1, int(retry_after))) if retry_after else 2 ** attempt
                except ValueError:
                    delay = 2 ** attempt
                time.sleep(delay)
                continue

            raise ApiRequestError(
                exc.code,
                method,
                url,
                body[:1200] or "No response body.",
            ) from exc

        except urllib.error.URLError as exc:
            if attempt < MAX_HTTP_ATTEMPTS - 1:
                time.sleep(2 ** attempt)
                continue
            raise MonitoringError(
                f"Could not reach {url}: {exc.reason}"
            ) from exc

    raise MonitoringError(f"{method} {url} failed after retries.")


def refresh_access_token() -> str:
    """Exchange the repository's protected OAuth refresh token for access."""

    client_id = os.environ.get("GSC_MONITOR_OAUTH_CLIENT_ID", "").strip()
    refresh_token = os.environ.get("GSC_MONITOR_OAUTH_REFRESH_TOKEN", "").strip()
    client_secret = os.environ.get("GSC_MONITOR_OAUTH_CLIENT_SECRET", "").strip()

    if not client_id:
        raise MonitoringError(
            "GitHub secret GSC_MONITOR_OAUTH_CLIENT_ID is not configured."
        )
    if not refresh_token:
        raise MonitoringError(
            "GitHub secret GSC_MONITOR_OAUTH_REFRESH_TOKEN is not configured."
        )

    form = {
        "client_id": client_id,
        "refresh_token": refresh_token,
        "grant_type": "refresh_token",
    }
    if client_secret:
        form["client_secret"] = client_secret

    response = http_json(
        OAUTH_TOKEN_URL,
        method="POST",
        form=form,
    )

    access_token = response.get("access_token")
    if not isinstance(access_token, str) or not access_token:
        error = response.get("error_description") or response.get("error") or "unknown error"
        raise MonitoringError(
            f"Google did not return an access token: {error}"
        )

    granted_scopes = response.get("scope")
    if isinstance(granted_scopes, str) and granted_scopes:
        if SEARCH_CONSOLE_SCOPE not in granted_scopes.split():
            raise MonitoringError(
                "The GitHub OAuth refresh token does not include the required "
                "webmasters scope. Use the repository's local OAuth helper to "
                "authorise the Search Console webmasters scope."
            )

    return access_token


def read_article_slugs() -> list[str]:
    """Read and validate the published article slug list from the archive."""

    if not ARTICLES_FILE.is_file():
        raise MonitoringError(
            f"Article source file not found: {ARTICLES_FILE}"
        )

    source = ARTICLES_FILE.read_text(encoding="utf-8")
    slugs = ARTICLE_SLUG_RE.findall(source)

    if not slugs:
        raise MonitoringError(
            "No article slugs were found in src/data/articles.ts."
        )

    duplicates = sorted(
        {slug for slug in slugs if slugs.count(slug) > 1}
    )
    if duplicates:
        raise MonitoringError(
            "Duplicate article slugs exist in src/data/articles.ts: "
            + ", ".join(duplicates)
        )

    return slugs


def get_reporting_window(
    today_pt: date | None = None,
) -> tuple[date, date]:
    """Return 28 complete Search Console dates with a 3-day PT buffer."""

    if today_pt is None:
        today_pt = datetime.now(timezone.utc).astimezone(
            ZoneInfo(REPORT_TIMEZONE)
        ).date()

    end_date = today_pt - timedelta(days=REPORTING_BUFFER_DAYS)
    start_date = end_date - timedelta(days=REPORTING_PERIOD_DAYS - 1)
    return start_date, end_date


def api_v3_site_url(resource_path: str) -> str:
    encoded_site = urllib.parse.quote(SITE_URL, safe="")
    return f"{API_V3_BASE}/sites/{encoded_site}/{resource_path.lstrip('/')}"


def get_sitemap_status(access_token: str) -> dict[str, Any]:
    """Read Google's sitemap record without submitting or modifying it."""

    encoded_sitemap = urllib.parse.quote(SITEMAP_URL, safe="")
    endpoint = api_v3_site_url(f"sitemaps/{encoded_sitemap}")

    try:
        resource = http_json(endpoint, access_token=access_token)
    except ApiRequestError as exc:
        if exc.status in (401, 403):
            raise
        return {
            "path": SITEMAP_URL,
            "status_error": str(exc),
        }

    return {
        "path": resource.get("path", SITEMAP_URL),
        "type": resource.get("type"),
        "last_submitted": resource.get("lastSubmitted"),
        "last_downloaded": resource.get("lastDownloaded"),
        "is_pending": resource.get("isPending"),
        "errors": resource.get("errors"),
        "warnings": resource.get("warnings"),
        "contents": resource.get("contents", []),
        "status_error": "",
    }


def run_search_analytics_query(
    access_token: str,
    start_date: date,
    end_date: date,
    dimensions: list[str],
    aggregation_type: str,
) -> dict[str, Any]:
    """Retrieve Search Analytics rows using the documented startRow paging."""

    endpoint = api_v3_site_url("searchAnalytics/query")
    rows: list[dict[str, Any]] = []
    start_row = 0
    api_calls = 0
    response_aggregation: str | None = None

    while True:
        body = {
            "startDate": start_date.isoformat(),
            "endDate": end_date.isoformat(),
            "dimensions": dimensions,
            "type": "web",
            "scope": "overall",
            "dataState": "final",
            "aggregationType": aggregation_type,
            "rowLimit": ROW_LIMIT,
            "startRow": start_row,
        }

        response = http_json(
            endpoint,
            method="POST",
            payload=body,
            access_token=access_token,
        )
        api_calls += 1

        actual_aggregation = response.get(
            "responseAggregationType",
            "NOT_RETURNED",
        )

        if response_aggregation is None:
            response_aggregation = actual_aggregation
        elif response_aggregation != actual_aggregation:
            raise MonitoringError(
                "Search Analytics response aggregation changed between pages."
            )

        batch = response.get("rows", [])
        rows.extend(batch)

        print(
            f"Search Analytics {dimensions or ['period summary']} "
            f"batch {api_calls}: {len(batch)} rows."
        )

        if len(batch) < ROW_LIMIT:
            break

        start_row += len(batch)

    return {
        "rows": rows,
        "requested_aggregation_type": aggregation_type,
        "response_aggregation_type": response_aggregation or "NOT_RETURNED",
        "api_calls": api_calls,
    }


def build_daily_rows(
    start_date: date,
    end_date: date,
    api_rows: list[dict[str, Any]],
    aggregation_type: str,
) -> list[dict[str, Any]]:
    """Include every requested date and distinguish missing rows from zero."""

    by_date = {
        row.get("keys", [""])[0]: row
        for row in api_rows
        if row.get("keys")
    }

    output: list[dict[str, Any]] = []
    current = start_date

    while current <= end_date:
        key = current.isoformat()
        source = by_date.get(key)

        if source is None:
            output.append({
                "Date": key,
                "Data Row Returned": "NO ROW RETURNED",
                "Clicks": "",
                "Impressions": "",
                "CTR": "",
                "Average Position": "",
                "Response Aggregation Type": aggregation_type,
            })
        else:
            output.append({
                "Date": key,
                "Data Row Returned": "YES",
                "Clicks": source.get("clicks", 0),
                "Impressions": source.get("impressions", 0),
                "CTR": source.get("ctr", 0),
                "Average Position": source.get("position", 0),
                "Response Aggregation Type": aggregation_type,
            })

        current += timedelta(days=1)

    return output


def build_page_rows(api_rows: list[dict[str, Any]], aggregation_type: str) -> list[dict[str, Any]]:
    output: list[dict[str, Any]] = []

    for row in api_rows:
        keys = row.get("keys", [])
        output.append({
            "Page URL": keys[0] if keys else "",
            "Clicks": row.get("clicks", 0),
            "Impressions": row.get("impressions", 0),
            "CTR": row.get("ctr", 0),
            "Average Position": row.get("position", 0),
            "Response Aggregation Type": aggregation_type,
        })

    output.sort(
        key=lambda item: (
            -float(item["Clicks"] or 0),
            -float(item["Impressions"] or 0),
            item["Page URL"],
        )
    )
    return output


def classify_coverage(coverage_state: str) -> str:
    state = (coverage_state or "").strip().lower()

    if "not indexed" in state:
        if "discovered" in state:
            return "discovered_not_indexed"
        if "crawled" in state:
            return "crawled_not_indexed"
        return "not_indexed"

    if "indexed" in state:
        return "indexed"

    if "excluded" in state:
        return "excluded"

    if not state:
        return "not_returned"

    return "other"


def inspect_url(
    access_token: str,
    url: str,
    slug: str,
) -> dict[str, Any]:
    body = {
        "inspectionUrl": url,
        "siteUrl": SITE_URL,
        "languageCode": "en-US",
    }

    try:
        response = http_json(
            URL_INSPECTION_URL,
            method="POST",
            payload=body,
            access_token=access_token,
        )
    except ApiRequestError as exc:
        if exc.status in (401, 403, 429):
            raise
        return {
            "URL": url,
            "Slug": slug,
            "Verdict": "",
            "Coverage State": "",
            "Coverage Classification": "inspection_error",
            "Robots.txt State": "",
            "Indexing State": "",
            "Page Fetch State": "",
            "Last Crawl Time UTC": "",
            "Google Canonical": "",
            "User Canonical": "",
            "Crawled As": "",
            "Sitemaps": "",
            "Referring URLs": "",
            "Inspection Error": str(exc),
        }

    result = response.get("inspectionResult", {})
    status = result.get("indexStatusResult", {})

    coverage_state = status.get("coverageState", "")

    return {
        "URL": url,
        "Slug": slug,
        "Verdict": status.get("verdict", ""),
        "Coverage State": coverage_state,
        "Coverage Classification": classify_coverage(coverage_state),
        "Robots.txt State": status.get("robotsTxtState", ""),
        "Indexing State": status.get("indexingState", ""),
        "Page Fetch State": status.get("pageFetchState", ""),
        "Last Crawl Time UTC": status.get("lastCrawlTime", ""),
        "Google Canonical": status.get("googleCanonical", ""),
        "User Canonical": status.get("userCanonical", ""),
        "Crawled As": status.get("crawledAs", ""),
        "Sitemaps": " ; ".join(status.get("sitemap", [])),
        "Referring URLs": " ; ".join(status.get("referringUrls", [])),
        "Inspection Error": "",
    }


def write_csv(path: Path, fieldnames: list[str], rows: list[dict[str, Any]]) -> None:
    with path.open("w", newline="", encoding="utf-8-sig") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=fieldnames,
            extrasaction="ignore",
        )
        writer.writeheader()
        writer.writerows(rows)


def metric_sum(rows: list[dict[str, Any]], key: str) -> float:
    return round(
        sum(float(row.get(key, 0) or 0) for row in rows),
        3,
    )


def write_job_summary(
    path: Path,
    *,
    start_date: date,
    end_date: date,
    sitemap: dict[str, Any],
    property_summary: dict[str, Any] | None,
    inspection_summary: dict[str, int],
    page_count: int,
) -> None:
    lines = [
        "## GTI Google Search Console monitoring",
        "",
        f"- **Property:** {SITE_URL}",
        f"- **Reporting period:** {start_date.isoformat()} to {end_date.isoformat()} (28 complete PT days)",
        f"- **Sitemap:** {sitemap.get('path', SITEMAP_URL)}",
        f"- **Google last downloaded:** {sitemap.get('last_downloaded') or 'Not returned'}",
        f"- **Sitemap errors / warnings:** {sitemap.get('errors', 'Not returned')} / {sitemap.get('warnings', 'Not returned')}",
        f"- **URL inspections:** {sum(inspection_summary.values())}",
        f"- **Indexed:** {inspection_summary.get('indexed', 0)}",
        f"- **Discovered, not indexed:** {inspection_summary.get('discovered_not_indexed', 0)}",
        f"- **Crawled, not indexed:** {inspection_summary.get('crawled_not_indexed', 0)}",
        f"- **Other / excluded:** {inspection_summary.get('other', 0) + inspection_summary.get('excluded', 0)}",
        f"- **Inspection errors:** {inspection_summary.get('inspection_error', 0)}",
        f"- **Page rows returned:** {page_count}",
    ]

    if property_summary:
        lines.extend([
            "",
            "### Property-level Search Analytics",
            f"- **Clicks:** {property_summary.get('clicks', 0)}",
            f"- **Impressions:** {property_summary.get('impressions', 0)}",
            f"- **CTR:** {float(property_summary.get('ctr', 0) or 0):.2%}",
            f"- **Average position:** {float(property_summary.get('position', 0) or 0):.2f}",
        ])

    lines.extend([
        "",
        "> Page-level and property-level metrics use different aggregation methods and must not be added together.",
        "> This monitoring workflow reads the Google index; it does not request indexing and does not use the separate Indexing API.",
    ])

    summary_path = os.environ.get("GITHUB_STEP_SUMMARY", "")
    if summary_path:
        with Path(summary_path).open("a", encoding="utf-8") as handle:
            handle.write("\n".join(lines) + "\n")


def run_self_tests() -> None:
    start, end = get_reporting_window(date(2026, 12, 16))
    assert start.isoformat() == "2026-11-16"
    assert end.isoformat() == "2026-12-13"
    assert (end - start).days + 1 == 28

    sample_rows = [
        {"keys": ["2026-11-16"], "clicks": 2, "impressions": 10, "ctr": 0.2, "position": 3.0}
    ]
    daily = build_daily_rows(
        date(2026, 11, 16),
        date(2026, 11, 17),
        sample_rows,
        "byProperty",
    )
    assert len(daily) == 2
    assert daily[0]["Data Row Returned"] == "YES"
    assert daily[1]["Data Row Returned"] == "NO ROW RETURNED"
    assert daily[1]["Clicks"] == ""

    assert classify_coverage("Submitted and indexed") == "indexed"
    assert classify_coverage("Discovered - currently not indexed") == "discovered_not_indexed"
    assert classify_coverage("Crawled - currently not indexed") == "crawled_not_indexed"

    print("GTI Search Console monitor self-tests passed.")


def main() -> int:
    if "--self-test" in sys.argv:
        run_self_tests()
        return 0

    print("GTI Google Search Console monitoring started.")

    access_token = refresh_access_token()
    slugs = read_article_slugs()

    if len(slugs) + 1 > MAX_URL_INSPECTIONS:
        raise MonitoringError(
            f"The article archive and homepage require {len(slugs) + 1} URL inspections, "
            f"exceeding the configured per-run safety cap of {MAX_URL_INSPECTIONS}."
        )

    start_date, end_date = get_reporting_window()

    print(f"Reporting period: {start_date} to {end_date} ({REPORT_TIMEZONE}).")
    print(f"Published article URLs found: {len(slugs)}.")

    # Read-only sitemap status.
    sitemap_status = get_sitemap_status(access_token)

    # Property-level daily report.
    daily_result = run_search_analytics_query(
        access_token,
        start_date,
        end_date,
        ["date"],
        "byProperty",
    )
    daily_rows = daily_result["rows"]
    daily_output = build_daily_rows(
        start_date,
        end_date,
        daily_rows,
        daily_result["response_aggregation_type"],
    )

    # Property-level period summary, intentionally separate from page rows.
    summary_result = run_search_analytics_query(
        access_token,
        start_date,
        end_date,
        [],
        "byProperty",
    )
    summary_rows = summary_result["rows"]
    property_summary = summary_rows[0] if summary_rows else {}

    # Page-level report. The API selects its canonical-page aggregation.
    page_result = run_search_analytics_query(
        access_token,
        start_date,
        end_date,
        ["page"],
        "auto",
    )
    page_output = build_page_rows(
        page_result["rows"],
        page_result["response_aggregation_type"],
    )

    # Inspect homepage and every published article URL.
    urls = [(SITE_URL, "")]
    urls.extend(
        (
            urllib.parse.urljoin(SITE_URL, f"insights/{slug}"),
            slug,
        )
        for slug in slugs
    )

    inspection_output: list[dict[str, Any]] = []
    for index, (url, slug) in enumerate(urls, start=1):
        print(f"Inspecting {index}/{len(urls)}: {url}")
        inspection_output.append(
            inspect_url(access_token, url, slug)
        )
        if index < len(urls):
            time.sleep(URL_INSPECTION_DELAY_SECONDS)

    inspection_summary: dict[str, int] = {}
    for row in inspection_output:
        label = row.get("Coverage Classification", "other")
        inspection_summary[label] = inspection_summary.get(label, 0) + 1

    output_dir = Path(
        os.environ.get(
            "GSC_OUTPUT_DIR",
            str(ROOT / "gsc-monitoring-output"),
        )
    )
    output_dir.mkdir(parents=True, exist_ok=True)

    timestamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")

    daily_file = output_dir / f"gti-search-console-daily-{timestamp}.csv"
    pages_file = output_dir / f"gti-search-console-pages-{timestamp}.csv"
    inspection_file = output_dir / f"gti-search-console-url-inspections-{timestamp}.csv"
    metadata_file = output_dir / f"gti-search-console-metadata-{timestamp}.json"

    write_csv(
        daily_file,
        [
            "Date",
            "Data Row Returned",
            "Clicks",
            "Impressions",
            "CTR",
            "Average Position",
            "Response Aggregation Type",
        ],
        daily_output,
    )

    write_csv(
        pages_file,
        [
            "Page URL",
            "Clicks",
            "Impressions",
            "CTR",
            "Average Position",
            "Response Aggregation Type",
        ],
        page_output,
    )

    write_csv(
        inspection_file,
        [
            "URL",
            "Slug",
            "Verdict",
            "Coverage State",
            "Coverage Classification",
            "Robots.txt State",
            "Indexing State",
            "Page Fetch State",
            "Last Crawl Time UTC",
            "Google Canonical",
            "User Canonical",
            "Crawled As",
            "Sitemaps",
            "Referring URLs",
            "Inspection Error",
        ],
        inspection_output,
    )

    property_metrics = {
        "clicks": property_summary.get("clicks", 0),
        "impressions": property_summary.get("impressions", 0),
        "ctr": property_summary.get("ctr", 0),
        "average_position": property_summary.get("position", 0),
    }

    metadata = {
        "report_name": "GTI Google Search Console Monitoring",
        "property": SITE_URL,
        "report_generated_utc": datetime.now(timezone.utc).isoformat(),
        "reporting_timezone": REPORT_TIMEZONE,
        "reporting_buffer_days": REPORTING_BUFFER_DAYS,
        "reporting_period_days": REPORTING_PERIOD_DAYS,
        "start_date": start_date.isoformat(),
        "end_date": end_date.isoformat(),
        "search_type": "web",
        "data_state": "final",
        "data_scope": "overall",
        "sitemap": sitemap_status,
        "daily_property_report": {
            "requested_aggregation": "byProperty",
            "response_aggregation": daily_result["response_aggregation_type"],
            "rows_returned": len(daily_rows),
            "calendar_dates_without_rows": [
                row["Date"]
                for row in daily_output
                if row["Data Row Returned"] != "YES"
            ],
            "daily_click_sum": metric_sum(daily_rows, "clicks"),
            "daily_impression_sum": metric_sum(daily_rows, "impressions"),
            "api_calls": daily_result["api_calls"],
        },
        "period_property_summary": {
            "requested_aggregation": "byProperty",
            "response_aggregation": summary_result["response_aggregation_type"],
            "api_calls": summary_result["api_calls"],
            "metrics": property_metrics,
        },
        "page_performance_report": {
            "requested_aggregation": "auto",
            "response_aggregation": page_result["response_aggregation_type"],
            "rows_returned": len(page_output),
            "click_sum": metric_sum(page_result["rows"], "clicks"),
            "impression_sum": metric_sum(page_result["rows"], "impressions"),
            "api_calls": page_result["api_calls"],
            "completeness_note": (
                "Search Analytics does not guarantee that every possible detailed row is returned."
            ),
        },
        "url_inspection_report": {
            "urls_inspected": len(inspection_output),
            "articles_inspected": len(slugs),
            "homepage_included": True,
            "per_site_daily_safety_cap": MAX_URL_INSPECTIONS,
            "classification_counts": inspection_summary,
            "inspection_errors": sum(
                1 for row in inspection_output if row.get("Inspection Error")
            ),
        },
        "interpretation_note": (
            "Property-level and page-level Search Analytics metrics use different aggregation. "
            "Do not compare their totals as equivalent. URL Inspection reports the indexed "
            "version known to Google and does not test live indexability."
        ),
    }

    with metadata_file.open("w", encoding="utf-8") as handle:
        json.dump(metadata, handle, indent=2, ensure_ascii=False)

    write_job_summary(
        metadata_file,
        start_date=start_date,
        end_date=end_date,
        sitemap=sitemap_status,
        property_summary=property_summary,
        inspection_summary=inspection_summary,
        page_count=len(page_output),
    )

    errors = metadata["url_inspection_report"]["inspection_errors"]

    print("")
    print("GTI Search Console monitoring completed.")
    print(f"Daily property clicks: {metadata['daily_property_report']['daily_click_sum']}")
    print(f"Daily property impressions: {metadata['daily_property_report']['daily_impression_sum']}")
    print(f"Property summary: {property_metrics}")
    print(f"Page rows returned: {len(page_output)}")
    print(f"URLs inspected: {len(inspection_output)}")
    print(f"URL inspection errors: {errors}")
    print(f"Reports saved to: {output_dir}")

    if errors:
        print(
            f"::warning::{errors} URL inspection request(s) returned errors. "
            "See the URL Inspection CSV and metadata artifact."
        )

    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except MonitoringError as exc:
        print(f"::error::{exc}", file=sys.stderr)
        raise SystemExit(1)
