#!/usr/bin/env python3
"""Submit GTI's production sitemap to Google Search Console.

This script uses only Python's standard library. It validates the canonical
production sitemap and robots.txt before using an OAuth refresh token to call
the Search Console Sitemaps API.
"""

from __future__ import annotations

import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
ARTICLES_FILE = ROOT / "src" / "data" / "articles.ts"

SITE_URL = "https://www.globaltradeintell.com/"
SITEMAP_URL = "https://www.globaltradeintell.com/sitemap.xml"
ROBOTS_URL = "https://www.globaltradeintell.com/robots.txt"
OAUTH_TOKEN_URL = "https://oauth2.googleapis.com/token"
SEARCH_CONSOLE_SCOPE = "https://www.googleapis.com/auth/webmasters"
API_BASE = "https://www.googleapis.com/webmasters/v3"

ARTICLE_SLUG_RE = re.compile(r"""["']?slug["']?\s*:\s*["']([a-z0-9-]+)["']""")
USER_AGENT = "GTI-Google-Search-Console-Sitemap/1.0"


class SubmissionError(RuntimeError):
    """Raised when validation, OAuth, or the Search Console API fails."""


def http_request(
    url: str,
    *,
    method: str = "GET",
    data: bytes | None = None,
    headers: dict[str, str] | None = None,
    timeout: int = 35,
) -> tuple[int, bytes]:
    request_headers = {"User-Agent": USER_AGENT}
    if headers:
        request_headers.update(headers)

    request = urllib.request.Request(
        url,
        data=data,
        headers=request_headers,
        method=method,
    )
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            return response.status, response.read()
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise SubmissionError(
            f"{method} {url} returned HTTP {exc.code}: {body[:1600]}"
        ) from exc
    except urllib.error.URLError as exc:
        raise SubmissionError(f"Could not reach {url}: {exc.reason}") from exc


def fetch_article_slugs() -> list[str]:
    if not ARTICLES_FILE.is_file():
        raise SubmissionError(f"Article source file not found: {ARTICLES_FILE}")

    source = ARTICLES_FILE.read_text(encoding="utf-8")
    slugs = ARTICLE_SLUG_RE.findall(source)
    if not slugs:
        raise SubmissionError("No article slugs were found in src/data/articles.ts.")

    duplicates = sorted({slug for slug in slugs if slugs.count(slug) > 1})
    if duplicates:
        raise SubmissionError(
            "Duplicate article slugs exist in src/data/articles.ts: "
            + ", ".join(duplicates)
        )
    return slugs


def validate_public_sitemap() -> dict[str, Any]:
    slugs = fetch_article_slugs()

    sitemap_status, sitemap_body = http_request(SITEMAP_URL)
    if sitemap_status != 200:
        raise SubmissionError(f"Production sitemap returned HTTP {sitemap_status}.")

    try:
        root = ET.fromstring(sitemap_body)
    except ET.ParseError as exc:
        raise SubmissionError(f"Production sitemap is not valid XML: {exc}") from exc

    if root.tag.rsplit("}", 1)[-1] != "urlset":
        raise SubmissionError(
            "Expected sitemap.xml to be a urlset, not a sitemap index or another XML type."
        )

    sitemap_urls: list[str] = []
    urls_with_lastmod: set[str] = set()
    for url_element in list(root):
        loc_element = url_element.find("{*}loc")
        if loc_element is None or not (loc_element.text or "").strip():
            continue
        loc = (loc_element.text or "").strip()
        sitemap_urls.append(loc)

        lastmod_element = url_element.find("{*}lastmod")
        if lastmod_element is not None and (lastmod_element.text or "").strip():
            urls_with_lastmod.add(loc)

    if not sitemap_urls:
        raise SubmissionError("The live sitemap contains no URL entries.")
    if len(sitemap_urls) != len(set(sitemap_urls)):
        raise SubmissionError("The live sitemap contains duplicate URL entries.")

    expected_article_urls = {
        urllib.parse.urljoin(SITE_URL, f"insights/{slug}") for slug in slugs
    }
    sitemap_url_set = set(sitemap_urls)
    missing = sorted(expected_article_urls - sitemap_url_set)
    if missing:
        preview = ", ".join(missing[:12])
        suffix = " ..." if len(missing) > 12 else ""
        raise SubmissionError(
            "Refusing to submit: sitemap is missing article URLs from the current "
            f"main-branch archive ({len(missing)} missing): {preview}{suffix}"
        )

    missing_lastmod = sorted(expected_article_urls - urls_with_lastmod)
    if missing_lastmod:
        preview = ", ".join(missing_lastmod[:12])
        suffix = " ..." if len(missing_lastmod) > 12 else ""
        raise SubmissionError(
            "Refusing to submit: one or more article sitemap entries have no lastmod: "
            + preview
            + suffix
        )

    robots_status, robots_body = http_request(ROBOTS_URL)
    if robots_status != 200:
        raise SubmissionError(f"Production robots.txt returned HTTP {robots_status}.")

    robots_text = robots_body.decode("utf-8", errors="replace")
    sitemap_directives = [
        line.split(":", 1)[1].strip()
        for line in robots_text.splitlines()
        if line.strip().lower().startswith("sitemap:")
    ]
    if SITEMAP_URL not in sitemap_directives:
        raise SubmissionError(
            "robots.txt does not contain the canonical GTI sitemap directive."
        )

    return {
        "article_count": len(slugs),
        "sitemap_url_count": len(sitemap_urls),
        "sitemap_status": sitemap_status,
        "robots_status": robots_status,
    }


