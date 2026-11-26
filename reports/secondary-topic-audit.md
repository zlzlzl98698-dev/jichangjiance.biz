# 二级专题深度审计报告（secondary-topic-audit.md）

- **审计基准时间**：`2026-11-25`
- **构建产物校验**：`npm run verify` 退出码 `0`（`129 HTML pages`、`128 sitemap URLs`、`0 broken internal links`、`0 SEO/canonical/JSON-LD errors`）
- **纳管二级页面总数**：`71` 个独立真实 URL（覆盖除品牌档案直属二级外全部 `9` 大柱状主题；`/brands/` 以 `31` 家品牌独立评测页承担二级深度节点角色）
- **HTML 粗体残余检测**：`docs/.vitepress/dist/**/index.html` `<main>` 正文区扫描结果 `0` 处字面 `**` 漏译、`0` 处 `<strong>` 标签失衡

---

## 一、九大专题板块（及品牌协同边界）二级升级总览

| 一级柱状专题 | 现有二级页面数 | 升级后二级总数 | 中文正文总字数 | 单页平均中文字数 | FAQ 条目总数 | `FAQPage` JSON-LD 覆盖 | 核心交互/披露组件挂载 |
|---|---:|---:|---:|---:|---:|---|---|
| `/recommend/`（机场推荐） | 5 | 5 | 14,026 | 2,805 | 36 | 5 / 5 (100%) | `ComparisonTable`, `AffiliateDisclosure`, `RelatedDocuments` |
| `/pricing/`（价格与套餐） | 5 | 5 | 11,965 | 2,393 | 34 | 5 / 5 (100%) | `AffiliateDisclosure`, `RelatedDocuments` |
| `/vpn/`（VPN 与加速器） | 5 | 5 | 11,545 | 2,309 | 30 | 5 / 5 (100%) | `RelatedDocuments` |
| `/clients/`（客户端软件） | 23 | 23 | 33,570 | 1,460 | 127 | 23 / 23 (100%) | `ClientCompatibility`, `RelatedDocuments` |
| `/services/`（AI 与流媒体） | 7 | 7 | 14,300 | 2,043 | 42 | 7 / 7 (100%) | `ServiceAvailabilityMatrix`, `RelatedDocuments` |
| `/network/`（线路与节点） | 7 | 7 | 12,628 | 1,804 | 35 | 7 / 7 (100%) | `ComparisonTable`, `RelatedDocuments` |
| `/guides/`（使用教程） | 6 | 6 | 11,445 | 1,908 | 35 | 6 / 6 (100%) | `LabDiagnosticTool`, `RelatedDocuments` |
| `/troubleshooting/`（故障排查） | 7 | 7 | 14,242 | 2,035 | 35 | 7 / 7 (100%) | `RelatedDocuments` |
| `/risk/`（风险与替代） | 6 | 6 | 13,143 | 2,190 | 30 | 6 / 6 (100%) | `AffiliateDisclosure`, `RelatedDocuments` |
| **合计（非品牌二级）** | **71** | **71** | **136,864** | **1,928** | **404** | **71 / 71 (100%)** | 全站统一 `<RelatedDocuments />` 闭环 |

> 说明：遵照「同意图复用既有 URL、严禁为了凑数制造关键词蚕食和空页」原则，全站已有 `71` 个二级 URL 完整承接规划矩阵中的真实搜索需求；未在没有成稿正文的情况下新增空页面污染 `Sitemap`。`/brands/` 柱的二级深度由 `31` 个独立建档品牌页承接，本次未修改 `data/brands/` 与 `/brands/<slug>/`。

---

## 二、71 个二级专题页面逐页指标明细表

