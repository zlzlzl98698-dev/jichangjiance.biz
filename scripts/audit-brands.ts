import fs from 'node:fs';
import path from 'node:path';
import { BRANDS } from '../data/brands';
import { AFFILIATE_LINKS } from '../data/links';

function walkMarkdown(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '.vitepress' || entry.name === 'public') continue;
      walkMarkdown(full, out);
    } else if (entry.name.endsWith('.md')) {
      out.push(full);
    }
  }
  return out;
}

function main() {
  const ids = new Set<string>();
  const slugs = new Set<string>();
  const errors: string[] = [];

  for (const b of BRANDS) {
    if (ids.has(b.brandId)) errors.push(`Duplicate brandId: ${b.brandId}`);
    if (slugs.has(b.slug)) errors.push(`Duplicate slug: ${b.slug}`);
    ids.add(b.brandId);
    slugs.add(b.slug);

    if (!AFFILIATE_LINKS[b.slug]) {
      errors.push(`Missing affiliate entry in data/links.ts for slug: ${b.slug}`);
    } else if (AFFILIATE_LINKS[b.slug].affiliateUrl !== b.affiliateUrl) {
      errors.push(`Affiliate URL mismatch for ${b.slug}`);
    }

    const logoPath = path.join(process.cwd(), 'docs', 'public', b.logo.replace(/^\/+/, ''));
    if (!fs.existsSync(logoPath)) {
      errors.push(`Missing brand logo file: ${logoPath}`);
    }

    const mdPath = path.join(process.cwd(), 'docs', 'brands', b.slug, 'index.md');
    if (!fs.existsSync(mdPath)) {
      errors.push(`Missing brand markdown page: ${mdPath}`);
    }
  }

  // 扫描 Markdown 正文是否硬编码推广联盟域名
  const mdFiles = walkMarkdown(path.join(process.cwd(), 'docs'));
  const affDomains = Object.values(AFFILIATE_LINKS).map((a) => new URL(a.affiliateUrl).hostname);
  for (const file of mdFiles) {
    const text = fs.readFileSync(file, 'utf-8');
    for (const host of affDomains) {
      if (text.includes(`https://${host}`) || text.includes(`http://${host}`)) {
        errors.push(`Hardcoded affiliate URL (${host}) found in Markdown: ${file}`);
      }
    }
  }

  if (errors.length > 0) {
    console.error('Brand audit failed:\n' + errors.map((e) => ` - ${e}`).join('\n'));
    process.exit(1);
  }

  console.log(
    `Brand Audit PASSED: ${BRANDS.length} unique brands, 0 duplicate slugs/IDs, 0 missing logos/pages, 0 hardcoded affiliate URLs in Markdown.`
  );
}

main();
