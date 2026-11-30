/**
 * IndexNow Submission Utility for jichangquan.homes
 * Usage:
 *   npm run indexnow -- https://jichangquan.homes/guides/new-post/
 *   npm run indexnow   (submits core & latest URLs from dist/sitemap-0.xml)
 *
 * Note:
 * - IndexNow key is a public domain-ownership verification token hosted at https://jichangquan.homes/<key>.txt.
 * - HTTP 200/202 means Bing/IndexNow accepted the crawl notification (does not guarantee instant ranking).
 */

import fs from 'node:fs';
import path from 'node:path';

const HOST = 'jichangquan.homes';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const DEFAULT_KEY = 'f4a9c2e871b34d069e5f1a8c2d7b4e90';

const key = (process.env.INDEXNOW_KEY || DEFAULT_KEY).trim();
let urls = process.argv.slice(2).filter((arg) => arg.startsWith('https://'));

if (!urls.length) {
  const sitemapPath = path.join(process.cwd(), 'dist', 'sitemap-0.xml');
  if (fs.existsSync(sitemapPath)) {
    const xml = fs.readFileSync(sitemapPath, 'utf8');
    const matches = [...xml.matchAll(/<loc>(https:\/\/jichangquan\.homes\/[^<]*)<\/loc>/g)].map((m) => m[1]);
    urls = matches.slice(0, 100);
  } else {
    urls = [
      `https://${HOST}/`,
      `https://${HOST}/rankings/`,
      `https://${HOST}/pricing/`,
      `https://${HOST}/guides/`
    ];
  }
}

const validUrls = urls.filter((u) => {
  try {
    const parsed = new URL(u);
    return parsed.hostname === HOST && parsed.protocol === 'https:';
  } catch {
    return false;
  }
});

if (!validUrls.length) {
  console.error('[IndexNow] No valid https://jichangquan.homes/ URLs provided.');
  process.exit(1);
}

const payload = {
  host: HOST,
  key,
  keyLocation: `https://${HOST}/${key}.txt`,
  urlList: validUrls.slice(0, 100)
};

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
});

const logEntry = `${new Date().toISOString()} | HTTP ${res.status} | ${validUrls.length} URLs | first=${validUrls[0]}\n`;
fs.appendFileSync(path.join(process.cwd(), 'scripts', 'indexnow', 'submit.log'), logEntry, 'utf8');

console.log(`[IndexNow] HTTP ${res.status} (${validUrls.length} URLs submitted).`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
