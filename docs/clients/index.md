---
title: 客户端软件全库 (2026) - 六大平台代理软件下载来源、内核与兼容指南
description: 完整汇总 Windows、macOS、Android、iOS/iPadOS、Linux 与 OpenWrt 六大平台 23 款代理客户端、代理内核（Mihomo/sing-box/Xray）与路由插件，涵盖官方 GitHub 来源核实、芯片架构区分、协议兼容矩阵与 NekoBox/Mihomo Party 安全警示。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 客户端软件
schemaType: CollectionPage
dataStatus: measured
faq:
  - q: 代理客户端软件本身自带节点或能直接翻墙吗？
    a: 不能。无论是 Clash Verge Rev、v2rayN、Shadowrocket 还是 FlClash，都只是「本地网络调度与协议解析软件框架」，软件本身不包含任何服务器节点或流量。安装后必须配合自己搭建或机场服务商提供的订阅链接（或单节点信息）才能建立连接。
  - q: 为什么 Clash for Windows 网上还有人分享？现在还能用吗？
    a: 原版 Clash for Windows 及 Clash Premium 内核早已归档停止维护，不仅无法解析如今机场广泛使用的 VLESS-Reality、Hysteria2 等新协议，而且网上流传的所谓「汉化破解版」「更新版」极易被第三方植入后门木马。Windows 与 macOS 用户应直接切换至活跃维护的 Clash Verge Rev、FlClash 或 v2rayN。
  - q: 所有的机场都能把订阅导入 Clash Verge Rev 或小火箭（Shadowrocket）吗？
    a: 不是。服务商按客户端生态分为「开放第三方订阅型」和「仅专属客户端型」。例如光速云、一翻云、极连云、光年梯、梯子云等支持导出订阅导入第三方软件；而飞猫云、隐形人、SOGO 云、全球云、闪跃以及 2026 年 10 月后的无忧链接、Firefly、灵猫网络不提供订阅链接，仅限使用其官方专属客户端。
  - q: Mihomo 内核和 sing-box 内核有什么区别？普通用户该怎么选？
    a: Mihomo（原 Clash.Meta）延续了 Clash YAML 配置格式，现有绝大多数机场的「Clash 订阅」都能零转换直接导入使用，对应软件如 Clash Verge Rev、FlClash、Clash Mi、OpenClash；sing-box 则使用统一的 JSON 与二进制 .srs 规则集，内存效率优异，适合直接原生配置或通过支持多格式自动转换的 Karing、Hiddify 使用。
  - q: macOS 苹果电脑下载客户端时经常看到 x64 和 arm64 两个包，怎么区分？
    a: 如果您的 Mac 搭载 M1、M2、M3、M4 等 Apple Silicon 自研芯片，必须下载标注 arm64 或 aarch64 的安装包；如果是较早期的 Intel 处理器 Mac，才下载 x64 / x86_64 版本。Clash Verge Rev 与 FlClash 的 GitHub 发布页均对这两种架构进行了明确区分。
  - q: 安卓手机使用 NekoBox 安全吗？需要注意什么？
    a: 需高度警惕来源风险。根据 NekoBox 官方项目说明，目前该项目维护资源有限，且项目方特别警告用户「不要使用 Google Play 商店中以 NekoBox 名义上架的第三方控制版本」。安卓用户建议首选活跃维护的 v2rayNG、FlClash、Hiddify、Karing 或官方 sing-box (SFA)。
  - q: iOS 上 Shadowrocket、Stash 和 Quantumult X 都是收费的吗？有没有免费正版替代？
    a: 是的，Shadowrocket、Stash 与 Quantumult X 在外区（如美区）App Store 均为付费买断应用，Surge 5 则包含应用内购买授权，具体价格以所在商店地区为准。若不想付费，外区 App Store 可免费下载使用 Karing、Clash Mi、sing-box (SFI)、Hiddify 或 Streisand。切记外区账号只能登录 App Store，禁止登录系统设置中的 iCloud。
  - q: Mihomo Party 在网上也有教程，为什么本站没有把它列为首选？
    a: 根据客户端资料审计原则，Mihomo Party 应单独持续关注项目仓库维护动态，不宜在未经复核前默认标注为长期活跃更新的首选客户端，目前更适合用于历史教程阅读或配置迁移参考；桌面主力仍优先建议 Clash Verge Rev、v2rayN 或 FlClash。
  - q: Linux 服务器没有图形桌面，也能使用代理客户端吗？
    a: 可以。除了桌面环境可安装 DEB / RPM / AppImage 格式的 Clash Verge Rev、v2rayN 或 FlClash 外，无头 Linux 服务器或 NAS 可直接部署 v2rayA（提供 Web 管理后台与系统级透明代理）或运行 sing-box / Mihomo 命令行守护进程。
  - q: OpenWrt 软路由安装 OpenClash、PassWall2 或 Nikki 前必须检查什么？
    a: 路由器环境远比电脑复杂，安装前必须逐项确认：OpenWrt 固件版本号、路由器 CPU 架构（如 x86_64/aarch64/mipsel）、包管理器类型（opkg vs apk）以及防火墙底层（iptables vs nftables）。例如 Nikki 明确要求 OpenWrt 24.10 及以上版本才可运行。
  - q: 机场提供的 YAML 订阅、Base64 订阅和 sing-box JSON 订阅混用导入为什么会报错？
    a: 不同内核识别的配置语法截然不同：Mihomo 系客户端（Clash Verge Rev/FlClash/OpenClash）需要完整的 YAML 文件结构（含 proxies 与 rules 字段）；v2rayNG 等早期生态常接收 Base64 节点串列表；官方原版 sing-box 则只解析 JSON 结构。只有像 Karing 和 Hiddify 这类内建格式转换器的客户端才能同时吞吐多种格式。
  - q: 为什么电脑或路由器装完开源客户端还是弹出杀毒软件警告？到底安不安全？
    a: 部分国产安全软件对涉及修改系统代理表或创建 Wintun 虚拟网卡的开源内核存在启发式误报，或者用户误在搜索引擎下载了捆绑木马的第三方假包。正确原则是只从软件官方 GitHub Releases 仓库下载并比对 SHA256 哈希校验值，绝对不在网盘搬运站或搜索广告页下载安装程序。
