# 一级专题关键词边界与搜索意图映射报告 (pillar-keyword-map)

生成日期：2026-11-25  
全站词库审计脚本验证：`npm run audit:keywords` → **PASSED（137 mapped keywords, 13 topic clusters, 0 cannibalization conflicts, 0 missing assigned URLs）**

## 一、十大一级专题主关键词与意图隔离矩阵

| 一级专题 URL | 主导核心关键词 | 核心长尾支撑词群 | 搜索意图与漏斗阶段 | Title 主题聚焦 | 互不争夺（防蚕食）边界规则 |
|---|---|---|---|---|---|
| `/recommend/` | 机场推荐、稳定机场推荐 | 靠谱机场、好用的机场、高速机场、低延迟机场、老牌机场、新手机场、备用机场 | **综合比较选型型**（MOFU） | 机场推荐与实测选型决策 (2026) | 只做选型框架、场景对比与客观推荐，不承接单一品牌万字评测与具体单价表格核算 |
| `/pricing/` | 机场价格对比、性价比机场 | 便宜机场、一元机场、一分机场、月付机场、年付机场、不限时机场、大流量机场、每 GB 成本 | **价格与成本决策型**（BOFU） | 机场价格与套餐指南 (2026) | 聚焦收费梯度、年付折算陷阱、优惠码与倍率成本，不与 `/recommend/` 的综合性能推荐混排 |
| `/brands/` | 机场品牌库、机场评测大全 | 31 家机场汇总、品牌官网核实、光速云/飞猫云/无忧链接等索引入口 | **导航检索型**（BOFU） | 机场品牌库与评测目录 (2026) | 承接跨品牌检索与冲突资料总览，具体「品牌名+评测/价格/测速」路由至 `/brands/<slug>/` |
| `/vpn/` | VPN 与加速器、VPN 推荐边界 | 免费 VPN 风险、手机/安卓/Windows VPN、VPN 与代理区别、游戏加速器对比 | **品类边界与科普型**（TOFU/MOFU） | VPN 与加速器 (2026) | 聚焦 VPN / 代理 / 游戏加速器三者机制与设备区分，不越界取代 `/clients/` 具体软件教程 |
| `/clients/` | 代理客户端下载、Clash 客户端 | Clash Verge Rev、Mihomo、v2rayN、v2rayNG、Shadowrocket、sing-box、FlClash、Hiddify、Karing、OpenClash | **工具选择与下载防伪型**（TOFU） | 客户端软件全库 (2026) | 负责 6 大平台选型、内核对比与官方仓库来源校验，导入后具体配置操作导流至 `/guides/` |
| `/services/` | AI 与流媒体解锁、ChatGPT 机场 | Claude 机场、Gemini 机场、Netflix 解锁、YouTube 送中、Disney+、TikTok 节点 | **服务兼容性评估型**（MOFU） | AI 与流媒体兼容检测 (2026) | 聚焦平台风控规则、IP 属性识别与五级解锁结论，传输链路机制由 `/network/` 承接 |
| `/network/` | 机场线路检测、IEPL 与 IPLC | BGP 中转、直连线路、香港/日本/新加坡/台湾/美国节点、线路倍率、晚高峰测速 | **网络技术与性能分析型**（TOFU/MOFU） | 线路与节点检测专题 (2026) | 聚焦物理专线/中转、BDP 吞吐、延迟丢包与地区基准数据，不直接下商业价格购买建议 |
| `/guides/` | 机场订阅教程、Clash 配置入门 | 订阅链接导入、Rule/Global 模式、TUN 模式、Fake-IP DNS、规则分流、测速自查 | **任务导向操作指南型**（HowTo / TOFU） | 使用教程文档中心 (2026) | 提供四大系统配置路线导航与关键概念串联，具体出错症状转交 `/troubleshooting/` |
| `/troubleshooting/` | 机场连接故障、节点超时排查 | 全部节点超时、订阅失败、DNS 错误、TUN 无法启动、速度慢、ChatGPT 403 | **工程诊断排障型**（HowTo / TOFU） | 机场连接故障诊断与排查知识库 (2026) | 严格聚焦 6 步排障定位与日志判读，不混入商业跑路定性（转交 `/risk/`） |
| `/risk/` | 机场跑路判定、机场避坑与替代 | 机场退款纠纷、免费机场风险、年付不限时风险、NekoBox 第三方防伪、替代方案 | **风险控制与迁移决策型**（MOFU） | 机场风险预警与替代选择指南 (2026) | 以证据等级划分界定风险并给出迁移逻辑，故障技术原因首先由 `/troubleshooting/` 排查 |

## 二、Schema 与 GEO/AEO 语义增强对齐表

| 一级专题 | `schemaType` | `FAQPage` 问答数 | 静态语义增强模块 |
|---|---|---|---|
| `/recommend/` | `TechArticle` | 10 题 | 首段 Answer-First + 五大误区提示 + 商业声明组件 + 地区横向对比表 |
| `/pricing/` | `TechArticle` | 10 题 | 5 梯度门槛对比表 + 21 款年付折算表 + 优惠码冲突核验表 + 倍率数学公式 |
| `/brands/` | `CollectionPage` (+`ItemList`) | 10 题 | 全库 31 品牌完整度清单表 + 冲突字段审计表 + 交互检索列表 |
| `/vpn/` | `TechArticle` | 10 题 | VPN / 加密代理 / 游戏加速器底层架构四维表 + UDP NAT 证据对比 |
| `/clients/` | `CollectionPage` | 12 题 | 6 平台 × 23 款软件对照矩阵 + Mihomo/sing-box/Xray 引擎对比 + 官方来源原则 |
| `/services/` | `TechArticle` | 10 题 | 五级可用性定义表 + 15 品牌静态矩阵 + 各 AI/流媒体平台地区风控分析 |
| `/network/` | `TechArticle` (`report`) | 12 题 | `<NetworkDiagram />` + 15 品牌五地区基准引用 + BDP 吞吐公式 + 5 步选点流 |
| `/guides/` | `HowTo` | 12 题 | 新手 5 分钟总流程 + 4 平台路线概览 + Rule/Global/Direct 对比 + 在线延迟测试组件 |
| `/troubleshooting/` | `HowTo` | 12 题 | 11 故障快速跳转索引 + 严格「现象→原因→检查→处理→验证→下一步」流水线 |
| `/risk/` | `TechArticle` | 12 题 | 五类事实证据边界声明 + 临时故障 vs 停服对比表 + 跑路止损与迁移 4 步清单 |
