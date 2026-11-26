# 二级向三级主题集群规划表（secondary-topic-clusters.md）

为避免在当前阶段制造海量空白网页污染收录和 `Sitemap`，本站点严格遵循**「三级主题先做集群规划与大纲落地、正文成熟后再按需发布入库」**规范。各二级核心专题均已规划 `2–4` 个高度聚焦的三级子文章方向（总计 `45` 个候选聚类节点），当前全部保存在规划清单而不生成空白 `.md` 路由文件。

---

## 一、九大内容板块三级主题集群拓扑图

### 1. `/recommend/` 机场推荐三级集群（5 组）
- **排行与榜单方法论 (`/recommend/ranking/`)**
  - Cluster R1：*MiaoKo 9Gbps vs MAI-TEST-BOT 5Gbps 测试结果横评换算标准*
  - Cluster R2：*31 家品牌中 16 家有图 vs 15 家缺失/历史品牌的选型风控规则*
- **稳健与老牌选择 (`/recommend/stable-airports/` & `/recommend/veteran-airports/`)**
  - Cluster R3：*2020–2023 老牌（光速云、星岛梦、飞猫云、唯兔云等）三年存续对比*
  - Cluster R4：*同地区节点池数量阈值与防单点超时实操*
- **新手与备用容灾 (`/recommend/beginner-friendly/`)**
  - Cluster R5：*90/10 主力月付 + 永久不限时双冗余组合预算配比表*

### 2. `/pricing/` 价格与套餐三级集群（4 组）
- **极低价与算账逻辑 (`/pricing/cheap-airports/` & `/pricing/one-yuan-airports/`)**
  - Cluster P1：*¥67–¥99 轻量年付折算价 vs ¥15–¥20 灵活月付风险收益对比*
  - Cluster P2：*低价同模机场特征识别与 1 元超低价盘带宽成本测算*
- **不限时与倍率算账 (`/pricing/unlimited-traffic/` & `/pricing/cost-per-gb/`)**
  - Cluster P3：*11 家已核实不限时流量包每 GB 单价梯队实测核算（¥0.60–¥1.46/GB）*
  - Cluster P4：*高倍率节点（2x/3x/5x）如何隐性稀释名义套餐流量？*

### 3. `/vpn/` VPN 与加速器三级集群（4 组）
- **架构与选型对比 (`/vpn/vpn-vs-proxy/` & `/vpn/vpn-reviews/`)**
  - Cluster V1：*WireGuard/OpenVPN 与 VLESS-Reality/Trojan 在高干扰网络环境抗阻断对比*
  - Cluster V2：*全平台桌面与移动端 TUN 模式下的公司内网 VPN 共存分流路由*
- **免费风险与游戏 UDP (`/vpn/free-vpn/` & `/vpn/game-accelerators/`)**
  - Cluster V3：*免费 VPN「住宅带宽转售（Bandwidth Sharing）SDK」隐私危害分析*
  - Cluster V4：*主机与 PC 游戏代理 UDP NAT 类型（FullCone vs Symmetric）实测影响*

### 4. `/clients/` 客户端软件三级集群（6 组）
- **桌面开源主线 (`clash-verge-rev`, `flclash`, `v2rayn`, `mihomo`)**
  - Cluster C1：*Clash Verge Rev 安装 Service Mode 与 TUN 全局路由权限排错*
  - Cluster C2：*Mihomo 全局覆写脚本（Override）保留个人直连与 OpenAI 分流组*
- **苹果生态矩阵 (`shadowrocket`, `clash-mi`, `karing`, `stash`, `surge`, `quantumult-x`)**
  - Cluster C3：*外区 Apple ID 安全登录规范（仅 App Store、严禁登录系统 iCloud）*
  - Cluster C4：*Shadowrocket vs Clash Mi vs Karing vs Stash 苹果四端功能与收费对比*
- **安卓与路由器软路由 (`v2rayng`, `nekobox`, `openwrt`, `openclash`, `passwall2`)**
  - Cluster C5：*OpenWrt 24.10 fw4/nftables 迁移期 OpenClash vs PassWall2 vs Nikki 选型*
  - Cluster C6：*NekoBox Google Play 第三方接管风险识别与合规开源迁移方案*

