# 三级长尾文章与对比文章生产报告（article-production-report.md）

- **真实完成数量**：已发布并通过编译的高价值三级文章 **`26` 篇（16 篇首轮 P0 + 10 篇新增 P1）** + 品牌对比文章 **`6` 篇** + `/reviews/` 与 `/compare/` 专栏总览 **`2` 篇**（共 **`34` 篇新增独立文章页**，另升级分离出 **`62` 篇 `/reviews/` + `/brands/` 品牌矩阵页面**）。
- **明确未发布（仅作 Backlog 规划）**：`catalog.ts` 中仅剩 **`1` 项 P2 `needs-data`** 队列选题（`11 家未测试新品牌首轮统一测速建档`）未写入空 Markdown 占位文件，需等待真实实测截图采样。

---

## 一、26 篇已发布三级长尾文章正文实测与结构验收明细（含新增 P1 10 篇）

| # | 已上线 URL | 页面类别 | 正文汉字数 | 结构模式（按意图差异定制） | 信息增量与核实数据支撑 |
|---:|---|---|---:|---|---|
| 1 | `/recommend/ranking/airport-selection-metrics/` | 比较文章 | 2,461 | 比较结论 → 5维权重表 → 延迟/线程/AI拆解 → 分群取舍 → FAQ | 解释 `5Gbps` vs `9Gbps` 不可混算、节点池冗余与倍率取舍 |
| 2 | `/recommend/beginner-friendly/dual-redundancy-profile/` | 价格文章 | 2,176 | 容灾结论 → 双筛选门槛 → 5 家不限时对照 → 客户端不浪费流量法 → FAQ | 光速147 / 星岛梦 / 唯兔 / 二猫 / 一翻真实 ¥99–¥600 数据 |
| 3 | `/pricing/cheap-airports/under-20-monthly-airports/` | 价格文章 | 1,960 | 排雷折算假象 → 全库 ≤¥20 真月付对照表 → 与 ¥25 大厂差异 → 匹配建议 | 精确剔除假月付，比较唯兔/一翻/无忧/极连/二猫/U1S1/暮光/灵猫 |
| 4 | `/pricing/cost-per-gb/traffic-multiplier-math/` | 价格文章 | 1,879 | 倍率公式 → 倍率缩水算账表 → 6 家显式 1x 品牌 → 月耗天数 → FAQ | 严查名义单价 × 倍率；覆盖光速云、星岛梦、唯兔、二猫、无忧、灵猫 |
| 5 | `/vpn/vpn-vs-proxy/enterprise-vpn-coexistence/` | 知识文章 | 1,808 | 虚拟网卡争抢原理 → 三套共存方案对比 → YAML 路由排除写法 → FAQ | 提供 `route-exclude-address` + `fake-ip-filter` + ZeroOmega 隔离法 |
| 6 | `/clients/clash-verge-rev/import-subscription-and-tun/` | 教程文章 | 2,123 | 安全官方源 → 专属端排除 → 四步激活与 Service Mode 开 TUN → 错表 → FAQ | 严守 GitHub 官方仓与 Apple 芯片区分，校准系统时钟 60 秒底线 |
| 7 | `/clients/v2rayn/import-and-core-setup/` | 教程文章 | 1,867 | `With-Core` vs 裸包 → 通用订阅导入 → Xray/sing-box/Mihomo 内核按协议分工 | 说明 7.x 跨三端与 Hy2/Reality 多引擎调度及死端口清理 |
| 8 | `/clients/shadowrocket/iphone-setup-and-timeout/` | 教程文章 | 2,052 | 外区 ID 绝对防锁机底线 → Subscribe 导入 → 锁死「配置 Config」 → URL 测速 | 说明 `NEPacketTunnelProvider` 内存超 50MB 杀进程与防错模式 |
| 9 | `/services/chatgpt/region-not-supported-fix/` | 排障文章 | 1,933 | 症状对照表 → 港仅 APP(HK) 原图实据 → 无痕 + 关安全 DNS 四步修正 → FAQ | 引用光速云 62/70 图展示日/新/美 vs 香港分化 |
| 10 | `/services/netflix/originals-vs-full-unlock/` | 知识文章 | 1,989 | Originals vs 全解锁 vs 跨区漂移表 → 无忧 07-18 vs 光速 70 图对照 → 验真 | 说明台湾识别为 `GB` 与 `同住户验证` 防跳区策略 |
| 11 | `/network/peak-hours/isp-routing-latency-gap/` | 知识文章 | 2,058 | 物理光距原理 → 长沙电信 / 广西移动 / 河北联通 62 节点同测对比 → 四招选线 | 真凭实据对比 20–32ms vs 53–102ms，避免北方用户盲买或盲焦虑 |
| 12 | `/network/line-authenticity/native-ip-vs-dedicated-line/` | 知识文章 | 2,234 | 传输隧道 vs 出口 IP 分层 → 全库混用/5.6元同模自述审计 → 三招自查 | 揭开「原生 IP = 专线」与「2.5G 口宽 = 单人速」误区 |
| 13 | `/guides/clash-rules/rule-mode-vs-global-mode/` | 教程文章 | 1,851 | Rule vs Global vs Direct 流量对比 → 误开全局三大损耗 → GLOBAL 选 Direct 坑 | 教导用 `Connections` 面板一眼看穿国内外实时分流规则链 |
| 14 | `/troubleshooting/node-timeout/connected-but-no-internet/` | 排障文章 | 2,191 | 报错代码表 → 严格 6 步（症状→原因→检查→解决→验证→下一步） | 用 `Connections` 监控零滚动快速切分本地端 vs 服务端 |
| 15 | `/troubleshooting/subscription-failed/empty-response-200-ok/` | 排障文章 | 2,543 | 一秒看返回类型 → 严格 6 步（到期、Base64/YAML、5秒盾 HTML、专属端改版） | 涵盖浏览器裸开链接识别、本地拖 yaml 与禁用野鸡在线转换提示 |
| 16 | `/risk/exit-scam/verify-official-domain-and-status/` | 风险文章 | 2,718 | 五级客观证据准则 → 钓鱼假官网 3 防伪线 → 6 维对照区分维护与跑路 → 止损 | 如实留存云界线/环球梯 URL 缺 `#` 号及 08-09 历史记录提示 |
| 17 | `/pricing/cheap-airports/10-yuan-budget-guide/` | 价格文章 | 1,458 | 账单拆解 → 6 家百元轻量年付全表 → 40–60GB 用量底线 → 三项避坑 | 明确 ¥79–¥99 年付轻包不可退款/禁用券与客户端硬限制 |
| 18 | `/pricing/one-yuan-airports/long-term-usability-audit/` | 风险文章 | 1,454 | 跨境成本硬账 → 五项典型限制 → 同模 Not Tested 警示 → 替代梯度 | 拆解 ¥1 盘 IP 连坐与晚高峰崩盘规律并指路正规入门线 |
| 19 | `/pricing/monthly-vs-annual/coupon-restrictions-explained/` | 价格排障 | 1,205 | 5 大失效原因实盘对照表 → 四步结账自检操作清单 | 完整保留 AMM / Firefly / 隐形人 / 灵猫 / 一翻 / 暮光优惠限制与版本冲突 |
| 20 | `/clients/windows/dedicated-app-vs-third-party-clients/` | 比较文章 | 1,373 | 6 维对比 → 31 家品牌 `thirdPartyClientSupport` 三大阵营分布 → 选型 | 明确区分光速云/一翻云双开放 vs 飞猫/2026-10无忧等纯专属端 |
| 21 | `/clients/flclash/flclash-vs-clash-verge-rev/` | 比较文章 | 1,143 | Flutter vs Tauri 参数对比表 → 交互/JS覆写/跨端与 Linux 场景分化 | 指导新手安卓联动与桌面脚本党精准分工并核验 GitHub 官方源 |
| 22 | `/clients/mihomo/mihomo-and-clash-history/` | 知识文章 | 985 | 三代内核演化时间线 → 停更旧包解析报错与钓鱼站隐患 → 客户端矩阵 | 消除老版 Clash 误导，指引切换 Mihomo / sing-box 现代开源内核 |
| 23 | `/services/claude/connection-failed-and-anti-ban/` | 排障文章 | 1,585 | 站内 Claude 数据边界声明 → 三大风控诱因 → 五步防封与无痕隔离流程 | 禁用 `url-test` 自动跳区并明确 Claude 目前全库属 Vendor/Partial 状态 |
| 24 | `/services/gemini/something-went-wrong-fix/` | 排障文章 | 1,403 | 62 节点红绿实测表 → 四大漏流连坐诱因 → 独立规则集指向新加坡 | 直接引用光速云 62 节点截图（日美标红 vs 新加坡 SG01–10/大马绿灯） |
| 25 | `/vpn/mobile-desktop-vpn/mobile-auto-disconnect-fix/` | 排障文章 | 1,582 | 10 秒顶号排除 → Android 国产 ROM 四步保活 → iOS PacketTunnel 内存红线 | 详解 Doze 电池无限制、卡片加锁与 iOS 精简规则防爆内存机制 |
| 26 | `/network/hong-kong/hk-vs-jp-routing-guide/` | 比较文章 | 1,376 | `10-19` 五大实测对比表 → AI 解锁鸿沟（港限/日新差异）→ 4 组规则模板 | 用 `21–27ms` vs `53–57ms` 实测引导按用途在规则内组合双线 |

---

## 二、未完成待办队列与素材条件（严防编造）

原先 10 项 `P1` 成熟长尾选题**已全部完成写作与编译上线**；目前 `content-priority.csv` 中仅剩 **`1` 项需等待新实测图后动笔的 `P2` 核心报告**：
- `/recommend/ranking/pending-brands-audit-queue/`（`Not Tested 11 家品牌首轮统一测速建档`）：保持 `needs-data` 状态，必须等待真实受控节点采图落盘后再动笔。
