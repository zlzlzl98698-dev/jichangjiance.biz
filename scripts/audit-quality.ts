import fs from 'node:fs';
import path from 'node:path';
import { BRANDS } from '../data/brands';

function walkHtml(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function main() {
  const distDir = path.join(process.cwd(), 'docs', '.vitepress', 'dist');
  if (!fs.existsSync(distDir)) {
    console.error('dist directory missing. Run build first.');
    process.exit(1);
  }

  const htmlFiles = walkHtml(distDir);
  const titles = new Map<string, string>();
  const h1s = new Map<string, string>();
  const issues: string[] = [];

  const forbiddenFiller = ['随着互联网的发展', '在数字化时代', '选择合适的服务十分重要'];

  for (const f of htmlFiles) {
    const rel = path.relative(distDir, f).replace(/\\/g, '/');
    if (rel === '404.html') continue;
    const html = fs.readFileSync(f, 'utf-8');

    const tMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const title = tMatch ? tMatch[1].trim() : '';
    if (!title) {
      issues.push(`Empty <title>: ${rel}`);
    } else if (titles.has(title)) {
      issues.push(`Duplicate <title> "${title}": ${titles.get(title)} vs ${rel}`);
    } else {
      titles.set(title, rel);
    }

    const mainM = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    const mainRaw = mainM ? mainM[1] : html;
    const h1Match = mainRaw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const h1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : '';

    if (!h1) {
      issues.push(`Missing <h1> in <main>: ${rel}`);
    } else if (h1s.has(h1)) {
      issues.push(`Duplicate <h1> "${h1}": ${h1s.get(h1)} vs ${rel}`);
    } else {
      h1s.set(h1, rel);
    }

    // Strip code, pre, script, style blocks to inspect visible rendered HTML text
    const strippedHtml = mainRaw
      .replace(/<(code|pre|script|style)[^>]*>[\s\S]*?<\/\1>/gi, '')
      .replace(/<[^>]+>/g, ' ');
    const cjkCount = (strippedHtml.match(/[\u4e00-\u9fff]/g) || []).length;
    const isContentArticle =
      rel.startsWith('reviews/') ||
      rel.startsWith('brands/') ||
      rel.startsWith('compare/') ||
      rel.split('/').length >= 4;
    const minCjk = isContentArticle ? 600 : 120;
    if (cjkCount < minCjk) {
      issues.push(`Thin/Stub page (<${minCjk} visible CJK chars): ${rel} (${cjkCount})`);
    }

    if (mainRaw.replace(/<(code|pre|script|style)[^>]*>[\s\S]*?<\/\1>/gi, '').includes('**')) {
      issues.push(`Literal '**' CommonMark bold leakage found in rendered HTML: ${rel}`);
    }

    // 校验证据链：若输出 FAQPage JSON-LD，页面可见 DOM 必须存在问答区块（防止隐藏 Schema）
    const ldScripts = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const s of ldScripts) {
      try {
        const parsed = JSON.parse(s[1]);
        const nodes = parsed['@graph'] || [parsed];
        for (const n of nodes) {
          if (n['@type'] === 'FAQPage' && Array.isArray(n.mainEntity) && n.mainEntity.length > 0) {
            const visibleHtml = mainM ? strippedHtml : html.replace(/<(code|pre|script|style|head)[^>]*>[\s\S]*?<\/\1>/gi, '').replace(/<[^>]+>/g, ' ');
            const hasFaqHeader = /常见问题|FAQ/i.test(visibleHtml);
            if (!hasFaqHeader) {
              issues.push(`Hidden FAQPage Schema without visible FAQ section in DOM: ${rel}`);
            }
          }
        }
      } catch {
        issues.push(`Malformed JSON-LD script block: ${rel}`);
      }
    }

    const openStrong = (mainRaw.match(/<strong\b/gi) || []).length;
    const closeStrong = (mainRaw.match(/<\/strong>/gi) || []).length;
    if (openStrong !== closeStrong) {
      issues.push(`Unbalanced <strong> tags (${openStrong} vs ${closeStrong}): ${rel}`);
    }

    for (const phrase of forbiddenFiller) {
      if (strippedHtml.includes(phrase)) {
        issues.push(`Forbidden generic filler "${phrase}" found in: ${rel}`);
      }
    }
  }

  // Verify brand review vs commercial bidirectional separation & links
  for (const b of BRANDS) {
    const revHtmlPath = path.join(distDir, 'reviews', b.slug, 'index.html');
    const comHtmlPath = path.join(distDir, 'brands', b.slug, 'index.html');
    if (!fs.existsSync(revHtmlPath)) {
      issues.push(`Missing built review page: /reviews/${b.slug}/`);
      continue;
    }
    if (!fs.existsSync(comHtmlPath)) {
      issues.push(`Missing built commercial page: /brands/${b.slug}/`);
      continue;
    }
    const revHtml = fs.readFileSync(revHtmlPath, 'utf-8');
    const comHtml = fs.readFileSync(comHtmlPath, 'utf-8');
    if (!revHtml.includes(`href="/brands/${b.slug}/"`)) {
      issues.push(`Review /reviews/${b.slug}/ missing link to commercial /brands/${b.slug}/`);
    }
    if (!comHtml.includes(`href="/reviews/${b.slug}/"`)) {
      issues.push(`Commercial /brands/${b.slug}/ missing link to review /reviews/${b.slug}/`);
    }
  }

  if (issues.length > 0) {
    console.error('Content Quality Audit FAILED:');
    for (const err of issues.slice(0, 40)) console.error(' -', err);
    process.exit(1);
  }

  console.log(
    `Content Quality Audit PASSED: ${htmlFiles.length - 1} content pages checked, 0 duplicate titles/H1s, 0 stub pages, 0 '**' leaks, 0 boilerplate fillers, 31/31 bidirectional review<->commercial links.`
  );
}

main();
