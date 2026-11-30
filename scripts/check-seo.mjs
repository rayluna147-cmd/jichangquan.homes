import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');
if (!fs.existsSync(distDir)) {
  console.error('[ERROR] dist/ not found. Run npm run build first.');
  process.exit(1);
}

function walkHtml(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

const htmlFiles = walkHtml(distDir);
const titles = new Map();
let errors = 0;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);

  if (!titleMatch) { console.error(`[SEO ERROR] Missing <title> in ${rel}`); errors++; }
  else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      console.error(`[SEO ERROR] Duplicate <title> "${t}" in ${rel} and ${titles.get(t)}`);
      errors++;
    }
    titles.set(t, rel);
  }

  if (!descMatch) { console.error(`[SEO ERROR] Missing meta description in ${rel}`); errors++; }
  if (!h1Match) { console.error(`[SEO ERROR] Missing <h1> in ${rel}`); errors++; }
  if (!canonicalMatch || !canonicalMatch[1].startsWith('https://jichangquan.homes/')) {
    console.error(`[SEO ERROR] Invalid canonical in ${rel}`);
    errors++;
  }
}

const robotsPath = path.join(distDir, 'robots.txt');
const sitemapIndexPath = path.join(distDir, 'sitemap-index.xml');
const pagefindDir = path.join(distDir, 'pagefind');

if (!fs.existsSync(robotsPath)) { console.error('[SEO ERROR] Missing dist/robots.txt'); errors++; }
if (!fs.existsSync(sitemapIndexPath)) { console.error('[SEO ERROR] Missing dist/sitemap-index.xml'); errors++; }
if (!fs.existsSync(pagefindDir)) { console.error('[SEO ERROR] Missing dist/pagefind index'); errors++; }

console.log(`[SEO] Checked ${htmlFiles.length} HTML pages. Unique titles: ${titles.size}. Errors: ${errors}.`);
if (errors > 0) process.exit(1);
