import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');

function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function csvEsc(val) {
  const str = String(val ?? '').replace(/\s+/g, ' ').trim();
  return `"${str.replace(/"/g, '""')}"`;
}

const kwMap = {
  '/': '机场推荐',
  '/rankings/': '机场排行榜',
  '/ladder/': '梯子推荐',
  '/recommend/value/': '性价比机场',
  '/recommend/budget/': '便宜机场',
  '/recommend/stable/': '稳定机场',
  '/recommend/monthly/': '月付机场',
  '/recommend/annual/': '年付机场',
  '/recommend/beginner/': '新手机场推荐',
  '/pricing/': '机场价格',
  '/coupons/': '机场优惠码',
  '/clients/clash/': 'Clash机场',
  '/clients/clash-verge-rev/': 'Clash Verge Rev',
  '/clients/shadowrocket/': '小火箭机场',
  '/platforms/windows/': 'Windows机场客户端',
  '/platforms/macos/': 'Mac机场客户端',
  '/platforms/linux/': 'Linux机场客户端',
  '/platforms/android/': 'Android机场客户端',
  '/platforms/ios/': 'iOS机场客户端'
};

const rows = ['URL,HTML Title,H1,Meta Description,Canonical,Primary Keyword,Status'];
const files = walk(distDir).sort();
let homeInfo = null;
let nonPass = 0;

for (const file of files) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  const html = fs.readFileSync(file, 'utf8');
  const urlPath = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
  const title = (html.match(/<title>([^<]+)<\/title>/i) || [])[1] || '';
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  const h1 = h1Matches[0] ? h1Matches[0][1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]+)"/i) || [])[1] || '';
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i) || [])[1] || '';
  const ogTitle = (html.match(/<meta\s+property="og:title"\s+content="([^"]+)"/i) || [])[1] || '';
  const favicon = (html.match(/<link\s+rel="icon"[^>]+href="([^"]+)"/i) || [])[1] || '';
  const kw = kwMap[urlPath] || h1.slice(0, 18);
  const status = title && h1 && h1Matches.length === 1 && desc && canonical.startsWith('https://jichangquan.homes/') ? 'PASS' : 'CHECK';
  if (status !== 'PASS') nonPass++;
  rows.push([urlPath, title, h1, desc, canonical, kw, status].map(csvEsc).join(','));
  if (urlPath === '/') {
    homeInfo = { title, h1, h1Count: h1Matches.length, desc, canonical, ogTitle, favicon, status };
  }
}

const outDir = path.join(process.cwd(), 'docs', 'seo');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'title-audit.csv'), rows.join('\n') + '\n', 'utf8');
console.log(`Generated docs/seo/title-audit.csv (${rows.length - 1} pages, nonPass=${nonPass})`);
console.log('HOMEPAGE VERIFY:', JSON.stringify(homeInfo, null, 2));
