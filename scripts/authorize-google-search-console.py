#!/usr/bin/env python3
"""Generate a Google Search Console OAuth refresh token locally.

Use a Google OAuth Desktop app client configured for Personal mode. The
refresh token is printed once to the local terminal; it is never written to
the repository or sent to ChatGPT.
"""

from __future__ import annotations

import base64
import getpass
import hashlib
import json
import secrets
import sys
import urllib.error
import urllib.parse
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer
from typing import Any

AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
TOKEN_URL = "https://oauth2.googleapis.com/token"
SCOPE = "https://www.googleapis.com/auth/webmasters"
USER_AGENT = "GTI-GSC-OAuth-Setup/1.0"


class OAuthSetupError(RuntimeError):
    pass


def post_form(url: str, values: dict[str, str]) -> dict[str, Any]:
    request = urllib.request.Request(
        url,
        data=urllib.parse.urlencode(values).encode("utf-8"),
        headers={
            "Content-Type": "application/x-www-form-urlencoded",
            "User-Agent": USER_AGENT,
            "Accept": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=35) as response:
            payload = response.read()
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise OAuthSetupError(
            f"Google OAuth returned HTTP {exc.code}: {body[:1200]}"
        ) from exc
    except urllib.error.URLError as exc:
        raise OAuthSetupError(f"Could not reach Google OAuth: {exc.reason}") from exc

    try:
        return json.loads(payload)
    except json.JSONDecodeError as exc:
        raise OAuthSetupError("Google OAuth returned invalid JSON.") from exc


def make_code_verifier() -> str:
    return base64.urlsafe_b64encode(secrets.token_bytes(64)).decode("ascii").rstrip("=")


def make_code_challenge(verifier: str) -> str:
    digest = hashlib.sha256(verifier.encode("ascii")).digest()
    return base64.urlsafe_b64encode(digest).decode("ascii").rstrip("=")


def authorize_in_browser(client_id: str) -> tuple[str, str, str]:
    state = secrets.token_urlsafe(32)
    verifier = make_code_verifier()
    challenge = make_code_challenge(verifier)
    result: dict[str, str] = {}

    class CallbackHandler(BaseHTTPRequestHandler):
        def do_GET(self) -> None:  # noqa: N802
            query = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            returned_state = query.get("state", [""])[0]
            if returned_state != state:
                result["error"] = "OAuth state did not match. Close the browser and retry."
            elif query.get("error"):
                result["error"] = query["error"][0]
            elif query.get("code"):
                result["code"] = query["code"][0]
            else:
                result["error"] = "Google did not return an authorisation code."

            page = (
                "<!doctype html><html><head><meta charset='utf-8'>"
                "<title>GTI Google authorisation</title></head><body>"
                "<h2>Google authorisation response received.</h2>"
                "<p>You may close this browser tab and return to the terminal.</p>"
                "</body></html>"
            )
            body = page.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, format: str, *args: object) -> None:
            return

    try:
        server = HTTPServer(("127.0.0.1", 0), CallbackHandler)
    except OSError as exc:
        raise OAuthSetupError(
            "Could not start the temporary local OAuth callback listener."
        ) from exc

    server.timeout = 300
    port = server.server_address[1]
    redirect_uri = f"http://127.0.0.1:{port}"

    params = {
        "client_id": client_id,
        "redirect_uri": redirect_uri,
        "response_type": "code",
        "scope": SCOPE,
        "access_type": "offline",
        "prompt": "consent",
        "include_granted_scopes": "true",
        "state": state,
        "code_challenge": challenge,
        "code_challenge_method": "S256",
    }
    authorization_url = AUTH_URL + "?" + urllib.parse.urlencode(params)

    print("A browser window will open for Google authorisation.")
    print("Sign in using the Google account that owns the GTI Search Console property.")
    print("Grant only the requested Search Console sitemap-management access.")
    print("Waiting for the Google redirect on this computer (maximum 5 minutes)...")

    try:
        opened = webbrowser.open(authorization_url, new=1, autoraise=True)
        if not opened:
            print("The browser did not open automatically. Copy this URL into your browser:")
            print(authorization_url)
        server.handle_request()
    finally:
        server.server_close()

    if "error" in result:
        raise OAuthSetupError(result["error"])
    if not result.get("code"):
        raise OAuthSetupError(
            "No Google authorisation response arrived. Re-run the helper and try again."
        )

    return result["code"], verifier, redirect_uri


def main() -> int:
    print("GTI Google Search Console OAuth setup")
    print("Use a Google OAuth client of type Desktop app, configured for Personal mode.")
    client_id = input("OAuth Desktop client ID: ").strip()
    if not client_id:
        raise OAuthSetupError("A client ID is required.")

    # Desktop clients do not normally require a client secret. This optional
    # field supports client configurations where Google issued one.
    client_secret = getpass.getpass(
        "OAuth client secret (press Enter if the Desktop client has none): "
    ).strip()

    authorization_code, verifier, redirect_uri = authorize_in_browser(client_id)

    token_values = {
        "client_id": client_id,
        "code": authorization_code,
        "code_verifier": verifier,
        "redirect_uri": redirect_uri,
        "grant_type": "authorization_code",
    }
    if client_secret:
        token_values["client_secret"] = client_secret

    token_payload = post_form(TOKEN_URL, token_values)
    refresh_token = token_payload.get("refresh_token")
    if not isinstance(refresh_token, str) or not refresh_token:
        raise OAuthSetupError(
            "Google did not return a refresh token. Remove the app's previous access "
            "from your Google Account security settings, then run this helper again."
        )

    granted_scopes = token_payload.get("scope", "")
    if granted_scopes and SCOPE not in granted_scopes.split():
        raise OAuthSetupError(
            "Google did not grant the required webmasters scope. No token was printed."
        )

    print()
    print("OAuth authorisation completed. Copy the values below directly into GitHub Actions secrets.")
    print("Do not paste these values into ChatGPT, issues, commits, or public files.")
    print()
    print("GSC_OAUTH_CLIENT_ID=" + client_id)
    if client_secret:
        print("GSC_OAUTH_CLIENT_SECRET=" + client_secret)
    print("GSC_OAUTH_REFRESH_TOKEN=" + refresh_token)
    print()
    print("The refresh token is now visible only in this local terminal session.")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except OAuthSetupError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        raise SystemExit(1)
