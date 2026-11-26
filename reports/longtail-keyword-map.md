# 三级长尾关键词发现与防冲突映射报告（longtail-keyword-map.md）

- **程序化校验结论**：`npm run audit:keywords` 已通过 —— **`171 mapped keywords, 41 topic clusters, 0 cannibalization conflicts, 0 missing assigned URLs`**。
- **关键词数据导出资产（已落盘至 `data/keywords/`）**：
  - [longtail-master.csv](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/data/keywords/longtail-master.csv)（含三级长尾 + 品牌对比 + 31 品牌评测词 + 31 品牌商业词 + 规划队列）
  - [article-keyword-map.json](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/data/keywords/article-keyword-map.json)（完整 4.4 元数据字段映射）
  - [cluster-map.json](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/data/keywords/cluster-map.json)（集群关系与品牌归属映射）
  - [content-priority.csv](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/data/keywords/content-priority.csv)（`P0/P1/P2` 生产队列）

---

## 一、核心关键词意图分流防撞车设计（Stage-3 零重叠规则）

| 词根类型 | 原有冲突风险 | 本轮执行落点隔离规则 | 检验结果 |
|---|---|---|---|
| **品牌名 + 评测 / 测速 / 怎么样 / 靠谱吗** | 以前同时落在 `/brands/<slug>/`，容易与商业套餐页互相挤占 | 全数重定位指向独立评测层 **`/reviews/<slug>/`**（31 家独立完成映射） | 0 重叠 |
| **品牌名 + 套餐 / 价格 / 优惠码 / 官方入口** | 需要高精准购买转化落地页承接 | 全数锁定商业详情页 **`/brands/<slug>/`**（配 `<PlanCards>` 与 `<AffiliateDisclosure>`） | 0 重叠 |
| **两品牌 + 对比（如 光速云 vs 飞猫云）** | 易落入单品牌页里顺带浅比导致长尾词不聚合 | 独立归属 **`/compare/<a-vs-b>/`**（6 篇高刚需组合，双向反连双品牌评测与详情） | 0 重叠 |
| **单点操作 / 报错代码 / 场景长尾问题** | 易与泛科普二级页竞争大词 | 按具体任务独立落地三级子路由（共 26 篇，例如 `/pricing/cheap-airports/under-20-monthly-airports/` 专注真 ≤¥20 月付筛选，不抢 `/pricing/cheap-airports/` 泛便宜大词） | 0 重叠 |

---

## 二、已落地 `32` 篇三级与品牌对比页主关键词明细（26 三级长尾 + 6 对比）

