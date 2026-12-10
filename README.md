# RenderForge — Headless Web, Document & Web Intelligence API + MCP Server

[![Live API](https://img.shields.io/badge/API-edge.lonestarrust.com-0ea5e9)](https://edge.lonestarrust.com/)
[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable%20HTTP-22c55e)](https://edge.lonestarrust.com/.well-known/mcp.json)
[![RenderForge Web & Document Engine MCP connector – tool definition quality and endpoint health on Glama](https://glama.ai/mcp/connectors/io.github.PappyDev/renderforge/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.PappyDev/renderforge)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate)](./LICENSE)

All-in-one headless Chromium, document conversion, and B2B web intelligence engine built for **AI agents, RAG pipelines, lead enrichment, n8n/Make workflows, and SaaS backends**.

- **Homepage & Free Live Demo:** https://edge.lonestarrust.com/
- **OpenAPI / Swagger Docs:** https://edge.lonestarrust.com/docs
- **LLM Discovery:** https://edge.lonestarrust.com/llms.txt
- **MCP Discovery:** https://edge.lonestarrust.com/.well-known/mcp.json

---

## Capabilities & Endpoints

All endpoints accept both **`POST` (JSON body)** and **`GET` (query parameters)** and require authentication via `X-API-Key: <key>` or `Authorization: Bearer <key>` (except `/health`).

| Capability | Endpoint | Credits | Description |
| :--- | :--- | :---: | :--- |
| **Webpage → Markdown** | `POST` / `GET` `/v1/url-to-markdown` | 1 | Renders JavaScript-heavy pages in headless Chromium, strips boilerplate, and returns clean Markdown, page title, word count, and estimated token count. |
| **Document / Image → Markdown (OCR)** | `POST` / `GET` `/v1/doc-to-markdown` | 2 | Extracts Markdown and tables from PDF, DOCX, XLSX, PPTX, HTML, TXT, CSV, PNG, JPEG, or WEBP files (multipart upload on `POST`, or public `url`) with automatic Tesseract OCR fallback. |
| **HTML / URL → PDF** | `POST` / `GET` `/v1/html-to-pdf` | 2 | Renders HTML/CSS or public webpage URLs into print-ready PDFs (configurable paper size, margins, scale, landscape, and raw binary or base64 JSON response). |
| **Website Screenshot / OG Image** | `POST` / `GET` `/v1/screenshot` | 1 | Captures viewport or full-page `png`, `jpeg`, or `webp` screenshots of any public URL or raw HTML markup (raw binary or base64 JSON response). |
| **Contact & Social Extractor** | `POST` / `GET` `/v1/extract-contacts` | 1 | Extracts deduplicated emails, phone numbers, and social profiles (LinkedIn, X/Twitter, Facebook, Instagram, YouTube, GitHub, TikTok, Discord) plus Contact/About pages. |
| **Tech Stack & Security Detector** | `POST` / `GET` `/v1/tech-stack` | 1 | Fingerprints CMS, ecommerce platform, frontend frameworks, analytics, marketing tools, payments, CDNs, web servers, and HTTP security headers. |
| **Technical SEO & SSL Audit** | `POST` / `GET` `/v1/seo-audit` | 1 | Scores technical SEO (0–100), issues, meta/OG/Twitter tags, headings, JSON-LD types, `robots.txt`/sitemaps, TLS certificate expiry, DNS IPs, and broken links. |
| **HTML Table & JSON-LD Extractor** | `POST` / `GET` `/v1/extract-tables` | 1 | Extracts HTML tables as structured JSON rows, JSON-LD schema blocks, OpenGraph tags, and deduplicated links. |
| **Email & Domain Verification (RDAP)** | `POST` / `GET` `/v1/verify-email` | 1 | Checks email syntax, disposable/free/role status, mail provider, MX/A/SPF/DMARC DNS records, and RDAP registration age/registrar. |
| **SEC EDGAR Filings & XBRL** | `POST` / `GET` `/v1/sec-filings` | 2 | Fetches SEC EDGAR filings (`10-K`/`10-Q`/`8-K`/`4`), XBRL financial highlights, and optional Markdown + financial table extraction. |
| **Invoice & Receipt OCR Parser** | `POST` / `GET` `/v1/parse-invoice` | 2 | Parses PDF/image invoices or raw text (with OCR fallback) into structured vendor, invoice #, dates, tax, totals, and line items. |
| **FX, Metals & Treasury Market Data** | `POST` / `GET` `/v1/market-data` | 1 | Returns normalized live ECB FX rates, Gold/Silver/Platinum/Palladium/Copper spot prices, US Treasury yields, and crypto spot rates. |
| **Account Credit Usage** | `GET /v1/usage` | 0 | Returns current plan, rate limit, monthly credit allowance, used credits, and reset timestamp. |
| **Service Health** | `GET /health` | 0 | Unauthenticated readiness check for API, Redis, Gotenberg, and Chromium. |

---

## Model Context Protocol (MCP) Server

RenderForge exposes a hosted **Streamable HTTP** MCP server at:

```text
https://edge.lonestarrust.com/mcp
```

**Available MCP Tools (12):**
- `url_to_markdown` — Convert any public URL to clean Markdown via headless Chromium
- `doc_to_markdown` — Extract Markdown (with OCR) from PDF, DOCX, XLSX, PPTX, or image URLs
- `html_to_pdf` — Render HTML/CSS or a public URL into a base64 PDF
- `website_screenshot` — Capture a PNG/JPEG/WEBP screenshot or HTML social preview image
- `extract_contacts` — Extract emails, phone numbers, and social profiles from websites
- `detect_tech_stack` — Fingerprint CMS, frameworks, analytics, CDNs, and security headers
- `seo_audit` — Run technical SEO, SSL, DNS, and broken-link audits
- `extract_tables` — Extract HTML tables as JSON rows, JSON-LD blocks, and links
- `verify_email` — Verify email syntax, disposable/free/role status, MX/SPF/DMARC, and RDAP registration
- `sec_filings` — Retrieve SEC EDGAR filings, XBRL financials, and filing Markdown/tables
- `parse_invoice` — Parse PDF/image invoices or text into structured vendor, totals, and line items
- `market_data` — Fetch live ECB FX, Gold/Silver/Copper spot metals, US Treasury yields, and crypto rates

- **Glama MCP Connector & Inspector (Grade A · MCP Inspector):**  
  https://glama.ai/mcp/connectors/io.github.PappyDev/renderforge — Browse tool schemas, check live uptime, or test tools interactively with [Glama MCP Inspector](https://glama.ai/mcp/inspector).

### Claude Desktop / Cursor / Windsurf / Antigravity Config

**Try immediately with 5 free tool calls/day per IP — no API key required.** Connect with just the URL:

```json
{
  "mcpServers": {
    "renderforge": {
      "url": "https://edge.lonestarrust.com/mcp"
    }
  }
}
```

For higher monthly quotas (starting with a free 100-credit/month key at https://edge.lonestarrust.com/#pricing), copy [`mcp.json`](./mcp.json) and add your `X-API-Key` header:

```json
{
  "mcpServers": {
    "renderforge": {
      "url": "https://edge.lonestarrust.com/mcp",
      "headers": {
        "X-API-Key": "YOUR_RENDERFORGE_API_KEY"
      }
    }
  }
}
```

---

## REST Quickstart

Ready-to-run client scripts live in [`examples/`](./examples):

- **cURL (`POST`, `GET`, & MCP):** [`examples/curl.sh`](./examples/curl.sh)
- **Python 3 (zero external dependencies):** [`examples/python_example.py`](./examples/python_example.py)
- **Node.js 18+ (`fetch`):** [`examples/node_example.mjs`](./examples/node_example.mjs)
- **n8n HTTP Request Workflow (URL -> Markdown):** [`examples/n8n_http_node.json`](./examples/n8n_http_node.json)
- **n8n B2B Lead Enrichment, ICP Scoring & PDF Outreach:** [`examples/n8n_lead_enrichment.json`](./examples/n8n_lead_enrichment.json)
- **n8n Weekly SEO, SSL Expiry & Broken-Link Monitor (PDF + Gmail):** [`examples/n8n_seo_audit_report.json`](./examples/n8n_seo_audit_report.json)
- **n8n Multi-Format RAG Ingestion (Web + PDF OCR → Vector DB):** [`examples/n8n_rag_web_and_pdf_to_markdown.json`](./examples/n8n_rag_web_and_pdf_to_markdown.json)
- **Full OpenAPI 3.0.3 Spec:** [`openapi.yaml`](./openapi.yaml)

```bash
export RENDERFORGE_API_KEY="YOUR_RENDERFORGE_API_KEY"

curl -sS -X POST https://edge.lonestarrust.com/v1/url-to-markdown \
  -H "Content-Type: application/json" \
  -H "X-API-Key: $RENDERFORGE_API_KEY" \
  -d '{"url": "https://example.com", "main_content_only": true}'
```

---

## Get an API Key & Supported Marketplaces

Choose whichever billing platform fits your stack:

- **Direct Subscriptions (Polar.sh — Starter \$15/mo, Pro \$49/mo, Scale \$149/mo):**  
  https://edge.lonestarrust.com/#pricing
- **Apify Store (Pay-Per-Event Actors, no monthly commitment):**
  - [URL to Clean Markdown](https://apify.com/renderforge-dev/renderforge-url-to-markdown)
  - [Document to Markdown (OCR)](https://apify.com/renderforge-dev/renderforge-doc-to-markdown)
  - [HTML & URL to PDF](https://apify.com/renderforge-dev/renderforge-html-to-pdf)
  - [Website Screenshot & OG Image](https://apify.com/renderforge-dev/renderforge-website-screenshot)
  - [Bulk Contact & Social Extractor](https://apify.com/renderforge-dev/renderforge-contact-extractor)
  - [Bulk Tech Stack & CMS Detector](https://apify.com/renderforge-dev/renderforge-tech-stack-detector)
  - [Bulk Technical SEO & SSL Auditor](https://apify.com/renderforge-dev/renderforge-seo-audit)
  - [Webpage Table & JSON-LD Extractor](https://apify.com/renderforge-dev/renderforge-table-extractor)
  - [Email Verifier, DNS & RDAP Checker](https://apify.com/renderforge-dev/renderforge-email-verifier)
  - [SEC EDGAR Filings & XBRL Financials](https://apify.com/renderforge-dev/renderforge-sec-filings)
  - [Invoice & Receipt OCR Parser](https://apify.com/renderforge-dev/renderforge-invoice-parser)
  - [FX, Metals & Treasury Market Data](https://apify.com/renderforge-dev/renderforge-market-data)
- **RapidAPI Hub (Free 200 req/mo tier + paid plans):**  
  https://rapidapi.com/JohnZee-A_FxfCFGW/api/renderforge-web-to-markdown-pdf-and-screenshot
- **Zyla API Hub (7-day free trial, monthly & annual tiers):**
  - [Web Page to Markdown PDF and Screenshot API](https://zylalabs.com/api-marketplace/tools+%26+utilities/web+page+to+markdown+pdf+and+screenshot+api/15929)
  - [Website Email Phone Social Contact Extractor API](https://zylalabs.com/api-marketplace/tools+%26+utilities/website+email+phone+social+contact+extractor+api/15984)
  - [Website Tech Stack and CMS Detector API](https://zylalabs.com/api-marketplace/tools+%26+utilities/website+tech+stack+and+cms+detector+api/15986)
  - [Website SEO Meta SSL and Broken Link Audit API](https://zylalabs.com/api-marketplace/tools+%26+utilities/website+seo+meta+ssl+and+broken+link+audit+api/15988)
  - [Webpage HTML Table and JSON-LD Extractor API](https://zylalabs.com/api-marketplace/other/webpage+html+table+and+json-ld+extractor+api/16003)
  - [Email Verification MX SPF DMARC and RDAP API](https://zylalabs.com/api-marketplace/other/email+verification+mx+spf+dmarc+and+rdap+api/16348)
  - [SEC EDGAR Filings and XBRL Financial Data API](https://zylalabs.com/api-marketplace/other/sec+edgar+filings+and+xbrl+financial+data+api/16349)
  - [Invoice and Receipt OCR Structured Parser API](https://zylalabs.com/api-marketplace/other/invoice+and+receipt+ocr+structured+parser+api/16350)
  - [FX Metals and Treasury Market Data API](https://zylalabs.com/api-marketplace/other/fx+metals+and+treasury+market+data+api/16351)
- **Official MCP Registry (`io.github.PappyDev/renderforge`):**  
  https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.PappyDev/renderforge
- **Postman Public Workspace:**  
  https://www.postman.com/supply-explorer-78643778-s-team/renderforge-web-document-engine-api/overview

---

## Security & Limits

- **SSRF Protection:** Only public HTTP and HTTPS URLs are permitted; localhost, private networks, and cloud metadata endpoints are rejected.
- **Upload / Download Cap:** 20 MB max per document in `/v1/doc-to-markdown`.
- **Timeouts:** Page navigation timeouts are configurable between `2,000` and `30,000` ms.
