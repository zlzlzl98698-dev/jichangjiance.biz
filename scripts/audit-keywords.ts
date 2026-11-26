import fs from 'node:fs';
import path from 'node:path';
import { KEYWORDS } from '../data/keywords/keywords';
import type { KeywordRecord, SearchIntent } from '../data/types';

/**
 * 归一化关键词，去除多余空白并统一小写用于去重与互抢检查
 */
export function normalizeKeyword(kw: string): string {
  return kw.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * 支持从外部 CSV (GSC/Bing 导出) 导入并去重聚类的工具函数
 */
export function importKeywordsFromCsv(csvPath: string): KeywordRecord[] {
  if (!fs.existsSync(csvPath)) return [];
  const raw = fs.readFileSync(csvPath, 'utf-8').trim();
  const lines = raw.split(/\r?\n/).slice(1);
  const imported: KeywordRecord[] = [];
  for (const line of lines) {
    const cols = line.split(',').map((c) => c.replace(/^"|"$/g, '').trim());
    if (!cols[0]) continue;
    imported.push({
      keyword: cols[0],
      parentKeyword: cols[1] || cols[0],
      topic: cols[2] || '导入扩展词',
      entity: cols[3] || '待分配',
      searchIntent: (cols[4] as SearchIntent) || '技术知识型',
      funnelStage: (cols[5] as 'TOFU' | 'MOFU' | 'BOFU') || 'TOFU',
      source: 'CSV Import',
      searchVolume: cols[6] ? Number(cols[6]) : null,
      impressions: cols[7] ? Number(cols[7]) : null,
      clicks: cols[8] ? Number(cols[8]) : null,
      ctr: cols[9] ? Number(cols[9]) : null,
      position: cols[10] ? Number(cols[10]) : null,
      assignedUrl: cols[11] || '',
      contentStatus: 'queued',
      priority: 'P2',
      lastUpdatedAt: new Date().toISOString().slice(0, 10)
    });
  }
  return imported;
}

function main() {
  const seen = new Map<string, string>();
  const cannibalization: string[] = [];

  for (const row of KEYWORDS) {
    const norm = normalizeKeyword(row.keyword);
    const existingUrl = seen.get(norm);
    if (existingUrl && existingUrl !== row.assignedUrl) {
      cannibalization.push(`Keyword "${row.keyword}" mapped to multiple URLs: ${existingUrl} vs ${row.assignedUrl}`);
    } else {
      seen.set(norm, row.assignedUrl);
    }

    // 检查对应 Markdown 页面是否真实存在
    if (row.assignedUrl) {
      const clean = row.assignedUrl.replace(/^\/+|\/+$/g, '');
      const candidate1 = clean === '' ? path.join(process.cwd(), 'docs', 'index.md') : path.join(process.cwd(), 'docs', `${clean}.md`);
      const candidate2 = clean === '' ? path.join(process.cwd(), 'docs', 'index.md') : path.join(process.cwd(), 'docs', clean, 'index.md');
      if (!fs.existsSync(candidate1) && !fs.existsSync(candidate2)) {
        cannibalization.push(`Assigned URL missing page file for keyword "${row.keyword}": ${row.assignedUrl}`);
      }
    }
  }

  // 输出聚类统计与任务生成摘要
  const topicCounts: Record<string, number> = {};
  for (const row of KEYWORDS) {
    topicCounts[row.topic] = (topicCounts[row.topic] || 0) + 1;
  }

  if (cannibalization.length > 0) {
    console.error('Keyword audit errors:\n' + cannibalization.map((c) => ` - ${c}`).join('\n'));
    process.exit(1);
  }

  console.log(
    `Keyword Audit PASSED: ${KEYWORDS.length} mapped keywords, ${Object.keys(topicCounts).length} topic clusters, 0 cannibalization conflicts, 0 missing assigned URLs.`
  );
}

main();