| 类别 | 主关键词（唯一映射） | 目标已上线 URL | 搜索意图（Intent） | 归属集群 | 优先级 |
|---|---|---|---|---|---|
| 推荐三级 | `机场推荐指标` | `/recommend/ranking/airport-selection-metrics/` | Commercial Investigation | 推荐决策与评估指标 | P0 |
| 推荐三级 | `多设备备用机场搭配` | `/recommend/beginner-friendly/dual-redundancy-profile/` | Commercial Investigation | 容灾双备与多端场景 | P0 |
| 价格三级 | `20元以内月付机场` | `/pricing/cheap-airports/under-20-monthly-airports/` | Commercial Investigation | 高性价比月付门槛筛选 | P0 |
| 价格三级 | `机场流量倍率算法` | `/pricing/cost-per-gb/traffic-multiplier-math/` | Informational | 倍率与单位流量成本 | P0 |
| VPN三级 | `企业VPN与代理软件冲突` | `/vpn/vpn-vs-proxy/enterprise-vpn-coexistence/` | Troubleshooting | VPN 与代理共存隔离 | P1 |
| 客户端三级 | `Clash Verge Rev教程` | `/clients/clash-verge-rev/import-subscription-and-tun/` | How-to | 桌面 Mihomo 实战配置 | P0 |
| 客户端三级 | `v2rayN导入订阅` | `/clients/v2rayn/import-and-core-setup/` | How-to | v2rayN 多核协同实操 | P0 |
| 客户端三级 | `Shadowrocket添加订阅` | `/clients/shadowrocket/iphone-setup-and-timeout/` | How-to | iOS 正版安全配置 | P0 |
| 服务三级 | `ChatGPT地区不支持怎么办` | `/services/chatgpt/region-not-supported-fix/` | Troubleshooting | ChatGPT 阻断与分流 | P0 |
| 服务三级 | `Netflix解锁差异` | `/services/netflix/originals-vs-full-unlock/` | Informational | Netflix 风控与漂移 | P1 |
| 线路三级 | `不同运营商机场延迟差异` | `/network/peak-hours/isp-routing-latency-gap/` | Informational | 三网路由与跨省光距 | P0 |
| 线路三级 | `原生IP与专线真伪识别` | `/network/line-authenticity/native-ip-vs-dedicated-line/` | Informational | 线路真伪与出口属性 | P0 |
| 教程三级 | `Clash规则模式与全局模式区别` | `/guides/clash-rules/rule-mode-vs-global-mode/` | How-to | 分流策略与日常规范 | P0 |
| 排障三级 | `节点连上但打不开网页` | `/troubleshooting/node-timeout/connected-but-no-internet/` | Troubleshooting | 假连接与网关排障 | P0 |
| 排障三级 | `订阅返回200但节点为空` | `/troubleshooting/subscription-failed/empty-response-200-ok/` | Troubleshooting | 订阅空包与专属端提示 | P0 |
| 风险三级 | `核实机场官网与区分停服` | `/risk/exit-scam/verify-official-domain-and-status/` | Commercial Investigation | 官网防伪与停服界定 | P0 |
| 价格三级（P1 批二） | `10元机场套餐` | `/pricing/cheap-airports/10-yuan-budget-guide/` | Commercial Investigation | 预算分级选型 | P1 |
| 价格三级（P1 批二） | `一元机场能长期用吗` | `/pricing/one-yuan-airports/long-term-usability-audit/` | Commercial Investigation | 极低价盘经济学与风险 | P1 |
| 价格三级（P1 批二） | `机场优惠码用不了` | `/pricing/monthly-vs-annual/coupon-restrictions-explained/` | Troubleshooting | 优惠码规则与版本冲突 | P1 |
| 客户端三级（P1 批二） | `自研客户端vs第三方订阅` | `/clients/windows/dedicated-app-vs-third-party-clients/` | Comparison | 客户端生态路线抉择 | P1 |
| 客户端三级（P1 批二） | `FlClash与Clash Verge对比` | `/clients/flclash/flclash-vs-clash-verge-rev/` | Comparison | 桌面 Mihomo 客户端选型 | P1 |
| 客户端三级（P1 批二） | `Mihomo和Clash关系` | `/clients/mihomo/mihomo-and-clash-history/` | Informational | 核心架构演进科普 | P1 |
| 服务三级（P1 批二） | `Claude机场连接失败排查` | `/services/claude/connection-failed-and-anti-ban/` | Troubleshooting | Claude 风控自保与分流 | P1 |
| 服务三级（P1 批二） | `Gemini报错Something went wrong` | `/services/gemini/something-went-wrong-fix/` | Troubleshooting | Gemini 地区解锁调优 | P1 |
| VPN三级（P1 批二） | `手机VPN自动断开原因` | `/vpn/mobile-desktop-vpn/mobile-auto-disconnect-fix/` | Troubleshooting | 移动端保活设置 | P1 |
| 线路三级（P1 批二） | `香港节点vs日本节点` | `/network/hong-kong/hk-vs-jp-routing-guide/` | Comparison | 亚太主力落地区域分工 | P1 |
| 品牌对比 | `光速云和飞猫云对比` | `/compare/guangsuyun-vs-feimao/` | Comparison | 品牌横向比较 | P0 |
| 品牌对比 | `光速云和二猫云对比` | `/compare/guangsuyun-vs-ermao/` | Comparison | 品牌横向比较 | P0 |
| 品牌对比 | `光速云和星岛梦对比` | `/compare/guangsuyun-vs-xingdaomeng/` | Comparison | 品牌横向比较 | P0 |
| 品牌对比 | `飞猫云和星岛梦对比` | `/compare/feimao-vs-xingdaomeng/` | Comparison | 品牌横向比较 | P1 |
| 品牌对比 | `无忧链接和飞猫云对比` | `/compare/wuyou-vs-feimao/` | Comparison | 品牌横向比较 | P0 |
| 品牌对比 | `一翻云和唯兔云对比` | `/compare/yifan-vs-weitu/` | Comparison | 品牌横向比较 | P1 |

> *诚实声明*：全站没有外部商业 SEO API 搜索量接入，故 `searchVolume`、`impressions`、`ctr` 等均按严规保存为 `null`（标记 `unverified-no-search-volume`），绝不捏造虚假数字。10 项 P1 长尾词均已随最新一轮上线入库；唯一剩余待写 P2 选题（`/recommend/ranking/pending-brands-audit-queue/`）已在 [article-keyword-map.json](file:///C:/Users/Pro%20User/Desktop/jichangjiance.biz/data/keywords/article-keyword-map.json) 记为 `needs-data`（待实测截图补采后再发布）。
