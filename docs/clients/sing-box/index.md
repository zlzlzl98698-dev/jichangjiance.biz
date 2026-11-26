---
title: sing-box 内核与官方全平台客户端指南 (2026) - SFA / SFI / SFM 与 .srs 规则架构
description: 全面解读下一代开源统一代理引擎 sing-box（SagerNet/sing-box）：对比 Mihomo 内核在标准 JSON 配置、低内存开销、.srs 二进制规则集与 ShadowTLS 等新协议上的架构差异，详解官方客户端 SFA (Android) / SFI (iOS) / SFM (macOS) 导入兼容之道。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 客户端软件
dataStatus: measured
faq:
  - q: sing-box 究竟是一个「软件」还是一个「核心引擎」？和 SFA、SFI、SFM 是什么关系？
    a: 两者兼具！ `sing-box`（SagerNet 出品，官网 `sing-box.sagernet.org` / GitHub `SagerNet/sing-box`）首先是一个高度模块化的跨平台开源通用代理内核；与此同时，官方还亲自编写并维护了一套覆盖全生态的官方原版客户端家族：SFA（sing-box for Android）、SFI（sing-box for iOS，可在外区商店免费下载）、SFM（sing-box for macOS）以及桌面参考版与软路由接入能力。
  - q: 为什么我直接把机场提供的「Clash 订阅链接」粘贴进官方版 sing-box (SFI/SFA) 会直接报错无法导入？
    a: 这是初学者用原生 sing-box 最常踩的硬边界：官方原生 sing-box 只解析严格符合自身规范的统一 `JSON` 配置，完全不认识 Clash 的 `YAML` 文本！ 如果您的机场面板后台没有专门输出一条「sing-box 订阅链接」，普通用户有两条零门槛路线：1）直接装基于 sing-box 内核但内置全自动订阅格式转换器的第三方端 [Karing](/clients/karing/) 或 [Hiddify](/clients/hiddify/)；2）使用如 Sub-Store 工具先把 Clash 订阅合规转换为 sing-box JSON 后再导入官方客户端。
  - q: sing-box 内核比 Mihomo（原 Clash.Meta）到底强在哪里？普通人有必要折腾吗？
    a: sing-box 最大优势在于：1）极度现代统一的底层代码架构与优异的内存控制（在低内存安卓机、iOS 扩展内存限制及嵌入式 OpenWrt 软路由上表现极稳，很少触发内存溢出重启）；2）极高效的二进制规则集合（`.srs`）与高性能 TUN 虚拟网卡流转发；3）对 Shadowsocks、VLESS-Reality、Hysteria2、TUIC、ShadowTLS 等前沿混合协议的统一原生一线支撑。如果您只是买好机场导入就想用且机场只有 Clash 链接，用 Mihomo 系最简单，或改用 Karing 兼享 sing-box 引擎性能！
  - q: 哪些目前主流的开源客户端实际上底层全靠 sing-box 在驱动？
    a: 非常多！包括：v2rayN（7.x 可直接切换用 sing-box 作为内核跑 TUN 和 Hysteria2）、Karing（跨全五端免费开源/免费商店版）、Hiddify（自动适应多种订阅格式）、NekoBox for Android（注：切忌下 Google Play 第三方接管版）、OpenWrt 新代际路由器插件 HomeProxy 与 PassWall2 均深度依托 sing-box 内核。
  - q: 在 iPhone 外区 App Store 搜索 `sing-box` 安装 SFI 完全免费吗？需要留意什么安全问题？
    a: SFI 官方版在外区 App Store 完全免费下载，毫无强制收费墙与广告（仅靠官方自发赞助与少许可选商店内购支撑）。安全原则和所有外区苹果端一样：绝对仅在外区商店右上角登录外区 Apple ID 下载，切忌在手机桌面「设置」顶部登别人共享 iCloud；并且切忌下载国区那些挂羊头卖狗肉的杂牌软件！
  - q: 听说很多开发者和软路由玩家都在往 `sing-box` + `HomeProxy` 迁移，小白从零学 JSON 难吗？
    a: 手工从零写几百行 `sing-box` 完整 JSON 结构（尤其还要管好 inbound/outbound、DNS 与 route rule_set 匹配逻辑）对无编程基础的新手确实有一定学习坡度；但如果仅仅是拿来配合开放订阅日常科学上网，只要使用已经集成好了转换前端的 Karing 或 Hiddify，或者借力机场面板已自带转化接口的订阅连接，普通人一样可以实现「粘贴 URL → 一键连接」的零学习成本体验！
---

# sing-box 内核与官方全端档案 (2026)：SFA/SFI/SFM、JSON 架构与转接指南

