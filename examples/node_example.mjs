// Zero-dependency Node.js 18+ example for the RenderForge API
// Run: RENDERFORGE_API_KEY=your_key node examples/node_example.mjs

import { writeFileSync } from "node:fs";

const API_KEY = process.env.RENDERFORGE_API_KEY;
if (!API_KEY) {
  throw new Error("Set RENDERFORGE_API_KEY environment variable first.");
}

const BASE_URL = "https://edge.lonestarrust.com";

async function callRenderForge(path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-Key": API_KEY,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  }
  return res.json();
}

const md = await callRenderForge("/v1/url-to-markdown", {
  url: "https://example.com",
  main_content_only: true,
});
console.log("Title:", md.title, "| Words:", md.word_count, "| Tokens:", md.estimated_tokens);

const doc = await callRenderForge("/v1/doc-to-markdown", {
  url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
});
console.log(`Doc -> Markdown: ${doc.format} | Pages: ${doc.pages} | OCR: ${doc.ocr_used}`);

const pdf = await callRenderForge("/v1/html-to-pdf", {
  html: "<h1>Invoice #1001</h1><p>Total: $49.00</p>",
  return_base64: true,
});
writeFileSync("invoice.pdf", Buffer.from(pdf.base64, "base64"));
console.log(`Saved invoice.pdf (${pdf.size_bytes} bytes)`);

const shot = await callRenderForge("/v1/screenshot", {
  url: "https://example.com",
  width: 1280,
  height: 720,
  format: "webp",
  return_base64: true,
});
writeFileSync("screenshot.webp", Buffer.from(shot.base64, "base64"));
console.log(`Saved screenshot.webp (${shot.size_bytes} bytes)`);

const contacts = await callRenderForge("/v1/extract-contacts", {
  url: "https://apify.com",
  crawl_contact_pages: true,
});
console.log(`Contacts: ${contacts.email_count} emails | ${Object.keys(contacts.social_links || {}).length} social platforms`);

const tech = await callRenderForge("/v1/tech-stack", {
  url: "https://github.com",
});
console.log("Tech Stack:", (tech.technologies || []).map((t) => t.name));

const seo = await callRenderForge("/v1/seo-audit", {
  url: "https://example.com",
});
console.log(`SEO Score: ${seo.score} / 100`);

const tables = await callRenderForge("/v1/extract-tables", {
  url: "https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml",
});
console.log(`Tables extracted: ${tables.table_count} | Links: ${tables.link_count}`);
