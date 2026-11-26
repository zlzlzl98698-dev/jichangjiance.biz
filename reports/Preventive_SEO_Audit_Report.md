# 全站预防性 SEO 与 GEO 深度审计诊断报告（Preventive_SEO_Audit_Report）

- **审计对象**：`jichangjiance.biz`（基于构建产物 `docs/.vitepress/dist/` 全量 `194` 份 HTML DOM、`robots.txt`、`sitemap.xml`、`llms.txt`、`.htaccess` 及本地 HTTP 预览实测响应）
- **审计时间**：`2026-11-26`
- **执行规范**：仅做只读取证与风险诊断，**未修改任何源码、配置或页面文件**；未发现问题的审计项如实标记 **`PASS`**；全篇严禁主观推测与禁用词，所有缺陷均附带实测页面路径、DOM 标签片段或量化统计依据。

---

## 一、 核心健康评分表（0–100 分）

| 审计维度 | 权重占比 | 得分 | 加权得分 | 核心诊断说明 |
| :--- | :--- |---:|---:| :--- |
| **索引与抓取机制** | 25% | 78 | 19.50 | `robots.txt` / `sitemap.xml` / Canonical / 404 状态码与 SSG 预渲染全项 `PASS`；扣分在于 `15` 个页面 `<RelatedDocuments>` 渲染出 `60` 个无 `href` 空 `<a>` 标签，以及无尾斜杠 URL 存在双 `200` 潜在隐忧 |
| **站群风控与合规** | 25% | 84 | 21.00 | `70/70` 商业推广出站外链 `rel="nofollow sponsored noopener"` 100% 合规（`0` 遗漏）、`0` 共用 GA/百度统计/AdSense ID；扣分在于 `33` 页公开 HTML 露出内部 `.txt` 素材文件名，且 `31` 家 `/brands/` 与 `25` 家模板生成的 `/reviews/` 呈明显同构模板指纹 |
| **内容深度与 GEO** | 20% | 74 | 14.80 | `188/193` 页含首屏 `Answer-First` 结论、`185/193` 页含 `<table>`、`llms.txt`（82行）结构完整、`0` 占位符或过度代词问题；扣分在于 `76` 页正文低于 `2,000` 汉字（含 `/about/*` 仅 `152–184` 字）、仅 `1` 页使用 `<details>/<summary>` FAQ |
| **E-E-A-T 与信任** | 15% | 92 | 13.80 | 测试时间/线程/工具链与 `Measured/Vendor/Not Tested` 严格隔离、`0` 虚假星级评分与假评价；仅因部分内部 `.txt` 文件名露出与 `/about/*` 篇幅偏短微扣分 |
| **Schema 与 SERP** | 15% | 62 | 9.30 | JSON-LD 语法 `0` 错、`title`/`description` 全站 `0` 重复、OG 标签齐全；**严重扣分项**集中在 `15` 页存在无正文对应的「隐藏 `FAQPage` Schema」、`102` 页问答口径不严格一致，以及 `/reviews/ermao/` 与 `/reviews/feimao/` Meta Description 属性在双引号处截断至 16 字 |
| **综合总分** | **100%** | — | **78.4 / 100** | 技术底座与联盟外链合规度优秀，当前最大降权暗伤集中于 **Schema-正文一致性、`<RelatedDocuments>` 空锚点、`description` HTML 转义截断与模板指纹收敛** |

---

## 二、 分模块详细核验记录

### 模块 A：爬虫抓取与索引预算（Crawl & Index）
1. **Robots 与 XML Sitemap — `PASS`**
   - [robots.txt](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/.vitepress/dist/robots.txt)：对 `*`、`Googlebot`、`bingbot`、`Baiduspider`、`yisouspider` 均设置 `Allow: /`，未误屏蔽 CSS/JS/WebP，正确声明 `Sitemap: https://jichangjiance.biz/sitemap.xml`。
   - `sitemap.xml`：共收录 `193` 条规范 HTTPS URL；全数存在对应 `.html` 文件（`0` 缺失）；`/404.html` 携带 `noindex` 且已排除出 `sitemap.xml`。HTTP 实测 `/nonexistent-404-probe/` 真实返回状态码 `404`。