| 所属专题 | 二级页面 URL | 中文字数 | 非空白总字符 | H2 | H3 | FAQ 数 | `FAQPage` LD | `<main>` 去重站内出链数 | `<main>` `**` 漏译 |
|---|---|---:|---:|---:|---:|---:|---|---:|---:|
| `/recommend/` | `/recommend/beginner-friendly/` | 2,752 | 6,138 | 7 | 0 | 7 | Yes | 29 | 0 |
| `/recommend/` | `/recommend/high-speed/` | 2,461 | 5,668 | 7 | 0 | 7 | Yes | 36 | 0 |
| `/recommend/` | `/recommend/ranking/` | 2,934 | 6,814 | 7 | 4 | 8 | Yes | 40 | 0 |
| `/recommend/` | `/recommend/stable-airports/` | 3,177 | 6,050 | 7 | 5 | 7 | Yes | 24 | 0 |
| `/recommend/` | `/recommend/veteran-airports/` | 2,702 | 5,847 | 7 | 3 | 7 | Yes | 19 | 0 |
| `/pricing/` | `/pricing/cheap-airports/` | 2,279 | 5,342 | 6 | 0 | 7 | Yes | 20 | 0 |
| `/pricing/` | `/pricing/cost-per-gb/` | 2,443 | 5,399 | 7 | 1 | 7 | Yes | 13 | 0 |
| `/pricing/` | `/pricing/monthly-vs-annual/` | 2,425 | 4,250 | 7 | 2 | 7 | Yes | 5 | 0 |
| `/pricing/` | `/pricing/one-yuan-airports/` | 2,533 | 4,152 | 7 | 0 | 6 | Yes | 9 | 0 |
| `/pricing/` | `/pricing/unlimited-traffic/` | 2,285 | 5,014 | 6 | 0 | 7 | Yes | 20 | 0 |
| `/vpn/` | `/vpn/free-vpn/` | 2,452 | 4,423 | 7 | 0 | 6 | Yes | 18 | 0 |
| `/vpn/` | `/vpn/game-accelerators/` | 2,207 | 4,300 | 7 | 0 | 6 | Yes | 10 | 0 |
| `/vpn/` | `/vpn/mobile-desktop-vpn/` | 1,991 | 4,767 | 6 | 2 | 6 | Yes | 24 | 0 |
| `/vpn/` | `/vpn/vpn-reviews/` | 2,440 | 4,287 | 6 | 2 | 6 | Yes | 13 | 0 |
| `/vpn/` | `/vpn/vpn-vs-proxy/` | 2,455 | 4,544 | 7 | 2 | 6 | Yes | 9 | 0 |
| `/clients/` | `/clients/android/` | 1,886 | 4,259 | 6 | 0 | 6 | Yes | 11 | 0 |
| `/clients/` | `/clients/clash-mi/` | 1,002 | 2,692 | 5 | 0 | 5 | Yes | 9 | 0 |
| `/clients/` | `/clients/clash-nyanpasu/` | 1,017 | 2,490 | 5 | 0 | 5 | Yes | 6 | 0 |
| `/clients/` | `/clients/clash-verge-rev/` | 1,840 | 4,370 | 6 | 4 | 6 | Yes | 17 | 0 |
| `/clients/` | `/clients/flclash/` | 910 | 2,447 | 5 | 0 | 5 | Yes | 7 | 0 |
| `/clients/` | `/clients/hiddify/` | 1,053 | 2,390 | 5 | 0 | 5 | Yes | 4 | 0 |
| `/clients/` | `/clients/ios/` | 1,824 | 4,588 | 6 | 1 | 6 | Yes | 19 | 0 |
| `/clients/` | `/clients/karing/` | 1,255 | 2,650 | 5 | 2 | 5 | Yes | 8 | 0 |
| `/clients/` | `/clients/linux/` | 1,705 | 4,611 | 5 | 3 | 6 | Yes | 18 | 0 |
| `/clients/` | `/clients/macos/` | 1,762 | 4,882 | 6 | 3 | 6 | Yes | 19 | 0 |
| `/clients/` | `/clients/mihomo/` | 1,591 | 4,236 | 6 | 4 | 6 | Yes | 13 | 0 |
| `/clients/` | `/clients/nekobox/` | 1,862 | 3,986 | 6 | 0 | 5 | Yes | 8 | 0 |
| `/clients/` | `/clients/openclash/` | 1,099 | 2,557 | 4 | 0 | 5 | Yes | 5 | 0 |
| `/clients/` | `/clients/openwrt/` | 1,886 | 4,549 | 6 | 0 | 6 | Yes | 12 | 0 |
| `/clients/` | `/clients/passwall2/` | 1,145 | 2,731 | 5 | 0 | 5 | Yes | 4 | 0 |
| `/clients/` | `/clients/quantumult-x/` | 992 | 2,214 | 4 | 0 | 5 | Yes | 6 | 0 |
| `/clients/` | `/clients/shadowrocket/` | 1,842 | 4,017 | 6 | 4 | 6 | Yes | 16 | 0 |
| `/clients/` | `/clients/sing-box/` | 1,879 | 4,449 | 6 | 0 | 6 | Yes | 7 | 0 |
| `/clients/` | `/clients/stash/` | 795 | 2,177 | 4 | 0 | 5 | Yes | 8 | 0 |
| `/clients/` | `/clients/surge/` | 1,038 | 2,370 | 4 | 0 | 5 | Yes | 6 | 0 |
| `/clients/` | `/clients/v2rayn/` | 1,720 | 3,876 | 7 | 0 | 6 | Yes | 6 | 0 |
| `/clients/` | `/clients/v2rayng/` | 1,785 | 3,809 | 6 | 4 | 6 | Yes | 10 | 0 |
| `/clients/` | `/clients/windows/` | 1,682 | 4,443 | 6 | 0 | 6 | Yes | 24 | 0 |
| `/services/` | `/services/ai-testing/` | 2,303 | 4,594 | 6 | 5 | 6 | Yes | 12 | 0 |
| `/services/` | `/services/chatgpt/` | 2,093 | 4,219 | 7 | 0 | 6 | Yes | 9 | 0 |
| `/services/` | `/services/claude/` | 2,103 | 4,206 | 6 | 4 | 6 | Yes | 19 | 0 |
| `/services/` | `/services/gemini/` | 1,876 | 3,753 | 6 | 0 | 6 | Yes | 10 | 0 |
| `/services/` | `/services/netflix/` | 2,019 | 3,913 | 6 | 0 | 6 | Yes | 10 | 0 |
| `/services/` | `/services/streaming-matrix/` | 1,875 | 3,336 | 7 | 0 | 6 | Yes | 21 | 0 |
| `/services/` | `/services/youtube/` | 2,031 | 4,034 | 7 | 0 | 6 | Yes | 8 | 0 |
| `/network/` | `/network/hong-kong/` | 1,605 | 3,441 | 6 | 0 | 5 | Yes | 37 | 0 |
| `/network/` | `/network/iepl-vs-iplc/` | 1,878 | 3,247 | 6 | 0 | 5 | Yes | 6 | 0 |
| `/network/` | `/network/japan-singapore/` | 1,490 | 3,000 | 6 | 0 | 5 | Yes | 38 | 0 |
| `/network/` | `/network/line-authenticity/` | 1,929 | 3,262 | 6 | 0 | 5 | Yes | 12 | 0 |
| `/network/peak-hours/` | `/network/peak-hours/` | 1,907 | 4,331 | 6 | 3 | 5 | Yes | 25 | 0 |
| `/network/` | `/network/taiwan-us/` | 1,970 | 3,486 | 6 | 0 | 5 | Yes | 38 | 0 |
| `/network/` | `/network/transit-vs-direct/` | 1,849 | 3,107 | 6 | 0 | 5 | Yes | 6 | 0 |
| `/guides/` | `/guides/clash-rules/` | 1,934 | 3,996 | 6 | 0 | 6 | Yes | 8 | 0 |
| `/guides/` | `/guides/dns-and-ip-check/` | 1,922 | 3,886 | 7 | 0 | 5 | Yes | 6 | 0 |
| `/guides/` | `/guides/network-testing-tools/` | 2,073 | 3,857 | 6 | 4 | 6 | Yes | 7 | 0 |
| `/guides/` | `/guides/report-reading/` | 1,920 | 3,729 | 6 | 1 | 6 | Yes | 6 | 0 |
| `/guides/` | `/guides/subscription-import/` | 1,751 | 3,865 | 6 | 0 | 6 | Yes | 20 | 0 |
| `/guides/` | `/guides/tun-mode/` | 1,845 | 4,102 | 6 | 0 | 6 | Yes | 6 | 0 |
| `/troubleshooting/` | `/troubleshooting/client-and-tun-errors/` | 2,073 | 4,278 | 5 | 6 | 5 | Yes | 7 | 0 |
| `/troubleshooting/` | `/troubleshooting/dns-errors/` | 1,813 | 3,840 | 5 | 6 | 5 | Yes | 5 | 0 |
| `/troubleshooting/` | `/troubleshooting/node-timeout/` | 1,911 | 3,638 | 5 | 6 | 5 | Yes | 9 | 0 |
| `/troubleshooting/` | `/troubleshooting/packet-loss-disconnect/` | 2,197 | 3,825 | 5 | 6 | 5 | Yes | 6 | 0 |
| `/troubleshooting/` | `/troubleshooting/service-blocked/` | 2,220 | 4,336 | 5 | 6 | 5 | Yes | 8 | 0 |
| `/troubleshooting/` | `/troubleshooting/slow-speed-high-latency/` | 2,022 | 3,802 | 5 | 6 | 5 | Yes | 8 | 0 |
| `/troubleshooting/` | `/troubleshooting/subscription-failed/` | 2,006 | 3,615 | 5 | 6 | 5 | Yes | 7 | 0 |
| `/risk/` | `/risk/alternatives/` | 1,854 | 3,446 | 4 | 5 | 5 | Yes | 27 | 0 |
| `/risk/` | `/risk/annual-and-unlimited-risks/` | 2,043 | 3,061 | 4 | 8 | 5 | Yes | 10 | 0 |
| `/risk/` | `/risk/avoid-pitfalls/` | 2,323 | 3,641 | 4 | 8 | 5 | Yes | 11 | 0 |
| `/risk/` | `/risk/exit-scam/` | 2,721 | 3,997 | 5 | 5 | 5 | Yes | 10 | 0 |
| `/risk/` | `/risk/free-airport-risks/` | 2,220 | 3,667 | 6 | 5 | 5 | Yes | 10 | 0 |
| `/risk/` | `/risk/subscription-security/` | 1,982 | 3,505 | 5 | 5 | 5 | Yes | 14 | 0 |
