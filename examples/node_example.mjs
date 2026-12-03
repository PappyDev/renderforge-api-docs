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

const shot = await callRenderForge("/v1/screenshot", {
  url: "https://example.com",
  width: 1280,
  height: 720,
  format: "webp",
  return_base64: true,
});
writeFileSync("screenshot.webp", Buffer.from(shot.base64, "base64"));
console.log(`Saved screenshot.webp (${shot.size_bytes} bytes)`);