**核心结论（Answer-First）**：**[sing-box](/clients/sing-box/)**（SagerNet/sing-box）是目前在高性能、低内存消耗与跨平台架构统一性上与 [Mihomo](/clients/mihomo/) 分庭抗礼的新一代开源旗舰引擎。除内核本体外，官方同步直出极简无广告的 **SFA (Android)**、**SFI (iOS)**、**SFM (macOS)** 与桌面版本，并支撑着 **Karing、Hiddify、v2rayN、HomeProxy、PassWall2** 等一大批主流软件。上手原生 sing-box 的唯一重要门槛在于**它严格采用专属 `JSON` 格式配置而不直接兼容机场常见的 `Clash YAML` 链接**——如机场未提供 sing-box 格式入口，普通用户只需借道基于同内核但带自动转换能力的 **[Karing](/clients/karing/)** 或 **[Hiddify](/clients/hiddify/)** 即可轻松享受到 sing-box 内核极致的运行效率。

---

## 一、官方版本家族与第三方核心驱动生态一览

| 软件 / 生态分支 | 身份定位 | 覆盖系统平台 | 配置格式门槛与日常推荐度 | 官方出处 |
|---|---|---|---|---|
| **sing-box 核心本体 (`Core`)** | 底层跨平台统一代理引擎 (GPL-3.0) | Windows / macOS / Linux / Android / iOS / OpenWrt | 原生统一 JSON + `.srs` 二进制规则集；极客/自建服务器/软路由开发者核心底座 | `https://sing-box.sagernet.org/` (`SagerNet/sing-box`) |
| **官方客户端 (`SFA / SFI / SFM`)** | 官方原版全生态 GUI 客户端 | Android (`SFA`) / iOS (`SFI` 免费) / macOS (`SFM`) | **严格要求机场提供原生 sing-box JSON 订阅**或靠合规工具先做外部格式转化后再导入 | 外区 App Store & GitHub Releases |
| **[Karing](/clients/karing/)**（强烈推荐替代直接上手） | 基于 sing-box 内核的跨平台开源聚合端 | Windows / macOS / Android / iOS（免费）/ Linux | **内建自动格式转化！可直接粘贴通用 Clash / V2Ray 订阅并享 sing-box 高效能核心** | `github.com/KaringX/karing` |
| **[Hiddify](/clients/hiddify/)** | 基于 sing-box 的多格式自动择优端 | Windows / macOS / Android / iOS / Linux | 自动扫描适配多种混合订阅格式并内置一键测速择优 | `github.com/hiddify/hiddify-app` |
| **[v2rayN](/clients/v2rayn/)** (7.x+) | 桌面多核跨平台旗舰 | Windows / macOS / Linux | 在程序里直接调用内置的 sing-box 核心执行 Hysteria2 / TUN 转发，极易上手 | `github.com/2dust/v2rayN` |
| **HomeProxy / [PassWall2](/clients/passwall2/)** | OpenWrt 软路由管理插件 | OpenWrt / ImmortalWrt 路由器固件 | 将 sing-box 封装为图形界面嵌入网关路由器透明转发全屋流量 | GitHub 官方固件与路由开源仓 |

---

## 二、为什么大量前沿开发者与软路由转向 sing-box？四大核心技术长处

1. **全平台真正统一的架构与极致的内存效率**：
   不像早期时代桌面一套 core、iOS 另一套引擎、安卓又单独包一套壳；sing-box 使用一致的高性能 Go 网络模型实现完整六大系统覆盖。特别是在**内存极度敏感的 iOS Network Extension（苹果对系统后台 VPN 扩展进程严卡内存上限，超标直接闪退断网）以及小内存嵌入式路由器**环境下，sing-box 的低占用率带来了极为稳健的长期在线率。
2. **`.srs` 二进制 Rule-Set 规则集与前沿协议首日兼容**：
   原生支持高度精简的 `.srs` 二进制分流数据包，支持 `Shadowsocks`、`VMess`、`VLESS` (Vision/Reality)、`Trojan`、`Hysteria2`、`TUIC` 与 **`ShadowTLS`** 等众多抗审查与强穿透加密封装层；连不少品牌测速图上出现过的新型混合传输特性也以它和 Mihomo 作为首发支持核心。
3. **统一的 `outbound / route / dns` 流水线模型**：
   sing-box 将每一个流量出站口、DNS 请求策略以及本地虚拟网卡 TUN 拦截全部视为统一逻辑管道，对喜欢自己掌控精确分流边界的技术人员来说没有晦涩隐含行为。
4. **全面兼容 Clash API 调试界面**：
   即便跑在原生态 JSON 内核里，sing-box 依然向外暴露兼容 `Yacd` / `MetaCubeXD` 的调试端口，方便在浏览器看全盘活跃链接实时去向。

---

## 三、新手如何无痛绕开原生 `JSON` 导入障碍？

当您想用上 sing-box 内核但手里的机场只发了一个「Clash 订阅链接」和「V2Ray 订阅链接」时，切忌硬把 YAML 贴进 `SFI` / `SFA` 报错崩溃，请直接用如下三条安全合规接入路径：

