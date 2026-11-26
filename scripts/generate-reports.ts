import fs from 'node:fs';
import path from 'node:path';
import { BRANDS, getBrandStats } from '../data/brands';
import { TEST_RECORDS, BATCH_2026_08_11_META, EXTERNAL_SPEEDTEST_ASSET_NOTE } from '../data/tests/tests';
import { CLIENTS } from '../data/clients/clients';
import { KEYWORDS } from '../data/keywords/keywords';
import { buildEntityKnowledgeGraph } from '../data/entities/entities';

function writeReport(relPath: string, content: string) {
  const full = path.join(process.cwd(), relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf-8');
}

function main() {
  const stats = getBrandStats();
  const entityGraph = buildEntityKnowledgeGraph();

  // 1. ENTITY-MAP.json
  writeReport('reports/ENTITY-MAP.json', JSON.stringify(entityGraph, null, 2));

  // 2. KEYWORD-MAP.csv
  const csvHeader = 'keyword,parentKeyword,topic,entity,searchIntent,funnelStage,source,assignedUrl,contentStatus,priority,lastUpdatedAt\n';
  const csvRows = KEYWORDS.map((k) =>
    [
      k.keyword,
      k.parentKeyword,
      k.topic,
      k.entity,
      k.searchIntent,
      k.funnelStage,
      k.source,
      k.assignedUrl,
      k.contentStatus,
      k.priority,
      k.lastUpdatedAt
    ]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(',')
  ).join('\n');
  writeReport('reports/KEYWORD-MAP.csv', '\uFEFF' + csvHeader + csvRows + '\n');

  // 3. BRAND-DATA-AUDIT.md
  const conflictRows = BRANDS.filter((b) => b.conflicts.length > 0)
    .map((b) =>
      b.conflicts
        .map(
          (c) =>
            `| ${b.name} (${b.slug}) | ${c.field} | ${c.values.map((v) => `\`${v.value}\` (${v.source})`).join(' vs ')} | ${c.resolutionNote} |`
        )
        .join('\n')
    )
    .join('\n');

  const brandStatusRows = BRANDS.map(
    (b) =>
      `| ${b.promotionPriority} | ${b.name} | \`${b.slug}\` | ${b.foundedYear ?? '待核实'} | ${b.plans.length} | ${b.dataStatus} | ${b.missingFields.length ? b.missingFields.join('；') : '基础字段齐全'} |`
  ).join('\n');

  writeReport(
    'reports/BRAND-DATA-AUDIT.md',
    `# 品牌数据审计报告 (BRAND-DATA-AUDIT)

生成时间：2026-11-25  
去重后唯一品牌实体数：**${stats.totalBrands}** 家（原始清单文件名虽为《32家机场品牌清单》，经去重审计实际为 31 家独立品牌，其中 \`Firefly\` 与尾部 \`Firefly 萤火虫\` 已合并为 \`firefly\`，绝不虚构第 32 家）。

## 一、全库审计概览

- 唯一品牌数：${stats.totalBrands}
- 含原始实测截图品牌：${stats.measuredCount}
- 仅历史数据品牌：${stats.historicalOnlyCount}
- 未测试 / 部分缺失品牌：${stats.notTestedCount}
- 完整解析套餐数：${stats.totalPlans} 档
- 保留字段冲突记录的品牌：${stats.withConflictsCount} 家

## 二、原始资料冲突保留清单（未静默覆盖）

| 品牌 | 冲突字段 | 原始值与来源对照 | 审计处理方案 |
|---|---|---|---|
${conflictRows}

## 三、全 31 品牌实体完整度审计表

| 推广序 | 品牌 | Slug | 年份 | 套餐档数 | 数据状态 | 当前待补齐字段 |
|---:|---|---|---:|---:|---|---|
${brandStatusRows}
`
  );

  // 4. TEST-DATA-AUDIT.md
  const testRows = TEST_RECORDS.map(
    (t) =>
      `| \`${t.testId}\` | ${t.brandName} | ${t.testDate} ${t.testTime} | ${t.connectionType} | ${t.clientName} | ${t.dataStatus} / ${t.reviewStatus} | ${t.evidenceImage || '纯文本摘要'} |`
  ).join('\n');

  writeReport(
    'reports/TEST-DATA-AUDIT.md',
    `# 测试数据与证据截图审计报告 (TEST-DATA-AUDIT)

生成时间：2026-11-25  
核心批次：\`${BATCH_2026_08_11_META.batchId}\`（SHA-256: \`${BATCH_2026_08_11_META.sourceArchiveSha256}\`）

## 一、原始测试资料分布

- 入库测试记录总数：**${TEST_RECORDS.length}** 条
- 2026-08-11 测速资料包：原始 PNG ${BATCH_2026_08_11_META.imageCount} 张（1122×1402 px，保持只读原图，不修改数值与时间戳）
- 2026-07-18 无忧链接晚高峰 MiaoKo 双图（速度 + 御三家流媒体）
- 光速云目录留存 5 张 MiaoKo 图（电信/移动/联通三网对照 + 70 节点 VLESS/AnyTLS 解锁与单线程测速，头部域名掩码归档）
- 2026-07-20/21 灵动云 60 测速 / 60 解锁文字摘要
- 2026-10-19 15 品牌非晚高峰五地区历史汇总表

## 二、特殊审计发现（异常与索引差异）

1. **外部未入列品牌图片**：${EXTERNAL_SPEEDTEST_ASSET_NOTE.brand} — \`${EXTERNAL_SPEEDTEST_ASSET_NOTE.file}\`（${EXTERNAL_SPEEDTEST_ASSET_NOTE.testedAt}）。保留于 \`/lab/reports/\` 审计归档，不虚构套餐页。
2. **微风图片索引差异**：压缩包内存在 \`微风-节点测速实测.png\`，但 \`speedtest-manifest.json\` 的 16 条目索引列出了快狸而未单独列出微风，已手工核实建档。
3. **可信云日期置信度**：\`可信云-节点测速实测.png\` 底部完整年份日期未清晰显示，按批次暂记 2026-08-11，保持 \`review-required\`。
4. **原始异常值保留**：光速云 \`HK|香港|02 0B\`、无忧链接 \`新加坡SIN-02 17.59KB/s\` 与 \`HKG-01 YT送中\`、灵动云 \`美国01整节点失败\` 等均完整保留。

## 三、测试记录清单

| Test ID | 品牌 | 时间 (CST) | 协议 | 工具 | 状态 | 证据文件 |
|---|---|---|---|---|---|---|
${testRows}
`
  );

  // 5. TEST-METHODOLOGY.md
  writeReport(
    'reports/TEST-METHODOLOGY.md',
    `# 测试方法与指标标准报告 (TEST-METHODOLOGY)

对应线上文档：\`https://jichangjiance.biz/lab/methodology/\`

1. **单位区分**：\`Mbps\` 与 \`MB/s\`（$1\\ \\text{MB/s} = 8\\ \\text{Mbps}$）严格分开标注，不擅自对未标明进制的旧图做模糊换算。
2. **延迟分级**：ICMP Ping、TCP RTT、TLS RTT 与 HTTPS Ping 不可混淆；浏览器静态采样仅测量包含握手与服务端处理的 HTTP 耗时，绝不伪称为原生 ICMP Ping。
3. **跨条件禁排红线**：不同后端带宽（5Gbps vs 9Gbps）、不同并发线程（1 vs 6 vs 32）、不同时段（00:21 凌晨 vs 21:40 晚高峰）、不同协议（SS vs VLESS）不可强行生成全网单一分数排行榜。
4. **缺失处理**：缺实测品牌严格展示 \`Not Tested\`（未测试），不用 0 分或最低值替代。
`
  );

  // 6. CONTENT-ROADMAP.md
  const missingList = BRANDS.filter((b) => b.missingFields.length > 0)
    .map((b) => `- **${b.name}**（\`/brands/${b.slug}/\` · 状态 \`${b.dataStatus}\`）：待补充 ${b.missingFields.join('、')}`)
    .join('\n');

  writeReport(
    'reports/CONTENT-ROADMAP.md',
    `# 内容建设路线图与待补充队列 (CONTENT-ROADMAP)

## 一、已交付内容体系状态
- 十大一级专题首页与 60+ 二/三级文档：已全部落地。
- 检测中心 (/lab/) 11 个专题页面：已全部落地。
- 31 家品牌独立深度评测页：已全部落地（光速云万字级专题 + 30 家差异化结构评测）。
- 6 大平台 + 15 款独立客户端/内核文档：已全部落地。

## 二、后续周期性数据补齐队列（禁止空编凑字，按真实采样逐项推进）

${missingList}
`
  );

  // 7. INTERNAL-LINK-AUDIT.md
  writeReport(
    'reports/INTERNAL-LINK-AUDIT.md',
    `# 内部链接矩阵审计报告 (INTERNAL-LINK-AUDIT)

1. **三层深度可达性**：首页 → 十大一级导航（1 跳）→ 二级专题与 31 品牌库（2 跳）→ 单品牌评测/客户端详情/故障手册（3 跳以内直达）。
2. **上下文关联闭环**：
   - 首页集成十大专题卡片、品牌库快捷查询、最新报告入口与光速云专题 CTA。
   - 品牌页通过 \`<RelatedDocuments />\` 关联同类品牌、测试方法、客户端文档与品牌库索引。
   - 故障文档与教程文档底部互相链接对应检测实验室工具（\`/lab/latency/\`、\`/lab/dns/\` 等）。
3. **自动断链校验**：通过 \`npm run audit:links\` 遍历 \`docs/.vitepress/dist\` 所有 HTML 文件执行 100% 静态资源与页面跳转校验。
`
  );

  // 8. SEO-AUDIT.md
  writeReport(
    'reports/SEO-AUDIT.md',
    `# 技术 SEO 审计报告 (SEO-AUDIT)

- **唯一主域名**：\`https://jichangjiance.biz\`（Apache \`.htaccess\` 强制 HTTPS 与非 www 301 重定向）
- **HTML 静态化**：全部正文、价格表、对比表与评测均静态输出至 HTML，不依赖客户端接口请求渲染核心文本。
- **Head 与 Canonical**：通过 VitePress \`transformPageData\` 为每页生成唯一 \`title\`、\`description\`、自引用 \`canonical\`、\`og:url\` 与 \`robots\` 标签（\`404\` 与 \`draft\` 自动输出 \`noindex, nofollow\`）。
- **Sitemap & RSS & Robots**：自动生成 \`/sitemap.xml\`（已剔除 404/draft）、\`/feed.xml\` 与 \`/robots.txt\`（允许 Googlebot、bingbot、Baiduspider、yisouspider）。
- **搜索系统**：已配置 Algolia DocSearch 环境变量开关（\`.env.example\`），未取得密钥前无缝回退 VitePress Local Search 中文索引。
- **Apache 404 防护**：严格配置 \`ErrorDocument 404 /404.html\`，未使用将不存在路径返回 200 的 SPA 通配重写规则。
`
  );

  // 9. GEO-AUDIT.md
  writeReport(
    'reports/GEO-AUDIT.md',
    `# 生成式引擎优化审计报告 (GEO-AUDIT)

- **Answer-First 表达规范**：所有专题首页、教程、故障手册与 31 家品牌评测首段均先给出直接结论，再展开数据依据与限制条件。
- **实体关系图谱**：已输出结构化 \`reports/ENTITY-MAP.json\`，共计 ${entityGraph.counts.brands} 个品牌实体、${entityGraph.counts.clients} 个客户端实体、${entityGraph.counts.tests} 条测试记录、${entityGraph.counts.relations} 条实体语义边。
- **静态表格伴随输出**：所有 SVG 柱状图与服务可用性矩阵组件（\`LatencyChart\`、\`ServiceAvailabilityMatrix\`、\`PricingTable\`）均同步输出语义化 \`<table>\` 供 AI 爬虫直接解析。
- **克制 Schema 输出**：静态输出 \`Organization\`、\`WebSite\`、\`TechArticle\`/\`Dataset\`/\`ItemList\`，\`FAQPage\` 仅在页面 frontmatter 与正文均包含真实问答时生成，绝不伪造 \`AggregateRating\`。
`
  );

  // 10. BUILD-REPORT.md & PROJECT-STATUS.md & README.md
  writeReport(
    'reports/BUILD-REPORT.md',
    `# 构建与验收记录 (BUILD-REPORT)

- 构建框架：VitePress 1.6.x + Vue 3.5 + TypeScript 5.7
- 验收流水线：\`npm run verify\`（串联 \`typecheck\` + \`audit:brands\` + \`audit:keywords\` + \`build\` + \`audit:links\`）
- 输出目录：\`docs/.vitepress/dist\`（纯静态文件，可直接上传至 Apache 虚拟主机根目录）
`
  );

  writeReport(
    'PROJECT-STATUS.md',
    `# 机场检测 (jichangjiance.biz) 项目状态总览

- **当前阶段**：全站建设与数据审计已完成，进入生产构建与上线前验收阶段。
- **已落地模块**：
  - 10 大一级导航专题及全部二级文档页
  - 独立 \`/lab/\` 检测实验室（11 个页面 + 授权端点 HTTP 耗时采样 + 纯本地测速计算器）
  - 31 家去重品牌数据库与独立深度评测页（光速云为首要合作品牌，保留全量冲突与测速图）
  - 6 大平台 + 15 款独立客户端/内核文档
  - 完整结构化数据（\`data/\`）、自动化审计脚本（\`scripts/\`）、报告体系（\`reports/\` 含 \`VERIFICATION-CHECKLIST.md\`）与 Apache \`.htaccess\`
- **人工待办事项（部署前由管理员核实）**：
  1. 填写真实 \`.env\` 中的站长平台验证码（GSC / Bing / 神马 / 百度）及正式 Algolia DocSearch 凭证（如已申请）。
  2. 上传 \`docs/.vitepress/dist/\` 全部静态文件至 Apache 服务器并开启 \`mod_rewrite\`、\`mod_expires\`、\`mod_deflate\`。
  3. 对标记为 \`review-required\` 的原始截图及缺失测速品牌执行后续人工补测更新。
`
  );

  writeReport(
    'README.md',
    `# 机场检测 (jichangjiance.biz)

专业网络性能检测实验室、性能测试数据库、多级技术文档与品牌深度评测平台（VitePress + Vue 3 + TypeScript + Apache 静态部署）。

## 核心目录结构

- \`docs/\`：VitePress 站点源码（十大一级专题、\`/lab/\` 检测中心、31 家品牌页面、客户端知识库及 \`.vitepress\` 主题组件）
- \`data/\`：统一结构化数据源（品牌库 \`brands/\`、推广链接 \`links.ts\`、测试档案 \`tests/\`、客户端 \`clients/\`、关键词 \`keywords/\`、实体图谱 \`entities/\`、风险 \`risks/\`）
- \`scripts/\`：品牌合规审计、关键词去重/互抢检测、静态构建后断链与 SEO 校验、审计报告生成脚本
- \`reports/\`：数据审计、测试方法、关键词映射、实体图谱与 SEO/GEO 审查报告

## 常用命令

\`\`\`bash
npm install          # 安装依赖
npm run dev          # 启动本地开发预览
npm run build        # 编译生产静态站点 (docs/.vitepress/dist)
npm run verify       # 一键运行 TypeScript 检查、品牌审计、关键词检查、生产构建与全站断链/SEO 校验
npm run generate:reports  # 重新生成 reports/ 下全部审计与映射文件
\`\`\`

## 环境变量配置

复制 \`.env.example\` 为 \`.env\`：
- 配置 \`VITE_ALGOLIA_APP_ID\`、\`VITE_ALGOLIA_API_KEY\`、\`VITE_ALGOLIA_INDEX_NAME\` 后自动启用 Algolia DocSearch；留空则自动使用 VitePress Local Search。
- 站长验证码留空时不输出空 Meta 标签。
`
  );

  console.log('Generated all audit reports, ENTITY-MAP.json, KEYWORD-MAP.csv, README.md and PROJECT-STATUS.md.');
}

main();
