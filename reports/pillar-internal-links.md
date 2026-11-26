# 一级专题内部链接矩阵与连通性审计报告 (pillar-internal-links)

生成日期：2026-11-25  
全站死链静态核查脚本结果：`npm run audit:links` → **PASSED（129 HTML pages, 128 sitemap URLs, 0 broken internal links, 0 SEO/canonical/JSON-LD errors）**

## 一、十大一级专题内部链接量化统计

以下数据由 `docs/<pillar>/index.md` 正文及 `<RelatedDocuments />` 绑定链接精确扫描统计所得（所有链接统一使用带末尾 `/` 的标准相对绝对路径并对应真实存在目录页面）：

| 一级专题 | 正文总内链调用数 | 去重后唯一目标路径数 | 二级子专题全覆盖情况 | 核心跨专题关联枢纽 |
|---|---:|---:|---|---|
| `/recommend/` | 104 | 46 | 5/5 二级页全覆盖 | 链接 `/brands/<slug>/` 24 家样本、`/pricing/`、`/network/`、`/services/`、`/clients/`、`/lab/reports/` |
| `/pricing/` | 82 | 43 | 5/5 二级页全覆盖 | 链接 `/brands/<slug>/` 25 家样本、`/clients/` 免费/付费对比、`/risk/annual-and-unlimited-risks/`、`/recommend/` |
| `/brands/` | 82 | 40 | 直链全部 31 个独立品牌详情页 | 链接全部 31 个 `/brands/<slug>/` + `/lab/reports/` + `/about/corrections/` + `/clients/` + `/risk/alternatives/` |
| `/vpn/` | 31 | 27 | 4/4 二级页全覆盖 | 链接 10 款跨平台核心客户端详情、6 家样本品牌、`/guides/tun-mode/`、`/lab/`、`/recommend/` |
| `/clients/` | 113 | 40 | 6 个平台页 + 主要通用端详情全覆盖 | 覆盖 `/clients/windows..openwrt/`、14 个具体软件与内核页、`/brands/`、`/guides/`、`/troubleshooting/` |
| `/services/` | 19 | 12 | 7/7 二级页全覆盖 | 链接 `/services/chatgpt..streaming-matrix/`、`/lab/ip-quality/`、`/lab/dns/` 及代表性实测品牌页 |
| `/network/` | 43 | 31 | 7/7 二级页全覆盖 | 链接 `/network/iepl-vs-iplc..taiwan-us/`、`/lab/reports/`、`/lab/packet-loss/`、`/lab/jitter/`、`/services/`、`/pricing/cost-per-gb/` |
| `/guides/` | 52 | 29 | 6/6 二级页全覆盖 | 链接全部 6 篇 `/guides/*/` 实操文档、13 款常用客户端入口及 5 篇 `/troubleshooting/*/` 对应排查入口 |
| `/troubleshooting/` | 29 | 14 | 7/7 二级页全覆盖 | 链接全部 7 篇 `/troubleshooting/*/` 手册、`/guides/` 配置基准、`/lab/` 采样探测与 `/risk/` 运营判断 |
| `/risk/` | 25 | 16 | 6/6 二级页全覆盖 | 链接全部 6 篇 `/risk/*/` 指南、`/troubleshooting/`、`/brands/`、`/lab/reports/`、`/pricing/`、`/about/corrections/` |

## 二、核心闭环导流链路核验

1. **商业入口与客观验证闭环**：`/recommend/` 与 `/pricing/` 在商业筛选后均双向导出至 `/brands/<slug>/` 独立万字/深度评测页以及 `/lab/reports/` 原始抓图与基准静态表，杜绝脱离证据的单向导购。
2. **品牌总库零孤岛**：`/brands/` 通过目录列表与冲突审计表把 31 家品牌全部接入点击路径，并反向关联 `/clients/`（核实专属端 vs 通用端）与 `/risk/alternatives/`（替代衔接）。
3. **技术科普 → 教程配置 → 故障诊断 → 风险预警 四联闭环**：
   - `/network/`（线路与延迟原理） ↔ `/services/`（AI/流媒体 IP 质量） ↔ `/lab/`（在线探测与原始报告）；
   - `/clients/`（软件选择与安全源） → `/guides/`（订阅导入、TUN、DNS 配置） → `/troubleshooting/`（6 步排障） → `/risk/`（多方验证确认停服后再安全替代迁移）。
4. **合规转介控制**：全站无一处 Markdown 文件中硬编码联盟推广链接（`npm run audit:brands` 实测 `0 hardcoded affiliate URLs in Markdown`），商业推广出口全部统一走 `<AffiliateDisclosure />` / `BrandCard` + `data/links.ts`（带 `target="_blank" rel="nofollow sponsored noopener"`）。