def get_access_token() -> str:
    client_id = os.environ.get("GSC_OAUTH_CLIENT_ID", "").strip()
    refresh_token = os.environ.get("GSC_OAUTH_REFRESH_TOKEN", "").strip()
    client_secret = os.environ.get("GSC_OAUTH_CLIENT_SECRET", "").strip()

    if not client_id:
        raise SubmissionError("GitHub secret GSC_OAUTH_CLIENT_ID is not configured.")
    if not refresh_token:
        raise SubmissionError("GitHub secret GSC_OAUTH_REFRESH_TOKEN is not configured.")

    form = {
        "client_id": client_id,
        "refresh_token": refresh_token,
        "grant_type": "refresh_token",
    }
    # Desktop OAuth clients do not require a client secret. It remains optional
    # so a Web application OAuth client can also be used if configured securely.
    if client_secret:
        form["client_secret"] = client_secret

    status, body = http_request(
        OAUTH_TOKEN_URL,
        method="POST",
        data=urllib.parse.urlencode(form).encode("utf-8"),
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    if status != 200:
        raise SubmissionError(f"Google OAuth token refresh returned HTTP {status}.")

    try:
        payload = json.loads(body)
    except json.JSONDecodeError as exc:
        raise SubmissionError("Google OAuth token endpoint returned invalid JSON.") from exc

    access_token = payload.get("access_token")
    if not isinstance(access_token, str) or not access_token:
        error = payload.get("error_description") or payload.get("error") or "unknown error"
        raise SubmissionError(f"Google did not return an access token: {error}")

    granted_scopes = payload.get("scope")
    if isinstance(granted_scopes, str) and granted_scopes:
        if SEARCH_CONSOLE_SCOPE not in granted_scopes.split():
            raise SubmissionError(
                "The refreshed OAuth token does not include the required "
                "webmasters scope. Re-authorise the Desktop OAuth client."
            )
    return access_token


def search_console_sitemap_endpoint() -> str:
    encoded_site = urllib.parse.quote(SITE_URL, safe="")
    encoded_feed = urllib.parse.quote(SITEMAP_URL, safe="")
    return f"{API_BASE}/sites/{encoded_site}/sitemaps/{encoded_feed}"


def submit_and_read_sitemap(access_token: str) -> dict[str, Any]:
    endpoint = search_console_sitemap_endpoint()
    headers = {
        "Authorization": f"Bearer {access_token}",
        "Accept": "application/json",
    }

    submit_status, _ = http_request(
        endpoint,
        method="PUT",
        headers=headers,
    )
    if submit_status not in (200, 201, 204):
        raise SubmissionError(
            f"Google Search Console sitemap submission returned HTTP {submit_status}."
        )

    # The PUT endpoint returns an empty body on success. Follow it with GET so
    # the run can record the actual Search Console sitemap resource.
    read_status, response_body = http_request(endpoint, headers=headers)
    if read_status != 200:
        raise SubmissionError(
            f"Sitemap was submitted (HTTP {submit_status}), but its follow-up "
            f"status read returned HTTP {read_status}."
        )

    try:
        resource = json.loads(response_body)
    except json.JSONDecodeError as exc:
        raise SubmissionError(
            "Sitemap submission succeeded, but Search Console returned invalid "
            "JSON when the sitemap status was read."
        ) from exc

    if resource.get("path") and resource["path"] != SITEMAP_URL:
        raise SubmissionError(
            "Search Console returned an unexpected sitemap path: "
            + str(resource["path"])
        )

    return {
        "submit_http_status": submit_status,
        "last_submitted": resource.get("lastSubmitted"),
        "last_downloaded": resource.get("lastDownloaded"),
        "is_pending": resource.get("isPending"),
        "errors": resource.get("errors"),
        "warnings": resource.get("warnings"),
        "contents": resource.get("contents"),
    }


def main() -> int:
    print("Validating GTI's canonical production sitemap and robots.txt ...")
    validation = validate_public_sitemap()
    print(
        "Live checks passed: "
        f"{validation['article_count']} unique article records; "
        f"{validation['sitemap_url_count']} sitemap URLs; "
        f"sitemap HTTP {validation['sitemap_status']}; "
        f"robots.txt HTTP {validation['robots_status']}."
    )

    print("Refreshing the authorised Google OAuth access token ...")
    access_token = get_access_token()

    print("Submitting the stable GTI sitemap to Google Search Console ...")
    status = submit_and_read_sitemap(access_token)

    print("Google Search Console accepted the sitemap submission.")
    print("Property: " + SITE_URL)
    print("Sitemap: " + SITEMAP_URL)
    print("Submission HTTP status: " + str(status["submit_http_status"]))
    print("Google lastSubmitted: " + str(status["last_submitted"]))
    print("Google lastDownloaded: " + str(status["last_downloaded"]))
    print("Google isPending: " + str(status["is_pending"]))
    print("Google errors: " + str(status["errors"]))
    print("Google warnings: " + str(status["warnings"]))
    print(
        "Note: sitemap submission is a discovery notification. It does not "
        "confirm that any individual article has been crawled or indexed."
    )
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except SubmissionError as exc:
        print(f"::error::{exc}", file=sys.stderr)
        raise SystemExit(1)
