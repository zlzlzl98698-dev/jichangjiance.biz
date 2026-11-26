<div align="center">

<img src="docs/public/images/site-avatar.webp" alt="机场检测 Logo" width="88" height="88" />

# 机场检测 (`jichangjiance.biz`)

**客观实证导向的中文网络性能检测实验室、测试数据库、多级技术文档与品牌独立评测平台**

[![VitePress](https://img.shields.io/badge/VitePress-1.6.3-646cff?logo=vitepress&logoColor=white)](https://vitepress.dev/)
[![Vue](https://img.shields.io/badge/Vue-3.5-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![SSG Pages](https://img.shields.io/badge/SSG_Pages-194_HTML_(193_Indexed)-0ea5e9)](#全站五层信息架构)
[![Quality Gate](https://img.shields.io/badge/Audit_Pipeline-Typecheck%20%7C%20Brand%20%7C%20Keyword%20%7C%20SEO-16a34a)](#自动化校验与质量门禁)

[架构总览](#核心工程特性) · [五层信息架构](#全站五层信息架构) · [目录结构](#项目目录结构) · [本地运行与构建](#快速开始与常用命令) · [SEO 与上线配置](#环境变量与搜索引擎接入)

</div>

---

## 项目定位与事实纪律

`jichangjiance.biz` 基于 **VitePress + Vue 3 + TypeScript** 构建全静态 SSG（Static Site Generation）知识库与检测数据中心，面向代理客户端配置、线路性能分析及 31 家去重机场品牌的客观独立评测。

全站数据工程强制执行四级事实隔离与冲突留存规范：

- **`Measured Data`**：附带真实时间戳、并发线程数与测速工具后端截图（如 `2026-07-18 9Gbps MiaoKo`、`2026-08-11 5Gbps MAI-TEST-BOT`）的实测数据；
- **`Historical Data`**：标明采集条件（如 `2026-10-19 非晚高峰`）的历史参照记录，严禁直接外推为全时段承压担保；
- **`Vendor Data`**：来自服务商公开套餐或文档声明的参数，与实测结论物理分离展示；
- **`Not Tested`**：尚缺独立测速采样图的品牌与未测 AI/流媒体平台，保留真实缺口并禁止编造虚构跑分。

---

## 核心工程特性

- **评测与商业职责物理分离**：`/reviews/<slug>/` 专注独立测速复盘、冲突审计与适用边界（包含光速云、无忧链接、星岛梦、飞猫云、一翻云、二猫云 `6` 篇手工深度报告与 `25` 篇差异原型评测）；`/brands/<slug>/` 专注套餐卡片（`<PlanCards>`）、单 GB 成本、优惠限制与合规出站按钮（严格全量注入 `rel="nofollow sponsored noopener"`）。
- **全静态 SEO / GEO / AEO 底座**：
  - `transformPageData` 在构建期静态输出自引用 Canonical（`https://jichangjiance.biz/.../`）、Open Graph、Twitter Card、文章时间戳及结构化 JSON-LD（`Organization`、`WebSite`、`BreadcrumbList`、`TechArticle`/`CollectionPage`/`HowTo`、`Dataset`、`ItemList`、`FAQPage`）；
  - `buildEnd` 自动生成规范 `sitemap.xml`（排除 `404` / `draft` / 搜索页）、指向独立评测的 RSS `feed.xml`，以及面向生成式引擎的站点导航索引 `/llms.txt`；
  - [FaqAccordion.vue](docs/.vitepress/theme/components/FaqAccordion.vue) 基于原生 `<details>/<summary>` 从 `frontmatter.faq` 同源渲染可见问答，确保 Schema 与页面 DOM 一致。
- **零侵入全站双向内链网**：通过 `<AutoBacklinkIndex />`、`<RelatedDocuments />`、`<ComparisonTable />` 及专题侧边栏打通「首页 → 一级大柱 → 二级专题 → 三级长尾 & 品牌横评 → 独立评测/商业页」五层回流路径。
- **纯前端授权端点诊断工具**：[LabDiagnosticTool.vue](docs/.vitepress/theme/components/LabDiagnosticTool.vue) 提供浏览器本地 HTTP 响应采样与测速记录整理器（明确边界：不上传用户订阅凭证，不冒充原生 ICMP Ping）。

---

## 全站五层信息架构

| 层级 | 覆盖范围与代表路由 | 当前规模 | 核心职责 |
|---|---|---:|---|
| **L1 首页与实验室门户** | `/` · `/lab/`（11 个检测子页） · `/about/`（4 页） | `16` 页 | 全站检索、KPI 统计、测试方法学与纯本地实验室工具 |
| **L2 十大核心一级导航柱** | `/recommend/` `/pricing/` `/brands/` `/vpn/` `/clients/` `/services/` `/network/` `/guides/` `/troubleshooting/` `/risk/` | `10` 页 | 十大主题域总览入口与概念分发（含 `/reviews/`、`/compare/` 总览） |
| **L2.5 二级主题枢纽 (Hub)** | 如 `/pricing/cheap-airports/`、`/clients/clash-verge-rev/`、`/network/peak-hours/` | `71` 页 | 细分软件、地区、价格、故障专题汇流（自动注入下属三级入口） |
| **L3 长尾长文 & 1v1 横评** | `/pricing/.../` · `/clients/.../` · `/services/.../` · `/network/.../` · `/compare/` | `26` 长尾 + `6` 对比 | 针对单一高意图检索词、报错排查与同级品牌对决；`171` 关键词 `0` 冲突 |
| **L4 品牌独立评测 & 商业库** | `/reviews/<slug>/` ↔ `/brands/<slug>/` | `31 + 31` 页 | `31` 家去重实体的独立客观评测与商业套餐双轨闭环互连 |

> 全站现由 VitePress 编译产出 **`194` 张静态 HTML**（其中 **`193` 条规范页面收录于 `sitemap.xml`**，`404.html` 标注 `noindex, nofollow`）。

---

## 项目目录结构

```text
jichangjiance.biz/
├── docs/                           # VitePress 站点内容与主题源码
│   ├── .vitepress/
│   │   ├── config.ts               # 导航、侧边栏、静态 Meta/Canonical/JSON-LD、RSS 与 llms.txt 生成
│   │   └── theme/                  # Layout.vue 及 BrandCard / FaqAccordion / LabDiagnosticTool 等 19 个组件
│   ├── public/                     # robots.txt、Apache .htaccess（HTTPS/裸域/尾斜杠 301）、图标与脱敏测速图
│   ├── reviews/ & brands/ & compare/ # 31 家独立评测、31 家商业详情与 6 篇品牌横向对比
│   ├── recommend/ pricing/ clients/ services/ network/ guides/ troubleshooting/ risk/ vpn/
│   └── lab/ & about/               # 网络检测实验室与方法学/披露说明
├── data/                           # TypeScript 单一事实数据源（Single Source of Truth）
│   ├── brands/                     # 31 家去重品牌档案、套餐价格、冲突留存与证据索引
│   ├── tests/                      # 测速批次、延迟参考与流媒体/AI 检测记录
│   ├── articles/                   # catalog.ts（三级文章与对比文章目录状态管控）
│   ├── keywords/                   # 关键词集群映射、CSV 与 JSON 导出资产
│   ├── clients/ links.ts entities/ risks/
├── scripts/                        # 工程治理与自动化 QA 门禁脚本
│   ├── audit-brands.ts             # 品牌 ID/Slug 唯一性、Logo 完整性与防硬编码外链检查
│   ├── audit-keywords.ts           # 长尾词与集群防内部蚕食（Cannibalization）检查
│   ├── audit-links.ts              # 静态产物死链、Canonical、空 <a>、短 Description 与基础产物检查
│   ├── audit-quality.ts            # Title/H1 唯一性、CommonMark `**` 漏译、隐藏 FAQPage 与双向互连检查
│   ├── generate-reviews-and-brands.ts # 差异化评测与商业页生成器（含 HANDCRAFTED_REVIEWS 保护集）
│   └── sync-keyword-exports.ts     # 关键词 CSV/JSON 同步导出脚本
├── reports/                        # 数据审计、SEO/GEO 合规报告及 Preventive_SEO_Audit_Report.md
├── .env.example                    # 站长验证码与 Algolia DocSearch 环境变量模板
├── package.json
└── tsconfig.json
```

---

## 快速开始与常用命令

环境要求：**Node.js >= 20**、**npm**

```bash
# 1. 安装依赖
npm install

# 2. 启动本地热更新开发预览
npm run dev

# 3. 执行完整工程质量与 SEO 校验流水线（推荐提交与部署前必跑）
npm run verify

# 4. 仅构建生产静态站点（输出至 docs/.vitepress/dist/）
npm run build

# 5. 本地预览已构建的生产静态产物（支持指定端口）
npm run preview -- --port 4179 --host 127.0.0.1
```

### 自动化校验与质量门禁

`npm run verify` 按序执行以下六道门禁，任一异常即以非零状态码阻断：

1. `npm run typecheck`：`tsc --noEmit` 全栈 TypeScript 类型校验；
2. `npm run audit:brands`：校对 `31` 家去重品牌结构完整性及全站零原始推广域硬编码；
3. `npm run audit:keywords`：校验 `171` 组关键词映射与 `41` 个主题集群零冲突；
4. `npm run build`：执行 VitePress 全站 SSG 构建并写出 `sitemap.xml`、`feed.xml`、`llms.txt`；
5. `npm run audit:links`：全量扫描 `194` 份输出 HTML，验证零断链、有效 Canonical、完整 `description` 且无缺失 `href` 的空 `<a>`；
6. `npm run audit:quality`：检查 `<title>` / `<h1>` 唯一性、最低字符阈值、零字面 `**` 泄漏、`FAQPage` 可见 DOM 一致性及 `31/31` 评测↔商业页双向链接。

其余常用数据维护命令：

```bash
npx tsx scripts/sync-keyword-exports.ts        # 同步导出 data/keywords/*.csv & *.json
npx tsx scripts/generate-reviews-and-brands.ts # 按原型刷新未列入 HANDCRAFTED_REVIEWS 的品牌页
```

---

## 环境变量与搜索引擎接入

复制 `.env.example` 为 `.env`（**切勿提交真实 `.env` 入库**），按实际部署域名与站长平台核验信息配置：

| 变量名 | 用途说明 | 默认 / 留空行为 |
|---|---|---|
| `VITE_SITE_URL` | 正式生产规范主域（用于 Canonical、Sitemap、OG、RSS 与 `llms.txt`） | `https://jichangjiance.biz` |
| `VITE_SITE_NAME` | 站点标题与结构化数据组织名称 | `机场检测` |
| `VITE_ALGOLIA_APP_ID` / `API_KEY` / `INDEX_NAME` | Algolia DocSearch 检索凭证 | 留空时自动回退 VitePress 本地全文搜索 |
| `VITE_GSC_VERIFICATION` | Google Search Console 验证 Meta | 留空时不输出标签 |
| `VITE_BING_VERIFICATION` | Bing Webmaster Tools (`msvalidate.01`) | 留空时不输出标签 |
| `VITE_SHENMA_VERIFICATION` | 神马站长平台 (`shenma-site-verification`) | 留空时不输出标签 |
| `VITE_BAIDU_VERIFICATION` | 百度搜索资源平台 (`baidu-site-verification`) | 留空时不输出标签 |

### 部署提醒

- 将 `npm run build` 生成的 `docs/.vitepress/dist/` 全量部署至服务器或静态托管平台；
- Apache 环境已内置 [docs/public/.htaccess](docs/public/.htaccess) 处理 HTTPS 规范、裸域跳转、目录尾斜杠 `301`、真实 `404` 响应及 Gzip/Brotli 压缩。
