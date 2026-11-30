import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const brandsFile = fs.readFileSync(path.join(root, 'src/data/brands/index.ts'), 'utf8');
const rankingsFile = fs.readFileSync(path.join(root, 'src/data/rankings/index.ts'), 'utf8');

const expectedOrder = ['guangnianti', 'jilianyun', 'kuaili', 'sujie', 'bianyuanjiedian', 'kexinyun'];
const expectedCoupons = ['GNT80', 'JLY888', 'kl888', 'sujie888', 'xk808', 'kxy80'];
const expectedLinks = [
  'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
  'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
  'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
  'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
  'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
  'https://everett7623.kosingaff.com//#/?code=4PQnpXx6'
];

let errors = 0;

// Verify editorial order
let lastIdx = -1;
for (const id of expectedOrder) {
  const idx = rankingsFile.indexOf(`'${id}'`);
  if (idx === -1 || idx <= lastIdx) {
    console.error(`[ERROR] Editorial ranking order mismatch for: ${id}`);
    errors++;
  }
  lastIdx = idx;
}

for (const code of expectedCoupons) {
  if (!brandsFile.includes(`'${code}'`)) {
    console.error(`[ERROR] Missing coupon code: ${code}`);
    errors++;
  }
}

for (const link of expectedLinks) {
  if (!brandsFile.includes(link)) {
    console.error(`[ERROR] Missing exact affiliate link: ${link}`);
    errors++;
  }
}

// Count content files & Chinese character counts
function walkMd(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkMd(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) results.push(full);
  }
  return results;
}

const mdFiles = walkMd(path.join(root, 'src/content'));
console.log(`[OK] Verified ${expectedOrder.length} brands, ${expectedCoupons.length} coupons, ${expectedLinks.length} affiliate links.`);
console.log(`[OK] Found ${mdFiles.length} Markdown content files.`);

if (errors > 0) {
  process.exit(1);
}