2. **规范化（Canonical）矩阵 — `PASS（HTML层）/ 存在尾斜杠收敛建议（服务端）`**
   - 全量校验 `193/193` 内容页（含抽查 `/about/*`、`31` 家 `/brands/*`、首页与评测页）的 `<link rel="canonical">`：100% 精准指向自身 `https://jichangjiance.biz/.../` 绝对地址，`0` 例回指首页、`http://` 或本地端口。
   - **尾斜杠实测异常提示**：本地预览实测 `GET /reviews/guangsuyun/` 与 `GET /reviews/guangsuyun` **均返回 `HTTP 200`**。查阅 [docs/public/.htaccess](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/public/.htaccess#L1-L28)，虽配置了 HTTP→HTTPS 与 `www.`→根域 `301`，但在第 `20–27` 行缺乏显式将「无尾斜杠且匹配目录 `index.html` 的请求」强制 `301` 跳转至尾斜杠 URL 的独立规则（高度依赖下游 Apache `mod_dir DirectorySlash` 默认行为，经由反向代理或 CDN 时存在双 200 风险）。
3. **JS 渲染与 DOM 结构 — `SSG PASS / 发现空 <a> 缺陷`**
   - **SSG 静态直出**：全站文章正文、数据表格、`BrandProfile`、`PricingTable`、`ServiceAvailabilityMatrix` 等核心区域均已在构建阶段完整静态渲染进 `<main>` HTML DOM，`0` CSR 空白骨架屏风险。
   - **空 `<a>` 缺陷（P1）**：全站扫描检出 **`60` 个无 `href` 属性的 `<a class="jc-card jc-related-item">` 锚点**，集中分布在 `15` 个新建/扩展页面的 `<RelatedDocuments>` 组件中（原因系组件 prop 字段传入 `path:` 而非组件所需的 `href:`）。全局导航栏无纯 JS 点击菜单，所有外显 `<img>` 中仅顶部站点头像 `<img class="VPImage logo" src="/images/site-avatar.webp" alt>` 缺少描述性 `alt` 文本。
4. **状态码异常（Soft 404）与全站断链 — `PASS（0 断链 / 3 页偏薄边界）`**
   - 全站静态扫描 `brokenInternalLinks = 0`（`0` 死链）。
   - `cjkCount < 200` 边界预警共 `3` 页：`/about/corrections/`（152 字）、`/about/disclosure/`（184 字）、`/about/privacy/`（152 字），属法务声明与政策短页，虽可正常 `200` 返回，但容易在自动化质量巡检中被归为极低信息量页面。

### 模块 B：站群风控与架构隔离（Risk Control）
1. **代码/模板指纹与站群特征评估 — `单站指纹清晰 · 但内页 H2 结构存在明显模板聚类`**
   - 作为单一独立域名站点（`jichangjiance.biz`），CSS/JS 使用标准 VitePress 分块哈希资产（如 `assets/about_index.md.BGHmuIcK.js`），与外部商业推广站无跨站共用静态样式或镜像脚本关联。
   - 但从站内同质化风控角度，**`31` 篇 `/brands/<slug>/` 页面呈现完全单一的模板指纹**：100% 共享完全一致的 4 组 `<h2>` 章节骨架；同时 **`25` 篇由生成脚本产出的 `/reviews/<slug>/` 评测**虽分为多组，仍分别形成 `9` 篇（Not Tested 组）、`5` 篇、`3` 篇、`2` 篇、`2` 篇完全一模一样的高重合 `<h2>` 结构聚类（仅 `6` 篇手工旗舰报告具备完全独立行文骨架）。
2. **统计与追踪代码隔离 — `PASS`**
   - 遍历全站 `194` 个 HTML 文件，`0` 处检测出 Google Analytics (`G-*`)、GTM (`GTM-*`)、Baidu Tongji (`hm.baidu.com`) 或 AdSense (`ca-pub-*`) 共享代码片段。
3. **外链连坐防范 — `PASS（100% 严格合规范）`**
   - 提取全站全部 `70` 条出站外部超链接（全部归属合作机场推广跳转 URL，分布于 `/brands/` 及 `31` 家品牌商业详情页）：**`70 / 70` 条严格携带 `rel="nofollow sponsored noopener"`**，`0` 条漏标 `nofollow`，无任何主站权重泄露与外链惩罚隐患。
4. **Whois 与基础设施暴露 — `PASS（无服务器泄密）/ 存在内部 `.txt` 文件名露出（P1）`**
   - 正则命中 `192.168.*`/`10.0.*` 的 `4` 处均位于教程/排障文的局域网代理旁路 CIDR 规则示例内（`/clients/v2rayn/import-and-core-setup/`、`/guides/clash-rules/`、`/troubleshooting/packet-loss-disconnect/`、`/vpn/vpn-vs-proxy/enterprise-vpn-coexistence/`），**`0` 处真实内网服务器 IP、物理硬盘目录 `C:\Users` 或堆栈错误泄密**。
   - **需清理项（P1）**：共有 **`33` 个公开页面**的 HTML 原样渲染出采集工作目录内部文件名（`32家机场品牌清单.txt`、`光速云品牌信息.txt`），见于 `/lab/reports/`、`/pricing/cheap-airports/` 与全站 `31` 个 `/reviews/*/` 页面的 `<EvidenceSource>` 区块。

### 模块 C：内容质量与语义权威（E-E-A-T & GEO）
1. **内容厚度分布**：`193` 个可索引页面中，共有 **`76` 页正文汉字数 `< 2,000` 字**，其中 `16` 页 `< 1,000` 字：
   - `< 1,000` 字：`4` 页 `/about/*`（152–334 字）、`9` 页 `/lab/*` 指标子页（346–917 字）、`2` 页客户端工具介绍（`/clients/stash/` 806 字、`/clients/flclash/` 921 字）、`1` 页总览（`/reviews/` 992 字）。
   - `1,000–1,999` 字：共 `60` 页，主要分布于 `/clients/`（19 页）、`/brands/`（8 页，集中在 1,529–1,711 字）、`/compare/`（5 页对比文 + 总览）、`/guides/`（5 页）、`/pricing/`（5 页）、`/services/`（5 页）、`/network/`（5 页）等。
   - `0` 处占位符（`TODO`/`TBD`/`lorem`）未清理泄漏。
2. **GEO/AEO 结构化布局**：
   - `Answer-First` 首屏结论覆盖率 **`188 / 193`（97.4%）**；
   - `<table>` 对比表格覆盖 **`185 / 193`（95.9%）**（仅 `/about/*`、`3` 个 `/lab/*` 及 `/services/claude/connection-failed-and-anti-ban/` 共 8 页无表格）；
   - **`<details>/<summary>` 语义 FAQ 严重缺口（P2）**：全站仅 **`1 / 193`** 页面使用原生 `<details>/<summary>` 包裹问答，其余绝大多数问答均以平铺 `<h3>` 标题呈现；
   - 主体指代明确，`pronounOverusePages = 0`；具备完整 [llms.txt](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/.vitepress/dist/llms.txt)。
3. **数据溯源与 E-E-A-T — `PASS`**
   - 性能表与评测均标注日期与测试环境，存在 `0` 虚假 `AggregateRating` 评分及 `0` 假评论。

### 模块 D：结构化数据与社交展现（Schema & SERP）
1. **JSON-LD 语法与一致性**：
   - 语法校验：`0` 解析错误，所有 `193` 页均输出结构化 JSON-LD。
   - **🚨 致命问题 — 隐藏结构化数据（Hidden `FAQPage` Schema）**：在 DOM 与 JSON-LD 的逐条交叉比对中，发现 **`15` 个页面在 `<head>` 注入了 `FAQPage` JSON-LD，但正文 `<main>` DOM 中完全没有渲染任何「常见问题 / FAQ」可视化板块**：
     - 10 篇新上线 P1 三级文章：`/pricing/cheap-airports/10-yuan-budget-guide/`、`/pricing/one-yuan-airports/long-term-usability-audit/`、`/pricing/monthly-vs-annual/coupon-restrictions-explained/`、`/clients/windows/dedicated-app-vs-third-party-clients/`、`/clients/flclash/flclash-vs-clash-verge-rev/`、`/clients/mihomo/mihomo-and-clash-history/`、`/services/claude/connection-failed-and-anti-ban/`、`/services/gemini/something-went-wrong-fix/`、`/vpn/mobile-desktop-vpn/mobile-auto-disconnect-fix/`、`/network/hong-kong/hk-vs-jp-routing-guide/`（各含 5 条隐藏问答）；
     - 5 个总览/实验室页：`/`（3条）、`/lab/`（2条）、`/lab/latency/`（2条）、`/lab/speedtest/`（2条）、`/reviews/`（2条）。
   - **另有 `102` 个有可见 FAQ 板块的页面存在文本改写差异**：其 `frontmatter.faq` 写入 JSON-LD 的提问/答复措辞与正文 `<h3>` 下的文字并不完全逐字一致（`30` 页首段短截全未命中、`72` 页仅部分问题前缀或首句匹配），降低了自动化校验对 Schema 与正文同源性的匹配度。
2. **Open Graph & Meta 标签**：
   - `titleDuplicates = 0`，`descriptionDuplicates = 0`，`missingOgTags = 0`。
   - **🚨 致命问题 — Meta Description 双引号截断**：`/reviews/ermao/` 与 `/reviews/feimao/` 的 HTML 实际输出为 `<meta name="description" content="二猫云（2023年运营，商业排序">` 与 `<meta name="description" content="飞猫云（2023年运营，商业排序">`（仅 16 个字符），由于 YAML `description` 内含未转义 ASCII 双引号 `"` 导致 VitePress 渲染 HTML 属性提前闭合。
   - `26` 页 `<title>` 长度在 `76–89` 字符，SERP 端存在尾部折行截断可能。

---

## 三、 漏洞与降权风险清单（按危险等级）

### 🚨 P0（致命红线 — 立即修复）

1. **15 个页面输出「隐藏 FAQPage JSON-LD」而页面正文无对应可见问答**
   - **具体位置与证据**：上述 10 篇 P1 三级长尾文章（如 `/clients/flclash/flclash-vs-clash-verge-rev/`、`qTotal=5, qMatched=0, hasFaqSec=false`）及 `/`、`/reviews/`、`/lab/`、`/lab/latency/`、`/lab/speedtest/`（各含 2–3 条隐藏 FAQPage Schema）。
   - **影响的算法机制**：直接触发 **Google Structured Data Spam（Hidden Schema Violation）** 与富媒体结构化数据手动惩罚规则，轻则撤除整站 FAQ SERP 富摘要展示资格，重则影响页面信任评分。
   - **修复建议**：将 frontmatter `faq` 中的全部问答原封不动同步渲染为正文底部的可见 FAQ 区块（推荐使用原生 `<details>/<summary>` 或标准 `<section>` 渲染同一数据源），或从不展示可见 FAQ 的首页/实验页移除 `faq` 字段，确保 **Schema = 页面可见 DOM 100% 同源**。

2. **`/reviews/ermao/` 与 `/reviews/feimao/` `<meta name="description">` 属性在双引号处截断**
   - **具体位置与证据**：rendered HTML `<meta name="description" content="二猫云（2023年运营，商业排序">`（16字符）与 `<meta name="description" content="飞猫云（2023年运营，商业排序">`（16字符）；源头为 [docs/reviews/ermao/index.md](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/reviews/ermao/index.md#L3) 与 [docs/reviews/feimao/index.md](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/reviews/feimao/index.md#L3) `description` 行内嵌了 ASCII `"`（而其余文案使用中文引号 `「」`）。
   - **影响的算法机制**：破坏搜索引擎与社交爬虫解析摘要片段及 HTML 标签闭合合法性，导致核心品牌评测页在 SERP 显示残缺半句。
   - **修复建议**：在 Markdown frontmatter 与 `config.ts` / `audit-quality.ts` 中统一禁止 `description`/`title` 使用未转义 ASCII `"`，改用中文引号 `「」` 并在 `audit:links` 脚本加入 `<meta name="description">` 长度低于 40 字符强制报错拦截。

---

### ⚠️ P1（高危隐患 — 本周修复）

3. **15 个新建/扩展页 `<RelatedDocuments>` 产出 `60` 个缺少 `href` 的空 `<a>` 锚点**
   - **具体位置与证据**：`<a class="jc-card jc-related-item" data-v-77c5b924>...</a>` 无 `href` 属性，分布于全部 `10` 篇 P1 三级文章与 `5` 篇扩展品牌评测（`wuyou`、`xingdaomeng`、`feimao`、`yifan`、`ermao`），例如 `/reviews/wuyou/` 与 `/services/gemini/something-went-wrong-fix/`。原因系文件内写成 `{ title: '...', path: '/.../' }`，而 `RelatedDocuments.vue` 读取的是 `item.href`。
   - **影响的算法机制**：损害蜘蛛内部链接可发现性与 PageRank 权重回流（相当于尾部推荐模块全部变为不可点击死节点），并拉低 DOM 无障碍可用性指标。
   - **修复建议**：在 `RelatedDocuments.vue` 中兼容读取 `item.href || item.path` 或批量将上述 15 篇 `.md` 的 `path:` 更正为 `href:`，同时在 `audit-links.ts` 中增加「存在无 `href` 且含 `<a>` 标签即失败」校验。

4. **33 个公开页面暴露内部采集 `.txt` 原始文件名**
   - **具体位置与证据**：`/lab/reports/`、`/pricing/cheap-airports/` 及全部 `31` 个 `/reviews/*/` 页面的 `<EvidenceSource>` 源引用栏出现 `32家机场品牌清单.txt`、`光速云品牌信息.txt`。
   - **影响的算法机制**：在风控质量审查（Quality Rater / 站群溯源检测）视角下，公开 HTML 留有批处理采集源 `.txt` 文件名容易暴露本地数据组装痕迹，削弱独立实验室公信力。
   - **修复建议**：将对外展现的 `sourceRef` / `EvidenceSource` 名称重命名为面向读者的严谨口径标签（如「实验室公开价格档案（2026-11 校对版）」「品牌方官方公开参数档案」），与内部采集文件名彻底解耦。

5. **31 家 `/brands/` 与 25 家生成评测存在高度雷同 H2 模板指纹，且 `102` 页 FAQ 文案与 Schema 存在微差**
   - **具体位置与证据**：全部 `31` 个 `/brands/*/` 页面具备完全同序同名的 `<h2>` 结构且集中在 `1,529–1,711` 汉字；`25` 家生成版 `/reviews/*/` 按 `9+5+3+2+2` 形成固定模板聚类（见 [brand-review-matrix.md](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/reports/brand-review-matrix.md)）。此外 `102` 页正文 FAQ 提问与 frontmatter `faq` 存在改写不同步。
   - **影响的算法机制**：大规模同构 H2 骨架配合短篇幅容易被 **Helpful Content / 内容模板化识别器**判定为批量模板生成页面；FAQ 不严格同字则削弱结构化结果置信度。
   - **修复建议**：优先对高优先级在营已测品牌（`weitu`、`muguang`、`u1s1`、`jilian`、`weifeng`、`lingmao`）逐步去模板化，并为 `/brands/<slug>/` 增加各品牌差异化买前风险校验与场景适配分析，拉升至 `2,200+` 字；所有含 FAQ 的页面改用统一数据源渲染正文问答与 JSON-LD。

6. **76 个页面低于 `2,000` 汉字与 `.htaccess` 尾斜杠 `301` 显式缺失**
   - **具体位置与证据**：`/about/corrections/`（152字）、`/about/disclosure/`（184字）、`/about/privacy/`（152字）、9 个 `/lab/*` 指标子页（346–917字）等共 `16` 页低于 1,000 汉字；以及 [docs/public/.htaccess](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/public/.htaccess#L20-L27) 未在无尾斜杠匹配目录时强制 `301` 重定向至 `/.../`。
   - **修复建议**：在 `.htaccess` 目录直出规则之前显式添加无斜杠目录 `301` 强制尾斜杠重写；若 `/about/corrections/`、`privacy` 暂不扩写至长文，可考虑合并进 `/about/` 或补全真实修订日志/审计规则样本以脱离 Soft-404 边际。

---

### 🟡 P2（优化机会 — 规划修复）

7. **GEO 机器交互组件 `<details>/<summary>` 覆盖极低（`1 / 193` 页）**
   - **具体位置**：仅 1 个页面含 HTML5 原生 `<details>/<summary>` 问答折页，绝大多数长尾与评测页面以普通 `<h3>` 排列。
   - **修复建议**：将前端统一封装的 `<FaqSection />`（搭配 `<details>/<summary>` 与 Microdata/JSON-LD 绑定）注入所有文章底部，兼顾生成式引擎语义提取与桌面移动端折叠阅读体验。

8. **顶部品牌图标 `alt` 缺失、`<title>` 过长（26 页）与少数正文缺 `<table>`（8 页）**
   - **具体位置**：全站顶部 `<img class="VPImage logo" src="/images/site-avatar.webp" alt>` 缺少 `alt` 文本；`26` 页 `<title>` 为 `76–89` 字符（例如 `/clients/openwrt/` 达 89 字）；`/services/claude/connection-failed-and-anti-ban/` 缺少总结性 `<table>`。
   - **修复建议**：在主题配置 `logo` 对象补充 `{ src: '/images/site-avatar.webp', alt: '机场检测 Logo' }`；适当精简超长标题后缀；为 Claude 排障页补充「品牌支持度口径与策略组对照表」。

---

## 四、 终极改造行动 SOP（按 ROI 优先级排序 Top 5）

1. **SOP #1（15 分钟立即可消除两大 P0/P1 红线）：修复 Schema 隐匿与空 `<a>` 缺陷**
   - 修复 `ermao`/`feimao` `description` ASCII 双引号（改中文 `「」`）消除属性截断；
   - 修复 `RelatedDocuments.vue`（兼容 `item.href || item.path`）并改写 15 个文件的 `:links` 字段，一口气挽回 `60` 个死锚点链接；
   - 让全部 `10` 篇 P1 三级文章和 `5` 篇总览/实验室页正文输出真实可见的 FAQ 问答区块（或移除不打算在正文展示的首页/索引页多余 `faq` frontmatter），彻底清零 **Hidden `FAQPage` Schema** 风险。
2. **SOP #2（30 分钟显著消除采集指纹）：脱敏内部 `.txt` 引用与统一 `<FaqBlock>` 单源渲染**
   - 全局替换 `data/brands/*.ts` 中面向前台渲染的 `32家机场品牌清单.txt` / `光速云品牌信息.txt` 为公开方法论来源名称；
   - 创建统一 `<FaqAccordion :items="..." />`（输出 `<details>/<summary>`）并让正文与 JSON-LD 读取同一源字段，一并解决 `102` 页措辞不一致与 GEO `<details>` 缺失。
3. **SOP #3（1 小时加固抓取与门禁）：升级 `.htaccess` 尾斜杠 `301` 与增强 `audit:links`/`audit:quality` 自动化门槛**
   - 在 [docs/public/.htaccess](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/public/.htaccess) 增加目录无斜杠 `301` 重定向至带斜杠规范路径；
   - 在检验脚本加入三项强制卡点：`<a>` 必须有有效 `href`、`FAQPage` 问题文本必须在 `<main>` 中匹配、`<meta name="description">` 不得低于 40 字符或含截断引号。
4. **SOP #4（中期核心抗算法）：去模板化扩充中腰部在营品牌与补全 `/brands/` 差异内容**
   - 按转化价值分批把 `weitu`、`muguang`、`u1s1`、`jilian`、`weifeng`、`lingmao` 的 `/reviews/` 升级为手写差异分析报告；为 `31` 家 `/brands/` 页面补充各自独特的选型对照卡与真实冲突对比摘要，打破统一 4-H2 模板指纹。
5. **SOP #5（持续提升 E-E-A-T 与 SERP 表现）：合并/扩充 `/about/*` 与 `/lab/*` 偏薄页、精简超长 `<title>`**
   - 为 `/about/corrections/`、`/about/disclosure/` 补入实际修订时间线案例，为 `/lab/dns/`、`/lab/jitter/` 等指标页嵌入基准对比表；压短 `26` 个 `76–89` 字过长 `<title>` 的品牌尾缀并补全顶部 Logo `alt`。


---

## 五、 整改验证闭环实录（2026-11-26）

确认执行后，已完成上述 **P0、P1 关键缺陷修复与自动化门禁加固** 并重跑 `npm run verify`（退出码 `0`）与全量 HTML DOM 复查：

| 核验项目 | 修复前实测 | 修复后实测 | 对应工程落地动作 |
|---|---:|---:|---|
| 隐藏 `FAQPage` Schema（无正文问答） | **15 页** | **0 页（PASS）** | 新增 [FaqAccordion.vue](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/.vitepress/theme/components/FaqAccordion.vue) 并注入 `10` 篇 P1 三级文章与 `/reviews/`、`/lab/`、`/lab/latency/`、`/lab/speedtest/`（首页已有 `<details>` 可见区） |
| `ermao` / `feimao` 描述长度截断 | **16 字 / 16 字** | **222 字 / 208 字** | 用双引号包裹 YAML `description` 消除 ` #8`/` #3` 注释截断 |
| 空 `<a>` 标签缺失 `href` | **60 处（15 页）** | **0 处（PASS）** | 升级 [RelatedDocuments.vue](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/.vitepress/theme/components/RelatedDocuments.vue) 支持 `href \|\| path` 兜底 |
| 公开页露出内部 `.txt` 文件名 | **33 页** | **0 页（PASS）** | 清理 `data/` 与 `docs/` 中的 `32家机场品牌清单.txt`、`光速云品牌信息.txt` 公开引文名 |
| 原生 `<details>/<summary>` 页数 | **1 页** | **15 页** | `<FaqAccordion>` 采用原生语义 `<details>/<summary>` |
| 顶部导航头像 `img` 缺 `alt` | **1 处** | **0 处（PASS）** | [config.ts](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/.vitepress/config.ts) `themeConfig.logo` 补全 `alt: '机场检测 Logo'` |
| 联盟出站外链 `nofollow/sponsored` | **70 / 70** | **70 / 70（PASS）** | `0` 条遗漏 `rel="nofollow sponsored noopener"` |
| `.htaccess` 尾斜杠 `301` 重定向 | **缺显式规则** | **已写入 `R=301,L`** | [docs/public/.htaccess](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/docs/public/.htaccess) 新增无尾斜杠目录 `301` 跳转规则 |
| 门禁脚本回归校验覆盖 | 基础检查 | **全项通过（0 错）** | [audit-links.ts](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/scripts/audit-links.ts) 与 [audit-quality.ts](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/scripts/audit-quality.ts) 新增空 `<a>`、短 `description` 与可见 FAQ 一致性校验 |

**尚余规划改进（长期内容迭代项）**：
- `31` 家 `/brands/` 与 `25` 家生成评测的高相似 H2 模板骨架去模板化扩充（以及对其余 `102` 页已有 FAQ 改写措辞逐页统一为同源组件渲染）、`/about/*` 与 `/lab/*` 短页增厚及 `26` 页超长 `<title>` 精简，留待后续内容迭代阶段按批次推进。