---

# 代理客户端软件全库 (2026)：六大平台客户端、底层内核与安全下载指南

**核心结论（Answer-First）**：代理客户端本身不自带节点与流量，它只是运行在您个人设备上的<strong>「协议解析引擎 + 规则分流调度器」</strong>。选购与安装客户端前必须优先核实两道硬门槛：第一，确定您购买的机场属于<strong>「开放第三方订阅型」</strong>（如 [光速云](/brands/guangsuyun/)、[一翻云](/brands/yifan/)、[梯子云](/brands/tiziyun/) 等）还是<strong>「仅官方专属客户端型」</strong>（如 [飞猫云](/brands/feimao/)、[隐形人](/brands/yinxingren/)、[SOGO 云](/brands/sogo/)、[全球云](/brands/quanqiu/)、[闪跃](/brands/shanyue/) 及 2026 年 10 月后改用专属端的 [无忧链接](/brands/wuyou/)）；第二，开源第三方客户端务必从官方 GitHub Releases 或外区正规 App Store 获取，严防搜索引擎推广位上的仿冒安装包以及已被官方警告的 Google Play 第三方接管版 `NekoBox`。

---

## 一、代理客户端是什么？四类核心工具边界界定

面对 Clash、Mihomo、v2rayN、sing-box、OpenClash、Xray 等几十个缩写名词，新手最常把「界面壳」「代理核心」「订阅账号」三件事混在一起。站在工程架构视角，整个生态清晰地拆分为四个相互独立的层级：

