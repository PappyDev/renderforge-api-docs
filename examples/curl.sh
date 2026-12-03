#!/usr/bin/env bash
set -euo pipefail

BASE_URL="https://edge.lonestarrust.com"
: "${RENDERFORGE_API_KEY:?Set RENDERFORGE_API_KEY before running}"

echo "=== 1. URL to Markdown (POST) ==="
curl -fsS -X POST "${BASE_URL}/v1/url-to-markdown" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: ${RENDERFORGE_API_KEY}" \
  -d '{"url":"https://example.com","main_content_only":true}'
echo ""

echo "=== 2. Document / PDF to Markdown with OCR (GET) ==="
curl -fsS -H "X-API-Key: ${RENDERFORGE_API_KEY}" \
  "${BASE_URL}/v1/doc-to-markdown?url=https%3A%2F%2Fwww.w3.org%2FWAI%2FER%2Ftests%2Fxhtml%2Ftestfiles%2Fresources%2Fpdf%2Fdummy.pdf"
echo ""

echo "=== 3. HTML to PDF (saves output.pdf) ==="
curl -fsS -X POST "${BASE_URL}/v1/html-to-pdf" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: ${RENDERFORGE_API_KEY}" \
  -d '{"html":"<h1>Invoice #1001</h1><p>Total: $49.00</p>","return_base64":false}' \
  --output output.pdf
echo "Saved output.pdf"

echo "=== 4. Website Screenshot (saves screenshot.png) ==="
curl -fsS -X POST "${BASE_URL}/v1/screenshot" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: ${RENDERFORGE_API_KEY}" \
  -d '{"url":"https://example.com","width":1280,"height":720,"format":"png"}' \
  --output screenshot.png
echo "Saved screenshot.png"

echo "=== 5. Extract Contacts & Social Links ==="
curl -fsS -X POST "${BASE_URL}/v1/extract-contacts" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: ${RENDERFORGE_API_KEY}" \
  -d '{"url":"https://apify.com","crawl_contact_pages":true}'
echo ""

echo "=== 6. Detect Tech Stack ==="
curl -fsS -H "X-API-Key: ${RENDERFORGE_API_KEY}" \
  "${BASE_URL}/v1/tech-stack?url=https%3A%2F%2Fgithub.com"
echo ""

echo "=== 7. Technical SEO & SSL Audit ==="
curl -fsS -H "X-API-Key: ${RENDERFORGE_API_KEY}" \
  "${BASE_URL}/v1/seo-audit?url=https%3A%2F%2Fexample.com"
echo ""

echo "=== 8. Extract HTML Tables & JSON-LD ==="
curl -fsS -H "X-API-Key: ${RENDERFORGE_API_KEY}" \
  "${BASE_URL}/v1/extract-tables?url=https%3A%2F%2Fwww.iana.org%2Fassignments%2Fhttp-status-codes%2Fhttp-status-codes.xhtml"
echo ""

echo "=== 9. MCP tools/list ==="
curl -fsS -X POST "${BASE_URL}/mcp" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: ${RENDERFORGE_API_KEY}" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
echo ""