1. **路径一（最轻松，全系统适用）：改装 [Karing](/clients/karing/) 或 [Hiddify](/clients/hiddify/)** —— 这两款开源/正规商店客户端底层运行的就是 sing-box，但界面帮你自动完成了从 Clash/Base64 向 sing-box 规则结构的无缝翻修，粘贴常见机场链接直接用！
2. **路径二（iPhone 免费体验原生 SFI / 桌面进阶）：在机场面板查有没有原生的 `sing-box` 订阅按钮** —— 许多支持开放第三方生态的新兴与升级版机场面板现在已经直接在后台添加了 `复制 sing-box 配置` 按钮（直接导给官方 SFA/SFI/SFM 一秒成功）。
3. **路径三（自搭转换后端或利用 `Sub-Store`）**：有一定动手能力的资深玩家在本地自部署 `Sub-Store` 安全转换服务将私有机场订阅在局域网或私人服务器转化为精确 `.json` 投喂给官方原版端——**重要安全警告：千万不要随便把带有自己密码 Token 的机场原订阅网址粘贴到网上来路不明的陌生「公共在线订阅转换网站」，以防您的账户流量瞬间被站长后台记录盗刷！**（参阅 [订阅安全防伪指南](/risk/subscription-security/)）。

---

## 四、本专题延伸问题规划与关联指引

- **延伸软件比较**：需要原生直吃 Clash YAML 生态 → [Mihomo 内核档案](/clients/mihomo/)；需要带格式兼容的 sing-box 图形客户端 → [Karing](/clients/karing/) / [Hiddify](/clients/hiddify/)。
- **规划中三级选题**：*为什么原版 sing-box SFI/SFA 在苹果与安卓上比传统内核省电且内存防杀（NE 内存上限剖析）*、*sing-box 1.11+ 新版配置格式变化（`geoip/geosite` 全面迁移至 `.srs` Rule-Set）避坑指南*、*安全使用本地 Sub-Store 自转订阅喂给官方 sing-box 的完整方法*。

---

## 五、sing-box 常见问题 FAQ

1. **sing-box 究竟是一个软件还是核心引擎？和 SFA、SFI、SFM 是什么关系？**  
   sing-box 本身是新一代跨平台开源核心引擎，官方同时基于它直接维护打包了全系列原版客户端 SFA（Android）、SFI（iOS 免费）、SFM（macOS）与桌面版。

2. **为什么直接把机场的「Clash 订阅链接」贴进官方原版 sing-box (SFI/SFA) 报错无法导入？**  
   因为官方原版仅支持标准化的 sing-box JSON 架构，不直接吞吐 Clash YAML 文本。如机场未专门输出 sing-box 格式订阅，请改用同核心但带自动转换的 Karing/Hiddify，或自行本地合规转换后使用。

3. **sing-box 内核比 Mihomo 强在哪里？普通人有必要折腾吗？**  
   它拥有极致精简统一的代码架构、极低的内存占用（尤其显著优化了 iOS 与小内存软路由防崩溃表现）、`.srs` 规则匹配及最前沿的协议（如 ShadowTLS/Hysteria2）支撑。一般用户通过 Karing 或 v2rayN 即可零成本享受到这些底层性能红利。

4. **哪些常见开源客户端底层依赖 sing-box？**  
   包括 Karing、Hiddify、v2rayN 7.x+（可选切换核心）、NekoBox（需认清 GitHub 官源避开 Play 版）、HomeProxy 与 PassWall2 等软路由插件。

5. **在 iPhone 外区 App Store 下载 SFI 完全免费吗？需注意什么安全问题？**  
   SFI 在非国区商店完全免费上架，无强推广告。下载时切记外区 Apple ID 仅用于登陆应用商店，绝不要进入系统设置里的 iCloud；同时防避国区仿冒软件。

6. **小白学原生手写 sing-box JSON 难吗？**  
   从零手写完整规则和 DNS 路由管线 JSON 对无开发基础的新手门槛较高；作为普通消费者直接借助内置转化引擎的客户端（Karing/Hiddify）或选用官方已出单端订阅的机场最顺手。

---

## 六、上游专题与配置排查直达

<RelatedDocuments :links="[
  { title: '返回：代理客户端全库 (/clients/)', href: '/clients/', desc: '查看 23 款代理工具及六大平台对比矩阵' },
  { title: 'Karing 全格式客户端指南', href: '/clients/karing/', desc: '内置格式转换器，零门槛上手 sing-box 引擎首推' },
  { title: 'Hiddify 跨平台客户端指南', href: '/clients/hiddify/', desc: '同样基于 sing-box 且极简自动择优的开源方案' },
  { title: 'Mihomo 内核对比档案', href: '/clients/mihomo/', desc: '对比分析两大主流现代开源引擎适用边界' },
  { title: '订阅安全与防转换泄密指南', href: '/risk/subscription-security/', desc: '为什么千万不要乱用陌生的在线公开订阅转换器' }
]" />