1. **第三方通用图形客户端（GUI Clients）**：运行在用户桌面或手机上的可视化控制台，负责管理订阅链接、展示延迟测速面板、接管系统代理或拉起虚拟网卡。代表作品有桌面端的 [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/)；以及移动端的 [v2rayNG](/clients/v2rayng/)、[Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/)、[Quantumult X](/clients/quantumult-x/)、[Surge](/clients/surge/)、[CMFA](/clients/android/) 与 [Streisand/Potatso](/clients/ios/)。
2. **底层代理内核（Proxy Cores）**：真正在后台执行 TLS 握手、Shadowsocks/VLESS/Trojan/Hysteria2 报文加解密、DNS 劫持解析与 rule-set 规则分流的核心引擎程序。GUI 客户端相当于外壳，必须包裹并调用内核才能工作。当前活跃生态由 **[Mihomo（原 Clash.Meta）](/clients/mihomo/)**、**[sing-box](/clients/sing-box/)** 与 **Xray-core** 三大引擎主导。
3. **路由器管理插件（OpenWrt Gateways）**：部署在软路由固件 LuCI 后台下的透明代理调度界面，如 [OpenClash](/clients/openclash/)、[PassWall2](/clients/passwall2/)、`Nikki`、`HomeProxy` 与 `v2rayA`，使全家电视、游戏主机、IoT 智能家居设备无需单独装 App 即可全网智能分流。
4. **机场专属客户端（Vendor Proprietary Apps）**：由各别机场服务商自行编译维护的专用登录软件（常见于免订阅配置路线）。用户只需直接下载官方包并输入机场邮箱密码登录，软件即自动下发线路；但在通用性与跨平台（如 Linux/软路由扩展）自由度上通常低于第三方开源客户端。

---

## 二、客户端与机场订阅服务的两条生态路线

在决定花时间折腾哪款客户端之前，请务必把手中品牌归入下述两条路线之一：

| 生态分类 | 典型代表品牌 | 配置与使用方式 | 适合人群与核心优劣 |
|---|---|---|---|
| **路线 A：开放第三方通用订阅** | 光速云、一翻云、极连云、光年梯、唯兔云、星岛梦、微风网络、大佬云、U1S1、灵动云、梯子云 等 | 在机场网站生成专属订阅 URL，复制到 Clash Verge Rev / v2rayN / Shadowrocket / OpenClash 等通用软件导入 | **极客、科研开发者与多平台用户首选**；可自由写分流规则让 AI 单独走新加坡、支持软路由全家桶与终端 TUN |
| **路线 B：官方自研专属客户端** | 飞猫云、隐形人、SOGO 云、全球云、闪跃（及资料注明 2026-10 后转专属端的无忧链接、Firefly、灵猫网络） | 官网不提供通用订阅地址（或不再开放外部提取），需直接安装商家官网发布的专用 App 并登录账号 | **零基础防折腾用户友好**；省去研究 YAML 与各种报错的门槛，但无法自建精细规则，也难以放进 OpenWrt 软路由运行 |

> [!TIP] 品牌资料冲突核验提示
> 部分品牌在不同周期经历过策略调整（如无忧链接早期旧表写「无需转换」而 2026 年 10 月后详细说明已改用官方专属客户端，二猫云与宇宙云存在支持详情待核实差异）。选购前请务必进入对应 [品牌独立档案页](/brands/) 查阅最新的支持详情与冲突备忘。

---

## 三、六大操作系统 × 全站 23 款工具兼容总览表

依据项目客户端资料审计，以下是横跨 **Windows、macOS、Android、iOS/iPadOS、Linux、OpenWrt** 六大操作系统、覆盖 23 款常用工具与内核的权威定位与来源清单：