### 5. `/services/` AI 与流媒体三级集群（5 组）
- **生成式 AI 兼容性 (`/services/chatgpt/`, `/services/claude/`, `/services/gemini/`, `/services/ai-testing/`)**
  - Cluster S1：*ChatGPT / OpenAI 节点 IP 评分、香港受限原因与亚太低风险分流路线*
  - Cluster S2：*Claude 高风控封号诱因拆解：固定单一高净地区 + 禁用自动故障切换*
  - Cluster S3：*Gemini 地区识别差异（香港不可用 vs 日本/新加坡/台湾可用）配置指引*
- **流媒体解封机制 (`/services/netflix/`, `/services/youtube/`, `/services/streaming-matrix/`)**
  - Cluster S4：*Netflix 三档解锁结果识别与无忧 07-18 vs 光速云 62 节点实测比对*
  - Cluster S5：*YouTube「YT 送中」现象与 TikTok `ALISG` 跨区识别深度解析*

### 6. `/network/` 线路与节点三级集群（5 组）
- **专线与中转机理 (`/network/iepl-vs-iplc/`, `/network/transit-vs-direct/`, `/network/line-authenticity/`)**
  - Cluster N1：*IEPL vs IPLC 定义区别及双线品牌描述差异交叉核验*
  - Cluster N2：*如何拆穿「出口原生 IP = 传输专线」与「共享 2.5Gbps 口宽」话术*
- **晚高峰与五大地区专题 (`/network/peak-hours/`, `hong-kong`, `japan-singapore`, `taiwan-us`)**
  - Cluster N3：*凌晨闲时图 vs 20:00–23:00 晚高峰（07-18 无忧、08-11 宇宙云/U1S1/极连云）对照方法*
  - Cluster N4：*电信/联通/移动三网跨省物理光距差异实测（以光速云长沙 vs 河北 20ms vs 102ms 为例）*
  - Cluster N5：*美国跨洋节点 TCP BDP 单线程限速物理上限解释（香港 500M vs 美国 14–30M）*

### 7. `/guides/` 使用教程三级集群（4 组）
- **配置核心 (`/guides/subscription-import/`, `/guides/clash-rules/`, `/guides/tun-mode/`)**
  - Cluster G1：*Clash YAML、V2Ray Base64 与 sing-box JSON 订阅格式快速互认与零转换选用*
  - Cluster G2：*Clash 规则从上到下优先匹配流与 `GEOSITE-CN` 直连防误走代理配置*
- **检测实操 (`/guides/network-testing-tools/`, `/guides/dns-and-ip-check/`, `/guides/report-reading/`)**
  - Cluster G3：*Fake-IP (`198.18.0.1/16`) vs Redir-Host 机制差异及 Docker/局域网 NAS 冲突避让*
  - Cluster G4：*五步看懂机场测速截图（线程数、测试时间、节点完成率与真假 `HTTP Ping`）*

### 8. `/troubleshooting/` 故障排查三级集群（4 组）
- **链路与订阅失败 (`/troubleshooting/node-timeout/`, `/troubleshooting/subscription-failed/`)**
  - Cluster T1：*全节点红叉超时的 4 大本机诱因（系统时间误差 >60s、IPv6 泄露、旧订阅作废、校园网拦截）*
  - Cluster T2：*订阅拉取报 `Failed to fetch` 与 Cloudflare 5 秒盾导致 YAML 报错抢救指南*
- **速度、DNS 与应用拦截 (`/troubleshooting/dns-errors/`, `slow-speed-high-latency`, `client-and-tun-errors`, `service-blocked`)**
  - Cluster T3：*浏览器「安全 DNS」与客户端 Fake-IP 冲突修复及 Wintun 服务端口占用释放*
  - Cluster T4：*切换节点仍打不开 ChatGPT / Netflix 时的浏览器无痕窗口与 Cookie 清理规程*

### 9. `/risk/` 风险与替代三级集群（4 组）
- **证据分级与防踩坑 (`/risk/exit-scam/`, `/risk/avoid-pitfalls/`)**
  - Cluster K1：*单次节点全红 / 域名轮换 vs 四维交叉确认失联停服的客观证据模型*
  - Cluster K2：*同模低价盘审计特征及 18 家资料价格/优惠码口径差异核对习惯*
- **隐私防伪与迁移容灾 (`/risk/free-airport-risks/`, `/risk/annual-and-unlimited-risks/`, `/risk/subscription-security/`, `/risk/alternatives/`)**
  - Cluster K3：*代理配置中的 `skip-cert-verify / allowInsecure` 检查与第三方公共转换站泄密风险*
  - Cluster K4：*仅专属客户端机场与标准第三方订阅机场间跨生态迁移兼容对照*
