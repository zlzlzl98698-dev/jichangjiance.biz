# 二级专题内链与商业转化边界审计报告（secondary-internal-links.md）

- **全站内链脚本验收**：`npm run audit:links` 执行退出码 `0` —— **`129 HTML pages, 128 sitemap URLs, 0 broken internal links, 0 SEO/canonical/JSON-LD errors`**。
- **内链斜杠与外链合规性**：所有内部路由统一以 `/` 结尾（`docs/.vitepress/dist/` HTML 内渲染链接 100% 验证）；商业推广跳转全部封装在 `<AffiliateDisclosure>` 组件或安全外链规则中并附带 `target="_blank" rel="nofollow sponsored noopener"`，Markdown 正文 `0` 处硬编码联盟链接（由 `npm run audit:brands` 确认）。

---

## 一、四层双向站内内链矩阵设计实现

每篇二级 Topic Hub 均严格贯通四个方向内链，消除了高深度目录孤岛页：

| 专题方向 | 二级页数 | `<main>` 去重站内出链均值 | 上行回流（回一级主柱） | 横向联动（跨专题知识耦合） | 下行转化与证据（品牌页 / 实验室） |
|---|---:|---:|---|---|---|
| `/recommend/` | 5 | 30 | `/recommend/` | ↔ `/pricing/*`（成本验证）、`/network/peak-hours/`（晚高峰过滤）、`/risk/*` | 直链具体品牌档案 `/brands/<slug>/` + 互动 `<ComparisonTable>` + `<AffiliateDisclosure>` |
| `/pricing/` | 5 | 13 | `/pricing/` | ↔ `/recommend/veteran-airports/`、`/risk/annual-and-unlimited-risks/`、`/risk/free-airport-risks/` | 各定价档品牌对应至 `/brands/<slug>/` + 11 家不限时盘点精准导流 |
| `/vpn/` | 5 | 15 | `/vpn/` | ↔ `/clients/*`（TUN/开源实现）、`/guides/tun-mode/`、`/risk/free-airport-risks/`、`/network/*` | 结合无忧 07-18/光速云 08-11 UDP 实测连接品牌档与 `/lab/` |
| `/clients/` | 23 | 11 | `/clients/` + 对应 OS 枢纽 | ↔ `/guides/subscription-import/`、`/troubleshooting/client-and-tun-errors/`、`/risk/subscription-security/` | 6 大系统页嵌 `<ClientCompatibility>` 联动品牌兼容；17 款工具页精确标注支持第三方订阅样本 |
| `/services/` | 7 | 13 | `/services/` | ↔ `/guides/clash-rules/`（分流组）、`/troubleshooting/service-blocked/`、`/network/*` | `streaming-matrix` 挂载 `<ServiceAvailabilityMatrix>`；AI/NF 实测精确导向 `/brands/wuyou/`、`/brands/guangsuyun/` 等 |
| `/network/` | 7 | 23 | `/network/` | ↔ `/services/*`（原生 ≠ 专线切分）、`/guides/network-testing-tools/`、`/recommend/high-speed/` | `hong-kong` / `japan-singapore` / `taiwan-us` 分别挂载区域 `<ComparisonTable>` 导流 31 品牌 |
| `/guides/` | 6 | 9 | `/guides/` | ↔ `/clients/*`（安装）、`/troubleshooting/*`（排障出口）、`/services/ai-testing/` | `report-reading` 挂载 `<LabDiagnosticTool mode="analyzer" />` + 直达 `/lab/reports/` 等 9 个检测室页 |
| `/troubleshooting/` | 7 | 7 | `/troubleshooting/` | ↔ `/guides/*`（回看标准设置）、`/clients/*`、`/risk/exit-scam/`（全红防误判） | 排障最后一步提供「更换高稳主力 / 不限时备用」安全退出路径至 `/risk/alternatives/` 与 `/recommend/ranking/` |
| `/risk/` | 6 | 14 | `/risk/` | ↔ `/pricing/monthly-vs-annual/`、`/pricing/unlimited-traffic/`、`/clients/nekobox/`、`/troubleshooting/*` | `alternatives` 挂载迁移矩阵及 `<AffiliateDisclosure>`；全部风险披露精准锚定相关品牌解释页面 |

---

## 二、典型跨柱导流纠偏案例（避免死胡同与内部互抢）

1. **排障页 → 风控与推荐页的理性出口**：`/troubleshooting/node-timeout/` 明确设定「跨省宽带 + 手机 5G 均失联且官网静默超过多日时，停止折腾本地设置，直接跳往 [机场跑路判定标准](/risk/exit-scam/) 与 [替代迁移指南](/risk/alternatives/)」，防止用户在已停服机场上无休止调配置。
2. **订阅失败页 → 客户端与防伪安全闭环**：`/troubleshooting/subscription-failed/` 在第 3 步检查出「专属客户端切版」或「在线转换泄密」风险后，主动导流到 `/guides/subscription-import/`、`/risk/subscription-security/` 及内置多格式转换客户端 `/clients/karing/`、`/clients/hiddify/`。
3. **价格页 ↔ 推荐页双向拆账分工**：`/recommend/veteran-airports/` 用公式声明综合价值与稳定性边界，在具体倍率计算和单 GB 单价核算环节把流量导往 `/pricing/cost-per-gb/` 与 `/pricing/unlimited-traffic/`，避免同一站点出现两篇一模一样的价格盘点。
4. **品牌独立性与商业首位合规展示**：全站所有提及首要商业合作方「光速云」的位置均保持完整披露限制（如明确告知特殊商品/99/147 套餐不支持退款或不打折、资料中 59GB vs 69GB 口径冲突等），并在推荐页和迁移页挂载 `<AffiliateDisclosure brandSlug="guangsuyun" />`。
