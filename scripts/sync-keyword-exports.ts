import fs from 'node:fs';
import path from 'node:path';
import { TERTIARY_ARTICLES, BRAND_COMPARISONS } from '../data/articles/catalog';
import { BRANDS } from '../data/brands';
import { KEYWORDS } from '../data/keywords/keywords';

function out(rel: string, content: string) {
  const full = path.join(process.cwd(), rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf-8');
}

function csvEscape(v: unknown): string {
  const s = v === null || v === undefined ? '' : String(v);
  return `"${s.replace(/"/g, '""')}"`;
}

function main() {
  // 1. data/keywords/longtail-master.csv
  const masterHeader =
    'keyword,primaryKeyword,secondaryKeywords,longTailQuestions,searchIntent,audience,contentType,parentPillar,parentTopic,parentCluster,targetUrl,articleTitle,contentPriority,contentStatus,searchVolumeStatus,sourceRequirements,lastReviewedAt\n';

  const articleRows = TERTIARY_ARTICLES.map((a) =>
    [
      a.keyword,
      a.primaryKeyword,
      a.secondaryKeywords.join(' | '),
      a.longTailQuestions.join(' | '),
      a.searchIntent,
      a.audience,
      a.contentType,
      a.parentPillar,
      a.parentTopic,
      a.parentCluster,
      a.targetUrl,
      a.articleTitle,
      a.contentPriority,
      a.contentStatus,
      'unverified-no-search-volume',
      a.sourceRequirements,
      a.lastReviewedAt
    ]
      .map(csvEscape)
      .join(',')
  );

  const compareRows = BRAND_COMPARISONS.map((c) =>
    [
      c.primaryKeyword,
      c.primaryKeyword,
      c.secondaryKeywords.join(' | '),
      `${c.brandA} 与 ${c.brandB} 哪个更适合我？`,
      'Comparison',
      '在两家具体机场间做最终对比的买家',
      '品牌对比',
      '/brands/',
      '/lab/reports/',
      '品牌横向比较',
      c.url,
      c.title,
      c.contentPriority,
      c.contentStatus,
      'unverified-no-search-volume',
      c.comparisonAngle,
      c.lastReviewedAt
    ]
      .map(csvEscape)
      .join(',')
  );

  const reviewRows = BRANDS.map((b) =>
    [
      `${b.name} 评测`,
      `${b.name} 评测`,
      `${b.name} 怎么样 | ${b.name} 靠谱吗 | ${b.name} 测速`,
      `${b.name} 稳定吗？适合什么场景？`,
      'Commercial Investigation',
      '检索特定品牌口碑与实测结果的决策用户',
      '品牌深度评测',
      '/brands/',
      '/brands/',
      '独立品牌评测矩阵',
      `/reviews/${b.slug}/`,
      `${b.name} 深度评测 (2026)`,
      b.isPrimaryPromotion ? 'P0' : b.promotionPriority <= 11 ? 'P1' : 'P2',
      'published',
      'discovered-from-brand-entity',
      `${b.dataStatus} · plans=${b.plans.length} · tests=${b.speedTests.length}`,
      b.updatedAt
    ]
      .map(csvEscape)
      .join(',')
  );

  const brandCommercialRows = BRANDS.map((b) =>
    [
      `${b.name} 套餐与优惠码`,
      `${b.name} 套餐价格`,
      `${b.name} 官网 | ${b.name} 优惠码 | ${b.name} 注册入口`,
      `${b.name} 怎么购买？最新优惠码条件是什么？`,
      'Transactional',
      '已了解品牌并核对套餐价位与官网入口的买家',
      '商业详情页',
      '/brands/',
      '/brands/',
      '品牌商业转化与套餐详情',
      `/brands/${b.slug}/`,
      `${b.name} 套餐价格、优惠码与官方入口 (2026)`,
      b.isPrimaryPromotion ? 'P0' : b.promotionPriority <= 11 ? 'P1' : 'P2',
      'published',
      'discovered-from-brand-entity',
      `plans=${b.plans.length} · coupon=${b.couponCode || 'none'}`,
      b.updatedAt
    ]
      .map(csvEscape)
      .join(',')
  );

  out(
    'data/keywords/longtail-master.csv',
    '\uFEFF' + masterHeader + [...articleRows, ...compareRows, ...reviewRows, ...brandCommercialRows].join('\n') + '\n'
  );

  // 2. data/keywords/article-keyword-map.json
  out(
    'data/keywords/article-keyword-map.json',
    JSON.stringify(
      {
        generatedAt: new Date().toISOString().slice(0, 10),
        volumeNote: '本站无第三方商业关键词搜索量接口授权，全部 searchVolume/difficulty 均严守规则保持未编造标注',
        counts: {
          coreMappedKeywords: KEYWORDS.length,
          publishedTertiaryArticles: TERTIARY_ARTICLES.filter((a) => a.contentStatus === 'published').length,
          plannedTertiaryArticles: TERTIARY_ARTICLES.filter((a) => a.contentStatus !== 'published').length,
          publishedComparisons: BRAND_COMPARISONS.length,
          brandReviews: BRANDS.length,
          brandCommercialPages: BRANDS.length
        },
        tertiaryArticles: TERTIARY_ARTICLES,
        brandComparisons: BRAND_COMPARISONS
      },
      null,
      2
    )
  );

  // 3. data/keywords/cluster-map.json
  const clusters: Record<string, { pillar: string; parentTopic: string; articles: string[]; brands: string[] }> = {};
  for (const a of TERTIARY_ARTICLES) {
    if (!clusters[a.parentCluster]) {
      clusters[a.parentCluster] = {
        pillar: a.parentPillar,
        parentTopic: a.parentTopic,
        articles: [],
        brands: []
      };
    }
    clusters[a.parentCluster].articles.push(`${a.articleTitle} (${a.targetUrl}) [${a.contentStatus}]`);
    for (const br of a.relatedBrands) {
      if (!clusters[a.parentCluster].brands.includes(br)) {
        clusters[a.parentCluster].brands.push(br);
      }
    }
  }
  out('data/keywords/cluster-map.json', JSON.stringify(clusters, null, 2));

  // 4. data/keywords/content-priority.csv
  const prioHeader = 'priority,contentStatus,type,targetUrl,primaryKeyword,title,sourceRequirements\n';
  const prioRows = [
    ...TERTIARY_ARTICLES.map((a) => [a.contentPriority, a.contentStatus, 'tertiary-article', a.targetUrl, a.primaryKeyword, a.articleTitle, a.sourceRequirements]),
    ...BRAND_COMPARISONS.map((c) => [c.contentPriority, c.contentStatus, 'brand-comparison', c.url, c.primaryKeyword, c.title, c.comparisonAngle])
  ]
    .sort((x, y) => String(x[0]).localeCompare(String(y[0])))
    .map((r) => r.map(csvEscape).join(','));

  out('data/keywords/content-priority.csv', '\uFEFF' + prioHeader + prioRows.join('\n') + '\n');
  console.log('Exported data/keywords/longtail-master.csv, article-keyword-map.json, cluster-map.json, content-priority.csv.');
}

main();
