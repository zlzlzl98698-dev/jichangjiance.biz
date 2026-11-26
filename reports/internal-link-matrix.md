# 全站五层双向内链关系图谱报告（internal-link-matrix.md）

- **全站静态链接构建校验**：`npm run audit:links` 执行退出码 `0` —— **`194 HTML pages, 193 sitemap URLs, 0 broken internal links, 0 SEO/canonical/JSON-LD errors`**（已包含 `dist/llms.txt` 校验）。
- **质量与双向关联校验**：`npm run audit:quality` 确认 **`31/31 bidirectional review<->commercial links`**，`193` 个正文页面 `0` 失真与断链。

---

## 一、自动化全链路回流机制（`<AutoBacklinkIndex />` + Sidebar 扩展）

遵照 `Rule 2.2`（不推倒改写已完工的一、二级专题正文），通过全局组件 `docs/.vitepress/theme/components/AutoBacklinkIndex.vue` 挂载在 `Layout.vue` `<template #doc-footer-before>`，于 VitePress SSG 构建阶段直接渲染成标准静态 `<a href="/.../">` HTML 超链接，实现五层精准互连：

1. **一/二级专题 → 三级长尾文章（自动下发）**：
   - 例如访问 `/pricing/cheap-airports/` 或 `/clients/clash-verge-rev/`，底部自动渲染出「本专题延伸长尾深度文章」卡片直达 `/pricing/cheap-airports/under-20-monthly-airports/` 与 `/clients/clash-verge-rev/import-subscription-and-tun/`。
   - `/recommend/` 与 `/brands/` 底部同步渲染 `/reviews/` 索引与高频 `/compare/` 卡片。
2. **三级长尾文章 → 二级专题 / 同群三级 / 品牌评测（严格按内容角色控权）**：
   - **教程与排障文章**（如 `connected-but-no-internet`、`enterprise-vpn-coexistence`、`rule-mode-vs-global-mode`）：严守 10.2 规定，不硬塞购买推广 CTA，优先互相链往关联排障或教程，仅在确有协议生态需求时指引查阅对应品牌档案。
   - **选型与比价文章**（如 `under-20-monthly-airports`、`dual-redundancy-profile`）：精准给出 3–5 家相关 `/reviews/<slug>/` 深度评测与 `/brands/<slug>/` 商业详情入口。
3. **品牌独立评测 `/reviews/<slug>/` ↔ 品牌商业页 `/brands/<slug>/` ↔ 品牌对比 `/compare/`**：
   - `<BrandCard />` 同时并列提供「深度评测」「套餐详情」「官方入口 ↗」三大按钮；
   - 31 篇 `/reviews/<slug>/` 与 31 篇 `/brands/<slug>/` 文内与底部均 100% 建立高突出双向直达跳转卡，同时匹配关联对应的 `/compare/` 对比文。
4. **面包屑与侧栏覆盖**：
   - `Layout.vue` 面包屑已加入 `reviews: '品牌深度评测'` 与 `compare: '品牌横向对比'`，右侧栏 `.jc-aside-links` 已新增 `/compare/` 入口；
   - `ComparisonTable.vue` 已统一将品牌名锚定 `/reviews/<slug>/` 并附 `(套餐)` 直达 `/brands/<slug>/`；
   - `docs/.vitepress/config.ts` 已新增「机场品牌」下拉快速菜单、`sidebar['/reviews/']`、`sidebar['/compare/']` 及各专题侧栏全部 `26` 篇三级文章入口，同时保持一级十大顶部导航栏数量与主架构零改动。
