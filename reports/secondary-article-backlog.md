# 三级延伸文章待办规划表（secondary-article-backlog.md）

> **重要状态声明**：以下规划表中的 `36` 篇三级子主题均为**待新建规划（Planned Backlog）**；在完成实测数据收集或正式正文撰写并经 `npm run verify` 验证前，**全部禁止预先写入 `Sitemap` 或提前铺设死链接**。

| 优先级 | 建议文章标题 | 建议目标 URL（待建） | 目标主关键词 | 搜索意图 | 目标读者 | 数据/素材要求 |
|---|---|---|---|---|---|---|
| **P0** | 机场测速图怎么看：MiaoKo 9Gbps vs MAI-TEST-BOT 5Gbps 参数差异全解 | `/guides/network-testing-tools/miaoko-vs-maitestbot/` | 机场测速图怎么看 | 信息与工具理解 | 新手与评测读者 | 已有 `tests.ts` 数据，可直接使用 |
| **P0** | 为什么不同省份测速光速云差了 60ms？电信/联通/移动三网物理光距对照 | `/network/peak-hours/isp-routing-latency-gap/` | 三网延迟差异 | 诊断与选型 | 跨省及北方用户 | 已有 `光速云 MiaoKo 62节点` 三网图 |
| **P0** | ChatGPT 与 Claude 防封节点设定：固定高净地区+禁自动故障切换教程 | `/services/claude/anti-ban-routing-rules/` | Claude 机场防封 | 实操分流教程 | AI 高频付费用户 | 基于 `services/claude` 规则逻辑 |
| **P0** | Clash Verge Rev 开启 TUN 模式失败？Service Mode 安装与端口冲突排错 | `/troubleshooting/client-and-tun-errors/clash-verge-service-mode/` | Clash TUN模式失败 | 故障排除 HowTo | Windows/Mac 用户 | 可直接依据客户端资料撰写 |
| **P0** | 机场「仅官方专属客户端」和标准 Clash 订阅怎么选？适用边界与风险对比 | `/risk/subscription-security/exclusive-vs-open-subscription/` | 专属客户端机场区别 | 购买决策对比 | 新手与软路由用户 | 已有 31 品牌生态分类表支撑 |
| **P0** | 2026 不限时机场流量包单价实测账单：11 家已核实方案每 GB 对比 | `/pricing/unlimited-traffic/11-brands-price-audit/` | 不限时机场对比 | 价格对比与转化 | 备用及低频用户 | 已有 `pricing` 完整价格数据 |
| **P0** | 外区 Apple ID 注册与安全登录规范：为什么只能登 App Store 不能登 iCloud | `/clients/ios/overseas-apple-id-safety/` | 外区Apple ID安全 | 客户端安全教程 | iOS/iPadOS 新手 | 已有安全规范文档支撑 |
| **P0** | 订阅链接被墙报 `Failed to fetch` 与 Cloudflare 盾拦住时的 4 种拉取救场法 | `/troubleshooting/subscription-failed/cloudflare-and-proxy-update/` | 订阅更新失败 | 故障抢救 HowTo | 全部通用客户端用户 | 已有排障步骤逻辑支撑 |
| **P0** | Chrome/Edge「使用安全 DNS」为什么会导致 Clash Fake-IP 分流失效与断网 | `/troubleshooting/dns-errors/browser-secure-dns-conflict/` | Clash DNS错误 | 故障排除 HowTo | Windows/macOS 浏览器用户 | 已有 DNS 技术文档支撑 |
| **P0** | NekoBox Google Play 第三方接管警示详解：如何核验 GitHub 官方源及替代迁移 | `/clients/nekobox/google-play-warning-migration/` | NekoBox安全性 | 安全预警与迁移 | Android 用户 | 已有 `data/clients/clients.ts` 警示 |
| **P1** | `YT 送中` 与 TikTok `ALISG` 实测标签是什么意思？节点跨区识别成因与对策 | `/services/streaming-matrix/yt-cn-and-tiktok-alisg/` | YouTube送中与TikTok ALISG | 现象解释与排查 | 流媒体及短视频用户 | 已有 `07-18` 与 `光速云 70 节点` 原图 |
| **P1** | 为什么香港节点跑 500Mbps，同一家美国节点测试表却只有 20Mbps？TCP BDP 原理解析 | `/network/taiwan-us/transpacific-bdp-physics/` | 美国节点速度慢 | 网络知识科普 | 跨区视频与 AI 用户 | 已有 `2026-10-19` 15 品牌五区数据 |
| **P1** | 机场 1x / 2x / 3x 流量倍率隐性损耗计算器与真实每 GB 成本清单 | `/pricing/cost-per-gb/traffic-multiplier-math/` | 机场流量倍率怎么算 | 算账与防坑 | 全部买套餐用户 | 已有 `1x` 显式品牌与高档价格数据 |
| **P1** | 年付折算 5.6 元与真实月付 15 元差在哪？九倍试错风险杠杆数学分析 | `/pricing/monthly-vs-annual/annual-vs-monthly-risk-math/` | 月付还是年付 | 购买周期决策 | 新人及预算型买家 | 已有 `pricing` & `brands` 价格记录 |
| **P1** | OpenWrt 24.10 fw4 环境下 Nikki、OpenClash 与 PassWall2 软路由架构选择 | `/clients/openwrt/openwrt-24-10-plugin-choice/` | OpenWrt科学插件对比 | 技术选型教程 | 软路由与家庭网关用户 | 已有 `clients` 内核与防火墙分析 |
| **P1** | 手机把 VPN 和 Clash 放后台锁屏就断网？Android Doze 与电池白名单完整设置 | `/clients/android/background-battery-whitelist/` | 安卓VPN后台断网 | 移动端教程 | Android 手机用户 | 可直接按系统版本整理 |
| **P1** | Clash `Fake-IP` vs `Redir-Host`：NAS 内网穿透、Docker 与局域网访问怎么选 | `/guides/dns-and-ip-check/fake-ip-vs-redir-host/` | Fake-IP和Redir-Host区别 | 进阶配置教程 | 开发者与 NAS 用户 | 已有 DNS 与 TUN 技术体系支撑 |
| **P1** | Shadowrocket vs Clash Mi vs Karing vs Stash：2026 iPhone 四大主流端实测横向对比 | `/clients/ios/shadowrocket-vs-karing-clashmi-stash/` | iOS代理软件对比 | 客户端选型 | iPhone / iPad 用户 | 已有 4 款工具真实来源与协议数据 |
| **P1** | 机场跑路交叉核验模版：如何用 5G 网络 + DNS 解析 + 官方频道时间戳排误判 | `/risk/exit-scam/4-step-verification-checklist/` | 怎么判断机场跑路 | 风控方法论 | 怀疑断流的用户 | 已有 `risks.ts` 四重标准支撑 |
| **P1** | 免费机场配置文件审计：手把手检查 `allowInsecure: true` 与系统异常 CA 根证书 | `/risk/free-airport-risks/check-allowinsecure-and-root-ca/` | 免费机场危险配置 | 安全自查 HowTo | 曾用免费源的用户 | 已有安全检查操作清单 |
| **P1** | 传统 VPN（WireGuard/OpenVPN）遇上企业内网 Cisco/EasyConnect 怎么路由隔离 | `/vpn/vpn-vs-proxy/enterprise-vpn-coexistence/` | 公司VPN与代理冲突 | 办公网络排障 | 远程办公与开发工程师 | 已有 L3/TUN 冲突原理文档 |
| **P1** | Linux 无界面服务器（Ubuntu/Debian）使用 v2rayA Web 后台与 Docker 代理环境变量配置 | `/clients/linux/headless-server-v2raya-docker/` | Linux终端和Docker代理 | 服务器开发教程 | 运维与 AI 开发者 | 已有 Linux 客户端与变量教程 |
| **P1** | 主力机场与不限时备用机场双配置文件策略：Mihomo 一键手动故障切换组写法 | `/recommend/beginner-friendly/dual-redundancy-profile/` | 备用机场双线切换 | 容灾实战教程 | 远程办公与重度用户 | 已有双支持/不限时品牌清单 |
| **P1** | 优惠码冲突与品牌价格差异怎么看（以光速云 59GB vs 69GB、AMM 适用门槛为例） | `/risk/avoid-pitfalls/reading-brand-discrepancies/` | 机场优惠码用不了 | 购买避坑指南 | 比价选购中的用户 | 已有 18 家资料冲突审计证据 |
| **P2** | 机场节点晚高峰 20:00–23:00 连续 7 日延迟抖动（P50/P95）个人本地监测模板 | `/network/peak-hours/7-day-local-monitoring-log/` | 晚高峰稳定度测试 | 检测记录方法 | 实验室深度用户 | 需补充真实连续跟踪采样脚本 |
| **P2** | IEPL 物理专线与 BGP 公网中转多省份真实丢包对照压测（待多省晚高峰补采） | `/network/iepl-vs-iplc/provincial-packet-loss-benchmark/` | IEPL稳定性测试 | 实证对比报告 | 专业网络关注者 | **缺实测素材**：需补多省晚高峰复测图 |
| **P2** | 全品牌 Claude & Gemini 自动化节点可用性脚本复测报告（当前为 Vendor 数据） | `/services/ai-testing/all-brands-ai-batch-audit/` | Claude节点测试报告 | 数据填充与榜单 | AI 生产力刚需用户 | **缺实测素材**：当前库内缺批量 Claude 脚本截图 |
| **P2** | 部分 2025/2026 未测新品牌（Not Tested 组 11 家）首轮标准统一环境补测归档 | `/recommend/ranking/pending-11-brands-first-test/` | 未测试机场补测 | 补全数据库证据 | 全站用户 | **缺实测素材**：需统一测试环境采集原图 |
| **P2** | Mihomo（Clash.Meta）高阶覆写脚本（JavaScript Parser）自动为多机场订阅注入标准分流组 | `/guides/clash-rules/mihomo-override-script/` | Clash覆写规则教程 | 高级玩家教程 | 程序员与高阶玩家 | 可直接依据 Mihomo 规范编写 |
| **P2** | 游戏主机（PS5 / Switch / Xbox）经由 PC 局域网 TUN 或 OpenWrt 实现 FullCone NAT 实战 | `/vpn/game-accelerators/console-nat-fullcone-setup/` | 主机游戏代理NAT类型 | 垂直场景指南 | 主机游戏玩家 | 可依据客户端及 UDP 特性编写 |
| **P2** | Netflix 家庭共享同户验证异常（IP 变动触发地区提示）下的固定落地节点绑定攻略 | `/services/netflix/household-verification-fix/` | Netflix同户IP验证 | 流媒体故障修复 | 合租及家庭影音用户 | 可结合固定节点组规则整理 |
| **P2** | 公开在线「订阅转换网站」工作原理与私有部署 Docker Sub-Store 安全替代方案 | `/risk/subscription-security/self-hosted-sub-store/` | 订阅转换安全 | 隐私安全实战 | 重视防泄漏多端用户 | 可基于 Docker Sub-Store 整理 |
| **P2** | Hysteria2（QUIC/UDP）在晚高峰国内部分省市移动/电信 QoS 限速环境下的降级对比测试 | `/troubleshooting/packet-loss-disconnect/hysteria2-udp-qos/` | Hysteria2断流限速 | 协议深度排障 | 移动端与晚高峰卡顿用户 | **部分缺素材**：需补充同源对比记录 |
| **P2** | 2025–2026 老机场转手或切换纯专属端后，原有 Clash 规则如何迁移至新开放生态品牌 | `/risk/alternatives/migrating-from-exclusive-app/` | 替换专属客户端机场 | 迁移实战手册 | 老品牌迁移期用户 | 已有 `/risk/alternatives/` 框架 |
| **P2** | 商用加密 VPN（Nord/Express/Proton）与现代机场方案在不同国家/合规出差场景决策树 | `/vpn/vpn-reviews/commercial-vpn-outbound-travel/` | 商业VPN适用场景 | 跨国差旅决策 | 出海企业及差旅人士 | 保持不伪造商测前提下整理选型 |
| **P2** | Clash Verge Rev / v2rayN 官方发布安装包 `SHA256` 校验码核对防伪标准动作手册 | `/clients/windows/verify-installer-sha256/` | 代理客户端防病毒校验 | 安全工程习惯 | Windows / macOS 用户 | 已有 GitHub 官方仓来源表支撑 |
