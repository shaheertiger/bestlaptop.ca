#!/usr/bin/env node
// Submit all site URLs to IndexNow (Bing, Yandex, and other participating engines).
//
// Usage:
//   npm run indexnow                      # reads the live sitemap and submits
//   SITEMAP=https://bestlaptop.ca/sitemap.xml npm run indexnow
//   INDEXNOW_KEY=<key> npm run indexnow
//   npm run indexnow -- --urls-file <f>   # submit the paths/URLs listed in f, one per line, instead of the sitemap
//   npm run indexnow -- --dry-run         # list what would be submitted
//
// Dead links (Dec 3, 2026): Bing Webmaster asked to "Notify IndexNow of dead links". Removed URLs (redirect
// sources in next.config.mjs, deleted pages) are never in the sitemap, so submit them with --urls-file after
// removing or redirecting a page (e.g. docs/indexnow-removed-2026-12-03.txt, submitted once on Dec 3, 2026).
//
// The site must be live and serving the key file at
// https://<host>/<key>.txt for IndexNow to verify ownership (otherwise the
// API returns 403 UserForbiddedToAccessSite).

const KEY = process.env.INDEXNOW_KEY || "fca915d5eab5ac83ee4cc982512af747";
const SITEMAP = process.env.SITEMAP || "https://bestlaptop.ca/sitemap.xml";
const ENDPOINT = process.env.INDEXNOW_ENDPOINT || "https://api.indexnow.org/indexnow";

async function main() {
  // /sitemap.xml is a sitemap index (one sitemap per page family): follow it.
  const locs = async (url) => {
    console.log(`Fetching sitemap: ${url}`);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Sitemap fetch failed: HTTP ${res.status} (${url})`);
    const xml = await res.text();
    const found = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter(Boolean);
    if (!xml.includes("<sitemapindex")) return found;
    const nested = await Promise.all(found.map(locs));
    return nested.flat();
  };
  const fileIdx = process.argv.indexOf("--urls-file");
  let urlList;
  if (fileIdx > -1) {
    const { readFileSync } = await import("node:fs");
    const origin = new URL(SITEMAP).origin;
    urlList = [...new Set(readFileSync(process.argv[fileIdx + 1], "utf8").split("\n").map((l) => l.trim().replace(origin, "")).filter((p) => p.startsWith("/")).map((p) => origin + p))].slice(0, 10000);
    console.log(`${urlList.length} URLs from ${process.argv[fileIdx + 1]}`);
  } else {
    urlList = [...new Set(await locs(SITEMAP))];
  }
  if (urlList.length === 0) throw new Error("No URLs to submit.");
  if (process.argv.includes("--dry-run")) {
    urlList.forEach((u) => console.log(`  ${u}`));
    return;
  }

  const host = new URL(urlList[0]).host;
  const keyLocation = `https://${host}/${KEY}.txt`;

  console.log(`Host: ${host}`);
  console.log(`Key location: ${keyLocation}`);
  console.log(`Submitting ${urlList.length} URLs to ${ENDPOINT} ...`);

  const submit = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: KEY, keyLocation, urlList }),
  });

  const body = await submit.text();
  console.log(`IndexNow response: HTTP ${submit.status}`);
  if (body) console.log(body);

  if (submit.status === 200 || submit.status === 202) {
    console.log("✓ Submission accepted.");
  } else if (submit.status === 403) {
    console.error("✗ 403: the domain could not be verified. Make sure the site is live and the key file loads at the key location above, then retry.");
    process.exit(1);
  } else {
    console.error("✗ Unexpected response. See body above.");
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