| 操作系统 | 主力优先推荐（活跃维护） | 进阶 / 轻量 / 多核备选方案 | 特别安全与版本限制警示 | 平台专题页 |
|---|---|---|---|---|
| **Windows 10/11** | [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/) | [Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[sing-box Desktop](/clients/sing-box/) | 原版 Clash for Windows 已停更归档严禁搜索站下载；**Mihomo Party** 需关注仓库维护状态后再用于主力 | [Windows 客户端专题](/clients/windows/) |
| **macOS** | [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[v2rayN](/clients/v2rayn/) | [Surge Mac](/clients/surge/)、[Stash](/clients/stash/)、sing-box (SFM)、Hiddify、Karing、Clash Mi、Clash Nyanpasu | **必须严格区分 Apple Silicon (`arm64` / M1–M4) 与 Intel (`x64`) 安装包** | [macOS 客户端专题](/clients/macos/) |
| **Android** | [v2rayNG](/clients/v2rayng/)、[FlClash](/clients/flclash/)、[Karing](/clients/karing/)、[Hiddify](/clients/hiddify/) | Clash Meta for Android (`CMFA`)、sing-box (`SFA`)、Clash Mi、[NekoBox](/clients/nekobox/)（仅 GitHub） | **严禁使用 Google Play 商店中挂名 NekoBox 的第三方控制版**；国产手机必须锁定后台不限制电池 | [Android 客户端专题](/clients/android/) |
| **iOS / iPadOS** | [Shadowrocket](/clients/shadowrocket/)（付费）、[Karing](/clients/karing/)（免费）、[Clash Mi](/clients/clash-mi/)（免费） | [Stash](/clients/stash/)（付费）、[Quantumult X](/clients/quantumult-x/)（付费）、[Surge 5](/clients/surge/)（内购）、sing-box (`SFI`)、Hiddify、Streisand、Potatso、OneClick | 均需切换**非中国区 Apple ID 登录 App Store 下载**，切勿将陌生外区号登录系统 iCloud | [iOS 客户端专题](/clients/ios/) |
| **Linux 桌面与服务器** | [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/) | **v2rayA**（无桌面/NAS 首选 Web 后台）、sing-box Desktop、Hiddify、Karing、Clash Mi、Clash Nyanpasu | 仔细核对 `.deb` / `.rpm` / `.AppImage` 包类型与主机 CPU 架构；v2rayA 开放 Web 端口务必设强密码 | [Linux 客户端专题](/clients/linux/) |
| **OpenWrt 软路由** | [OpenClash](/clients/openclash/)、[PassWall2](/clients/passwall2/) | **Nikki**（基于 Mihomo）、**HomeProxy**（基于 sing-box）、v2rayA | **Nikki 明确要求 OpenWrt `24.10` 及以上版本**；确认 `nftables`/`iptables` 及架构；勿混开多个透明插件 | [OpenWrt 专题](/clients/openwrt/) |

---

## 四、全库 23 款客户端与内核实时交互筛查器

您可直接使用下方的交互式检索表，按操作系统、内核类型或客户端名称快速筛选，直接获取每款软件的开源仓库标识、协议支撑范围与维护状态：

<ClientCompatibility />

---

## 五、分平台客户端推荐与选型细则

### 1. Windows 客户端推荐与对比
Windows 桌面环境选择最丰富，核心看「您习惯 Clash YAML 还是多格式通吃」：
- **[Clash Verge Rev](/clients/clash-verge-rev/)**：目前国内桌面用户装机量最大的开源接班人。基于 Rust/Tauri 架构搭配 **Mihomo** 内核，启动迅速且界面清爽；支持点击一次即完成 `Service Mode` 服务安装以便日后随时免权限启停 **TUN 虚拟网卡**，内置完善的连接实时规则日志、批量 URL-Test 测速以及 JavaScript 脚本覆写（覆盖官方订阅自加 OpenAI 独立规则组极其顺手）。
- **[v2rayN](/clients/v2rayn/)**：2dust 维护的长青树项目，7.x 代际已摆脱早期单内核纯 Windows 束缚，可无缝在 **Xray-core、sing-box 与 Mihomo** 间切换核心，擅长快速解析大量零散单条节点链接、提供专业的 TCPing 与真连接延迟探测；注意微软运行环境需留意安装 `.NET` 运行时或选择自包含版本包。
- **[FlClash](/clients/flclash/)** 与 **[Clash Nyanpasu](/clients/clash-nyanpasu/)**：FlClash 采用 Flutter 框架，做到了与手机端 UI 高度统一的零学习过渡；Clash Nyanpasu 则主攻「多内核并行切换与链式配置文件合并」，极适合进阶开发者对比内核性能差异。
- **特别注意（历史与停更工具）**：原版 `Clash for Windows (CFW)` 早前已公开停止更新删库，无法支持 Reality 与 Hysteria2 新特性；而 **Mihomo Party** 按照客户端安全核实清单提示应单独密切核对仓库最新更新频次，不宜在未验证活跃状态前作为唯一默认推荐。

### 2. macOS 客户端选型要点
Mac 设备用户除直接复用跨平台的 **[Clash Verge Rev](/clients/clash-verge-rev/)**、**[FlClash](/clients/flclash/)** 与 **[v2rayN](/clients/v2rayn/)** 之外，还坐拥两套成熟的原生苹果生态高阶方案：
- **[Stash](/clients/stash/)**（Mac/iOS 通用买断）：完美继承 Clash YAML 规则体系且深耕苹果原生图形性能，网络切换唤醒极稳；
- **[Surge Mac](/clients/surge/)**（专业商业付费套件）：在 HTTP/HTTPS 调试、DNS 耗时分段监控、Ponte 内网互通方面具备工程师级深度工具链，但购前须留意部分 VLESS 最新子特性兼容性节奏与开源核心存在差异。
- **Mac 下载避坑铁律**：下载开源 Releases 安装包时，`M1 / M2 / M3 / M4` 芯片必须认准 **`aarch64` / `arm64`** 后缀，仅有早期英特尔处理器旧款 MacBook 才选用 `x64`。

### 3. Android 安卓端客户端选型要点
- **[v2rayNG](/clients/v2rayng/)**：体积轻巧、极度省电，支持 Xray 全套最新传输特征与分应用代理（Per-App Proxy），自带 Real Ping 真连接测速。
- **[FlClash](/clients/flclash/)** 与 **Clash Meta for Android (`CMFA`)**：直接兼容机场提供的标准 Clash YAML 订阅，UI 交互流畅；原版老旧 Clash for Android 早已归档停更，认准 `MetaCubeX/ClashMetaForAndroid` 仓库接棒。
- **[Hiddify](/clients/hiddify/)** & **[Karing](/clients/karing/)**：基于 **sing-box**，自带全自动订阅格式兼容转换，对习惯同一条机场订阅同时喂给多种内核的新手极度省心。
- **安全警告再重申**：针对 [NekoBox](/clients/nekobox/)，其官方仓库自身均已声明当前维护资源有限，并严正警告用户**切勿从 Google Play 商店下载由第三方控制的同名 NekoBox**——有极高偏好需求的进阶玩家请仅从 `MatsuriDayo/NekoBoxForAndroid` GitHub 发布页核验签名获取。

### 4. iOS / iPadOS 客户端选型要点
苹果移动生态因沙盒严格，网络代理全部经由系统级 NE（Network Extension）搭建，不存在「未开 TUN 导致部分 App 不走代理」的问题，但在**账户获取与付费模式**上有明显门槛：
- **性价比付费王者 — [Shadowrocket (小火箭)](/clients/shadowrocket/)**：外区商店一次买断付费（历史常态门槛低且长期频繁更新支持 VLESS、Hysteria2、TUIC、WireGuard 全主流协议），支持多种连通性测速模式，是最稳妥的选择。
- **高级原生买断 / 订阅工具 — [Stash](/clients/stash/)、[Quantumult X](/clients/quantumult-x/)、[Surge 5](/clients/surge/)**：分别专精 Clash 规则原生兼容、Rewrite 脚本重写（需专门 QX 格式或转换订阅）、开发者专业抓包。
- **零门槛开源免费工具 — [Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/)、sing-box (`SFI`)、[Hiddify](/clients/hiddify/)、Streisand**：在外区 App Store 即可免费下载正版，不需额外付费即可原生拉取最新现代协议配置（至于经典轻量免费 `Potatso` / `OneClick`，对 VLESS-Reality 等现代协议支持不全，选前务必先核对机场下发协议）。

### 5. Linux 桌面与无头服务器客户端
- **带桌面环境（Ubuntu/Fedora/Arch）**：[Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/) 与 [v2rayN](/clients/v2rayn/) 均有正式打包好的 `.deb`、`.rpm` 与 `.AppImage` 发行版，体验与 Windows 一致。
- **无 GUI 服务器 / NAS / Docker 容器**：强推 **`v2rayA`**（提供精致的浏览器 Web 管理后台与一行命令配置透明代理），或直接采用官方命令行守护进程方式加载 `sing-box` / `Mihomo` 服务配合配置文件运行。

### 6. OpenWrt 软路由与家用网关客户端
路由器不同于 PC，安装出错极易导致全家断网甚至配置界面打不开。选型必须核实四大前提（`OpenWrt 固件版本号`、`路由器 CPU 架构 x86_64/aarch64/mipsel`、`opkg/apk 包管理器`、`iptables vs nftables`）：
- **[OpenClash](/clients/openclash/)**：基于 Mihomo 内核，直接吃机场下的 Clash 订阅，具备完善 Fake-IP / Redir-Host、设备控制与面板可视监控。
- **[PassWall2](/clients/passwall2/)**：依托 Xray-core 与 sing-box，擅长快速接管单节点分享链路与透明故障自动转移。
- **`Nikki` 与 `HomeProxy`**：分别代表轻量极简原生适配新一代 `nftables`（firewall4）的路由器工具——需牢记 **`Nikki` 官方明确要求运行在 OpenWrt 24.10 及以上新版固件中**，低版本切勿强装；同一台软路由绝不同时开启两套以上透明代理插件。

---

## 六、重点客户端与两大核心底层引擎深度解析

### 1. Mihomo vs sing-box vs Xray-core 引擎三角

| 对比维度 | [Mihomo (原 Clash.Meta)](/clients/mihomo/) | [sing-box](/clients/sing-box/) | Xray-core |
|---|---|---|---|
| **配置文件主格式** | 标准扩展 **Clash YAML**（几乎全网机场面板原生直出） | **统一 JSON**（更严格但高度一致的模块化结构） | Xray JSON（终端常用 Base64 节点链接由 GUI 生成 JSON） |
| **二进制规则集生态** | `.mrs` 高速二进制与传统 `rule-provider` | `.srs` 原生轻量规则集，解析内存开销极低 | `geoip.dat` / `geosite.dat` |
| **代表 GUI 软件** | Clash Verge Rev、FlClash、Clash Mi、OpenClash、Nikki | SFA/SFI/SFM 官方端、Karing、Hiddify、HomeProxy | v2rayN、v2rayNG、PassWall2 |
| **日常上手复杂度** | **极低**（机场下发的 Clash 链接粘贴直接可用） | 原版 JSON 门槛中等，借助 Karing/Hiddify 多格式互转后同样易用 | 极简单链导入，复杂规则多在端内配置 |
| **最新协议支撑** | VLESS-Reality、Hysteria2、TUIC、AnyTLS/SS2022 等覆盖全面 | VLESS-Reality、Hysteria2、TUIC、ShadowTLS 全栈前沿协议首发高频阵地 | VLESS (XTLS/Vision/Reality) 发源核心基地，高稳定性 |

### 2. 核心高频专题入口直达
- **桌面端全能优选**：[Clash Verge Rev 专题指南](/clients/clash-verge-rev/) — 含 Windows TUN 服务安装、覆写脚本与日志判障；
- **全平台极客多核心**：[v2rayN 下载与双核指南](/clients/v2rayn/) 与 [v2rayNG 安卓指南](/clients/v2rayng/)；
- **苹果移动生态基准**：[Shadowrocket (小火箭) 专题](/clients/shadowrocket/) 与 [Stash](/clients/stash/) / [Surge](/clients/surge/) / [Quantumult X](/clients/quantumult-x/) 高阶工具对比；
- **全开源多端跨平台新星**：[FlClash](/clients/flclash/)、[Karing](/clients/karing/)、[Hiddify](/clients/hiddify/)、[Clash Mi](/clients/clash-mi/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)；
- **软路由全家透明加速**：[OpenClash](/clients/openclash/) 与 [PassWall2](/clients/passwall2/)。

---

## 七、协议兼容红线与常见订阅格式匹配

即便安装对了软件，如果机场节点跑的是新协议而客户端太老、或者订阅格式不对应，就会出现「节点列表为空」或「全部超时」的尴尬：

1. **VLESS（含 Reality / XTLS-Vision）兼容红线**：
   这是 2025–2026 年主流机场（如一翻云、灵动云、无忧链接部分线路等）高频采用的抗识别底层，**停更的老版 Clash for Windows / Clash for Android / Potatso 等旧版核心完全不认识它**。必须使用更新至最新内核的 **Mihomo / Xray-core / sing-box** 系工具。
2. **Hysteria 2 与 TUIC 兼容红线**：
   主打弱网防丢包的基于 UDP QUIC 协议（如部分强调加速体验机场提供 Hysteria2 分组），需确认您手中的客户端已开启现代支持（Mihomo / sing-box / Shadowrocket 新版），早期未包含 Hysteria2 引擎的软件会直接跳过此类节点。
3. **AnyTLS / ShadowTLS / SS2022 特殊协议**：
   如光速云部分测试图出现过 AnyTLS 实验测速节点，此类较新的传输包裹特征往往率先落地于最新版的 **Mihomo** 或 **sing-box** 预览版，保持开源内核更新到当年活跃正式版是兼容保证。

---

## 八、官方安全来源校验、常见配置错误与防骗避坑

### 1. 官方渠道验证五步守则（杜绝假客户端与投毒木马）
搜索引擎的推广赞助栏位与各类打着「中文官方下载网」幌子的站点，历来是向个人电脑投递窃密木马、盗取数字资产和监控剪贴板的最大黑产温床。下载软件务必死守 5 条红线：
1. **核实原始 GitHub 唯一仓库作者名**：例如 `clash-verge-rev/clash-verge-rev`、`2dust/v2rayN`、`2dust/v2rayNG`、`chen08209/FlClash`、`MetaCubeX/mihomo`、`SagerNet/sing-box`、`hiddify/hiddify-app`、`KaringX/karing`、`KaringX/clashmi`、`libnyanpasu/clash-nyanpasu`、`vernesong/OpenClash`、`xiaorouji/openwrt-passwall2`。如果网站域名后缀是莫名其妙的 `-vip.com` / `.cn` 中文下载站且没有挂 GitHub 开源地址，立刻关闭。
2. **严格避开 Google Play 版 NekoBox**：再次强调官方警告——Google Play 同名应用已落入第三方控制，安装即失控。
3. **iOS 严守 App Store 与 iCloud 物理隔离**：下载海外免费/买断工具必须在外区 App Store 内切账号；如果从朋友或网店借用了外区账号，**千万不可在手机系统设置首页顶部的 iCloud 栏目登入**，否则极易遭遇锁机勒索。
4. **验证安装包哈希签名（SHA256）**：桌面下载 `.exe` / `.dmg` / `.deb` 后，对照 GitHub Releases 附带的校验值验证一致，拒绝非正规网盘二次压包。
5. **警惕要求导入系统「受信任根证书」的非开源客户端**：正规客户端除了部分需要 MitM 本地抓取调试功能且用户主动手动开启外，正常加密代理绝不会强行迫使您在系统安装未知企业私钥根证书。

### 2. 客户端导入与运行时的 5 个高频配置误区
- **误区 1：拿 Base64 链接强塞进 Clash 客户端** → 提示 YAML 解析失败。解决：在机场面板点选标明「Clash 订阅」的一键复制链接，或改用支持自动格式转换的 Karing / Hiddify。
- **误区 2：只导入节点、没开「系统代理」或「TUN 模式」** → 浏览器毫无动静。解决：参考 [使用教程总中心](/guides/) 完成开关启动。
- **误区 3：系统同时开启两个以上加速/VPN/浏览器代理插件** → 相互抢占 `7890/7897` 本地端口崩溃。解决：同一时刻电脑或手机只能有一款代理核心在运行接管流量。
- **误区 4：开着「全局模式 (Global)」看国内视频或刷淘宝** → 不仅国内访问变慢，还会飞速耗尽当月机场宝贵流量。解决：日常永久锁定 **`Rule（规则模式）`**。
- **误区 5：安卓开软件锁屏就掉线** → 国产手机杀后台冻结 VPN 隧道。解决：应用电池策略改为「无限制」并在最近任务中加锁。

---

## 九、客户端软件常见问题 FAQ

1. **代理客户端软件本身自带节点或能直接翻墙吗？**  
   不能。无论是 Clash Verge Rev、v2rayN、Shadowrocket 还是 FlClash，都只是本地网络调度与协议解析框架，不含任何节点带宽，安装后需配合自己维护或机场提供的订阅信息方可工作。

2. **为什么 Clash for Windows 网上还有人分享？现在还能用吗？**  
   原版 Clash for Windows 早已归档停更，不认得 VLESS-Reality 与 Hysteria2 等当前主流协议；网上流传的修改汉化版隐患极大，桌面用户应当升级至 Clash Verge Rev、FlClash 或 v2rayN。

3. **所有的机场都能把订阅导入 Clash Verge Rev 或小火箭（Shadowrocket）吗？**  
   不是。如光速云、一翻云、梯子云开放标准第三方订阅；而飞猫云、隐形人、SOGO 云、全球云、闪跃以及近期切换为官方专属端的无忧链接等服务必须使用官方自研专用客户端。

4. **Mihomo 内核和 sing-box 内核有什么区别？普通用户该怎么选？**  
   Mihomo 延续 Clash YAML 订阅标准，市面上绝大多数机场的 Clash 订阅可直接粘贴生效；sing-box 原版要求严格的 JSON 结构但移动端内存极其省电，借助 Karing / Hiddify 可以自动转换同时兼容两类订阅生态。

5. **macOS 苹果电脑下载客户端时经常看到 x64 和 arm64 两个包，怎么区分？**  
   搭载苹果 M1/M2/M3/M4 系列芯片的 MacBook 与 Mac mini 务必下载 `arm64`（或 `aarch64`）发行包；只有更早期英特尔处理器的旧款苹果电脑才应选择 `x64`（或 `x86_64`）。

6. **安卓手机使用 NekoBox 安全吗？需要注意什么？**  
   请极度注意下载渠道。官方已发出警告称 Google Play 同名包已被第三方接管控制，且原项目当前维护精力有限，日常强烈建议改用活跃维护的 v2rayNG、FlClash、Karing、Hiddify 或官方 sing-box (SFA)。

7. **iOS 上 Shadowrocket、Stash 和 Quantumult X 都是收费的吗？有没有免费正版替代？**  
   Shadowrocket、Stash 与 Quantumult X 均属于外区 App Store 买断收费软件，Surge 5 含订阅内购；想要零付费门坎可选外区商店免费上架的 Karing、Clash Mi、sing-box (SFI)、Hiddify 或 Streisand。

8. **Mihomo Party 在网上也有教程，为什么本站没有把它列为首选？**  
   按项目客户端审计原则，Mihomo Party 需用户持续单独核查项目仓库的更新与安全状态，在未经充分复核前不作为默认首推工具，当前仅作历史教程检索参考。

9. **Linux 服务器没有图形桌面，也能使用代理客户端吗？**  
   完全可以。有桌面选 `.deb`/`.AppImage` 形态的 Clash Verge Rev/v2rayN/FlClash，无图形界面的生产主机或 NAS 推荐安装具备浏览器 Web 控制界面的 `v2rayA` 或运行 CLI 守护模式下的 sing-box/Mihomo。

10. **OpenWrt 软路由安装 OpenClash、PassWall2 或 Nikki 前必须检查什么？**  
    必须严格查明固件主版本（例如 `Nikki` 明确限定需 OpenWrt `24.10+`）、CPU 硬件指令集架构、`opkg`/`apk` 包管理器类型与防火墙底层（`nftables`/`iptables`），且同一路由器不要叠加多款透明插件。

11. **机场提供的 YAML 订阅、Base64 订阅和 sing-box JSON 订阅混用导入为什么会报错？**  
    三者结构互不兼容。YAML 匹配 Clash/Mihomo 系工具，Base64 节点列表匹配 v2rayN/v2rayNG/Shadowrocket 通用源，JSON 匹配原生 sing-box；若遇提示格式错误请回官网换点对应格式的导入链接。

12. **为什么电脑或路由器装完开源客户端还是弹出杀毒软件警告？到底安不安全？**  
    操作系统的系统代理修改及 Wintun 驱动调用容易引发部分杀毒工具的误报，但最核心前提是必须确定该程序下载自软件官方 GitHub Releases 并核对文件校验码无篡改。

---

## 十、后续配置教程与排障延伸入口

<RelatedDocuments :links="[
  { title: '机场订阅导入标准教程', href: '/guides/subscription-import/', desc: '5 分钟学会区分订阅格式并完成选点测速' },
  { title: 'Clash 分流规则与 AI 策略组', href: '/guides/clash-rules/', desc: '解决国内站点变慢与 AI 分流误走香港节点' },
  { title: 'TUN 模式原理与开启步骤', href: '/guides/tun-mode/', desc: '让命令行终端 Git/Docker 与游戏软件统一走代理分流' },
  { title: '客户端无法启动与 TUN 报错排查', href: '/troubleshooting/client-and-tun-errors/', desc: '彻底化解 7890 端口占用与内核服务模式拦截' },
  { title: '订阅更新失败排查', href: '/troubleshooting/subscription-failed/', desc: '解决网络异常报错、空内容响应与借道代理回源更新' },
  { title: '订阅安全与客户端防伪指南', href: '/risk/subscription-security/', desc: '严防山寨中文官网、恶意证书与不安全订阅转换器' },
  { title: '全库 31 品牌订阅兼容性筛选', href: '/brands/', desc: '核实究竟哪几家机场直接开放 Clash/Shadowrocket 订阅' }
]" />
