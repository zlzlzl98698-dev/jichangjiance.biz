# SEO、结构化数据与 GEO/AEO 全站验证报告（seo-geo-validation.md）

## 一、基础技术 SEO 与构建校验汇总

| 检查项 | 检查方法 | 实测结果 |
|---|---|---|
| TypeScript 全栈类型校验 | `npm run typecheck` | **通过（0 错误）** |
| 全站路由 & Canonical & Open Graph | `npm run audit:links` | **194 HTML pages, 193 sitemap URLs, 0 duplicate canonicals, 0 missing meta（含 `llms.txt` 校验）** |
| 页面唯一 `<title>` 与 `<h1>` | `npm run audit:quality` | **193 篇可索引内容页 0 重复 Title、0 重复 H1** |
| 防空页面 / 防大量复制文案检测 | `npm run audit:quality` | **0 个低于阈值的空壳页，0 处通用套话填充（如「随着互联网的发展」）** |
| 中文 CommonMark `**` 漏译 & 标签配对 | `npm run audit:quality` | **全站 `<main>` 渲染 HTML `0` 处字面 `**`、`0` 处 `<strong>` 失衡** |
| Sitemap 洁净度 & Feed/AI 索引 | `docs/.vitepress/config.ts` | **193 条均为实有内容页面；`buildEnd` 同步生成 `/llms.txt` 与指向 `/reviews/` 的 `feed.xml`；`404` 标记 `noindex`** |
| Pagefind / Local & Algolia 搜索兼容 | VitePress 主题配置 | 保留 Algolia 配置位（环境变量注入）与内置全文检索索引构建支持，全部新增 `/reviews/`、`/compare/`、三级长尾页面均可被索引检索 |

---

## 二、Schema 结构化数据与 GEO/AEO 实体合规确认

1. **静态 HTML 直出 JSON-LD（`docs/.vitepress/config.ts` `transformPageData`）**：
   - 每页依据 `schemaType` 输出真实类型（`TechArticle`、`HowTo`、`WebPage`、`SoftwareApplication`、`CollectionPage`），`404.html` 除外；
   - `/reviews/`、`26` 篇三级长尾、`6` 篇对比文及 `31` 篇商业页均写入同步一致的 `frontmatter.faq`，从而自动生成真实匹配的 `FAQPage` JSON-LD；
   - **严格不编造虚假评分/价格结构化标记**：全站绝未写入虚假 `AggregateRating`（例如假 4.9 星评分）、假用户 `Review` 或无效 `Product Offer`。
2. **Answer-First、`/llms.txt` & 可引用表达**：
   - 全站所有新建的 `26` 篇长尾文章、`6` 篇对比文与 `31` 篇品牌深度评测均以精炼 **直接答案导语（Answer-First）** 开篇；
   - `buildEnd` 实时输出 [llms.txt](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/.vitepress/dist/llms.txt) 结构化全站导航地图（覆盖 10 大柱 + 实验室、31 家品牌双轨链接、6 篇对比与 26 篇长尾文章），供 AI 搜索引擎精准读取；
   - 引用数据统一绑定具体日期（`2026-07-18 21:40`、`2026-08-11 14:32`、`2026-10-19`）、具体工具端后端（`9Gbps MiaoKo` vs `5Gbps MAI-TEST-BOT`）、数据状态标识（`Measured` / `Historical` / `Vendor` / `Not Tested`）与原始矛盾注记，极大提升 ChatGPT / Perplexity / Google AI Overviews 抓取引用时的信息置信度。
