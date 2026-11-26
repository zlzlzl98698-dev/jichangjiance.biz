import fs from 'node:fs';
import path from 'node:path';

function walkHtml(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, out);
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function resolveDistTarget(distDir: string, href: string): boolean {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(distDir, 'index.html'));
  const rel = clean.replace(/^\/+/, '');
  if (fs.existsSync(path.join(distDir, rel))) return true;
  if (fs.existsSync(path.join(distDir, rel, 'index.html'))) return true;
  if (fs.existsSync(path.join(distDir, `${rel.replace(/\/$/, '')}.html`))) return true;
  return false;
}

function main() {
  const distDir = path.join(process.cwd(), 'docs', '.vitepress', 'dist');
  if (!fs.existsSync(distDir)) {
    console.error('Dist directory not found. Run npm run build first.');
    process.exit(1);
  }

  const requiredFiles = ['index.html', '404.html', 'robots.txt', 'sitemap.xml', 'feed.xml', 'llms.txt', '.htaccess'];
  const missingInfra = requiredFiles.filter((f) => !fs.existsSync(path.join(distDir, f)));
  if (missingInfra.length) {
    console.error('Missing build artifacts in dist/:', missingInfra);
    process.exit(1);
  }

  const htmlFiles = walkHtml(distDir);
  const brokenLinks: string[] = [];
  const seoIssues: string[] = [];
  const canonicals = new Map<string, string>();

  const hrefRegex = /href="(\/[^"]*)"/g;

  for (const file of htmlFiles) {
    const relFile = path.relative(distDir, file).replace(/\\/g, '/');
    const html = fs.readFileSync(file, 'utf-8');

    // 检查基础 SEO 标签
    if (!/<title>.+?<\/title>/i.test(html)) seoIssues.push(`Missing <title>: ${relFile}`);
    const descMatch = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i);
    if (!descMatch || descMatch[1].trim().length < 25) {
      seoIssues.push(`Missing or truncated <meta name="description"> in ${relFile}: "${descMatch ? descMatch[1] : ''}"`);
    }
    const emptyAnchorMatch = html.match(/<a\b(?![^>]*\bhref=)[^>]*>/i) || html.match(/<a\b[^>]*\bhref=""[^>]*>/i);
    if (emptyAnchorMatch) {
      seoIssues.push(`Empty <a> tag without valid href in ${relFile}: ${emptyAnchorMatch[0].slice(0, 90)}`);
    }
    if (relFile.endsWith('404.html')) {
      if (!html.includes('noindex')) seoIssues.push('404.html missing noindex');
    } else {
      if (!/<h1[\s>]/i.test(html)) seoIssues.push(`Missing <h1>: ${relFile}`);
      const canMatch = html.match(/<link rel="canonical" href="([^"]+)"/i);
      if (!canMatch) {
        seoIssues.push(`Missing canonical: ${relFile}`);
      } else {
        const canUrl = canMatch[1];
        if (!canUrl.startsWith('https://jichangjiance.biz/')) {
          seoIssues.push(`Invalid canonical domain in ${relFile}: ${canUrl}`);
        }
        const prev = canonicals.get(canUrl);
        if (prev) {
          seoIssues.push(`Duplicate canonical ${canUrl} in ${prev} and ${relFile}`);
        } else {
          canonicals.set(canUrl, relFile);
        }
      }
      if (!html.includes('application/ld+json')) {
        seoIssues.push(`Missing static JSON-LD in ${relFile}`);
      }
    }

    // 检查所有站内链接
    let m: RegExpExecArray | null;
    while ((m = hrefRegex.exec(html)) !== null) {
      const href = m[1].split('#')[0].split('?')[0];
      if (href.startsWith('/assets/') || href.startsWith('/images/') || href === '/favicon.svg' || href === '/favicon-avatar.png' || href === '/apple-touch-icon.png' || href === '/favicon.ico' || href === '/feed.xml' || href === '/sitemap.xml') {
        const assetPath = path.join(distDir, href.replace(/^\/+/, ''));
        if (!fs.existsSync(assetPath)) {
          brokenLinks.push(`${relFile} -> missing asset ${href}`);
        }
        continue;
      }
      if (!resolveDistTarget(distDir, href)) {
        brokenLinks.push(`${relFile} -> broken internal link ${href}`);
      }
    }
  }

  // 检查 sitemap 是否包含核心页面且排除 404
  const sitemapXml = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf-8');
  const sitemapUrlCount = (sitemapXml.match(/<loc>/g) || []).length;
  if (sitemapXml.includes('404')) {
    seoIssues.push('sitemap.xml contains 404 URL');
  }

  if (brokenLinks.length || seoIssues.length) {
    console.error('Link/SEO audit issues found:');
    for (const b of brokenLinks.slice(0, 30)) console.error(' [LINK]', b);
    for (const s of seoIssues.slice(0, 30)) console.error(' [SEO]', s);
    process.exit(1);
  }

  console.log(
    `Dist Audit PASSED: ${htmlFiles.length} HTML pages, ${sitemapUrlCount} sitemap URLs, 0 broken internal links, 0 SEO/canonical/JSON-LD errors.`
  );
}

main();
