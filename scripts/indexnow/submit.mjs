/**
 * IndexNow Submission Utility for jichangquan.homes
 * Usage:
 *   INDEXNOW_KEY=<your-public-key> node scripts/indexnow/submit.mjs https://jichangquan.homes/ https://jichangquan.homes/rankings/
 *
 * Note:
 * - Only run AFTER deploying to Cloudflare Pages and verifying https://jichangquan.homes/<key>.txt is reachable.
 * - API acceptance (HTTP 200/202) only means Bing received the notification; it does not guarantee immediate indexing or ranking.
 */

const HOST = 'jichangquan.homes';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const key = process.env.INDEXNOW_KEY;
const urls = process.argv.slice(2);

if (!key) {
  console.error('[IndexNow] Missing INDEXNOW_KEY environment variable.');
  process.exit(1);
}

if (!urls.length) {
  console.error('[IndexNow] Provide at least one URL under https://jichangquan.homes/.');
  process.exit(1);
}

const validUrls = urls.filter((u) => {
  try {
    const parsed = new URL(u);
    return parsed.hostname === HOST && parsed.protocol === 'https:';
  } catch {
    return false;
  }
});

if (validUrls.length !== urls.length) {
  console.error('[IndexNow] One or more URLs failed host/protocol validation.');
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

console.log(`[IndexNow] HTTP ${res.status} (${validUrls.length} URLs submitted).`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
