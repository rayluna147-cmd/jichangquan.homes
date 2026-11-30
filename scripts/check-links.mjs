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
let broken = 0;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const hrefRegex = /href="(\/[^"#?]*)"/g;
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    const target = match[1];
    if (target.includes('${') || target.startsWith('/_astro/') || target.startsWith('/images/') || target === '/favicon.svg' || target === '/rss.xml') {
      continue;
    }
    const clean = target.replace(/^\/+|\/+$/g, '');
    const candidateFile = clean ? path.join(distDir, clean, 'index.html') : path.join(distDir, 'index.html');
    const directFile = path.join(distDir, clean);
    if (!fs.existsSync(candidateFile) && !fs.existsSync(directFile)) {
      console.error(`[BROKEN LINK] ${rel} -> ${target}`);
      broken++;
    }
  }
}

console.log(`[LINKS] Checked ${htmlFiles.length} HTML files. Broken internal links: ${broken}.`);
if (broken > 0) process.exit(1);
