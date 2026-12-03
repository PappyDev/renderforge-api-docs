"""Zero-dependency Python 3 example for the RenderForge API."""

import base64
import json
import os
import urllib.request

API_KEY = os.environ["RENDERFORGE_API_KEY"]
BASE_URL = "https://edge.lonestarrust.com"


def post_json(path: str, payload: dict) -> dict:
    req = urllib.request.Request(
        f"{BASE_URL}{path}",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "X-API-Key": API_KEY,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def main() -> None:
    md = post_json("/v1/url-to-markdown", {"url": "https://example.com", "main_content_only": True})
    print("URL -> Markdown:", md["title"], f"({md['word_count']} words)")

    doc = post_json(
        "/v1/doc-to-markdown",
        {"url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"},
    )
    print("Doc -> Markdown:", doc["format"], f"pages={doc['pages']}, ocr={doc['ocr_used']}")

    pdf = post_json(
        "/v1/html-to-pdf",
        {"html": "<h1>Invoice #1001</h1><p>Total: $49.00</p>", "return_base64": True},
    )
    with open("invoice.pdf", "wb") as f:
        f.write(base64.b64decode(pdf["base64"]))
    print("HTML -> PDF: saved invoice.pdf", f"({pdf['size_bytes']} bytes)")

    shot = post_json(
        "/v1/screenshot",
        {"url": "https://example.com", "width": 1280, "height": 720, "format": "png", "return_base64": True},
    )
    with open("preview.png", "wb") as f:
        f.write(base64.b64decode(shot["base64"]))
    print("Screenshot: saved preview.png", f"({shot['size_bytes']} bytes)")

    contacts = post_json("/v1/extract-contacts", {"url": "https://apify.com", "crawl_contact_pages": True})
    print("Contacts:", contacts["email_count"], "emails,", len(contacts["social_links"]), "social platforms")

    tech = post_json("/v1/tech-stack", {"url": "https://github.com"})
    print("Tech Stack:", [t["name"] for t in tech["technologies"]])

    seo = post_json("/v1/seo-audit", {"url": "https://example.com"})
    print("SEO Audit Score:", seo["score"], "/ 100")

    tables = post_json("/v1/extract-tables", {"url": "https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml"})
    print("Tables extracted:", tables["table_count"])


if __name__ == "__main__":
    main()
