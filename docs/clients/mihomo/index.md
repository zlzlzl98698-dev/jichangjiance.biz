---
title: Mihomo (原 Clash.Meta) 内核技术档案 (2026) - 协议扩展、Sniffer 嗅探与 .mrs 规则集
description: 全面解析驱动现代 Clash 生态的开源代理引擎 Mihomo（原 Clash.Meta）：对比已归档停更的老版 Clash Premium 核心，深挖 VLESS Reality/Vision、Hysteria2、TUIC、Fake-IP DNS、TLS SNI 域名嗅探与二进制 .mrs 规则优化架构。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 客户端软件
dataStatus: measured
faq:
  - q: Mihomo 内核跟大家嘴里经常念的「Clash」和「Clash.Meta」到底是不是同一个东西？
    a: 是演进延续关系！原本的开源核心 Clash 及其闭源分支 Clash Premium 早前均已归档停更删库。在原体系之外成长起来的开源社区增强内核 `Clash.Meta` 于 2023 年底更名为 Mihomo（官方仓库 `MetaCubeX/mihomo`），目前 Clash Verge Rev、FlClash、Clash Mi、CMFA、OpenClash 以及 Nikki 底层全部都在调用和驱动着这个内核。
  - q: Mihomo 内核是给我直接双击打开的一个桌面应用程序吗？
    a: 不是。Mihomo 本身只是一个没有图形界面的后台控制台核心引擎（Proxy Core），负责真实网络数据包加解密和分流；普通用户需要安装包裹了它的可视化图形端（如 Windows/Mac 选 Clash Verge Rev 或 FlClash，安卓选 FlClash / CMFA，软路由选 OpenClash / Nikki）来管理和操控这个内核。
  - q: 相比早已经停更的旧 Clash 内核，升级使用 Mihomo 带来的最大体验提升有哪些？
    a: 主要有四大代际飞跃：1）原生全面支持现代高隐蔽高效率协议（VLESS-Reality、XTLS-Vision、Hysteria2、TUIC v5 等，旧版 Clash 导入这类机场会彻底空白）；2）支持高性能 `.mrs` 二进制规则集（Rule-Set），比过去动辄上万行的纯文本 YAML 规则省内存且启动极快；3）极精细的 Sniffer 域名嗅探，TUN/软路由流量防漏网；4）完善且强化的 Fake-IP + 并发 DNS 路由体系。
  - q: 什么是 Mihomo 配置文件里的「Sniffer 域名嗅探」？为什么开启后用 AI 和流媒体稳很多？
    a: 当使用 TUN 虚拟网卡、软路由或者某些直接连接 IP 缓存的 App 联网时，到达核心的请求数据包里只有数字 IP 而没有域名（这会造成大量基于 `DOMAIN-SUFFIX` 编写的 OpenAI / Netflix 分流规则无法命中而走错线路！）。Mihomo 开启 Sniffer 后，会自动窥探 TLS 握手里的 SNI 信息或 HTTP Host，在本地还原出真实域名再套用规则匹配，彻底避免规则漏网。
  - q: 为什么有些机场测速截图出现了 `AnyTLS`，我的 Mihomo 内核需要保持最新才能用吗？
    a: 是的！像我们在光速云目录 MiaoKo 70 节点测试图中曾见到过的 `AnyTLS` 以及持续演进的 VLESS/Shadowsocks 传输扩展，都需要较新版本的 Mihomo 稳定版（或 Alpha 预览核心）才能正确识别与握手。在 Clash Verge Rev 等桌面客户端的「内核切换」设置里保持内核随稳定版本稳步更新是个极好习惯。
  - q: 应该去哪里核查 Mihomo 核心原汁原味的官方发布与源码？
    a: 唯一官方开源代码与发行仓库位于 GitHub `https://github.com/MetaCubeX/mihomo`（连同官方完整文档与 Wiki）。绝大多数桌面端内置「一键切换/检查更新内核」按钮都会直接对接这里拉取，若需手工替换软路由内核同样请核对该官方仓及对应 CPU 架构哈希值。
---

# Mihomo 内核 (原 Clash.Meta) 技术档案 (2026)：现代 Clash 生态的技术基石

**核心结论（Answer-First）**：当您打开 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Clash Mi](/clients/clash-mi/) 或软路由 [OpenClash](/clients/openclash/) 时，真正负责数据加密隧道与智能分流的幕后核心正是 **[Mihomo](/clients/mihomo/)**（原名 Clash.Meta，唯一开源官仓 `MetaCubeX/mihomo`）。相较于早已归档停更的早期老 Clash 内核，Mihomo 实现了对 **VLESS Reality、Hysteria2、TUIC** 等现代协议的全面接纳，并以 **TLS SNI 域名嗅探（Sniffer）**、**高性能 `.mrs` 规则集**与 **强化 Fake-IP DNS 矩阵**，构成了当下国内兼容性最广、机场下发 YAML 订阅支持度最高的开源技术底座。

---

## 一、底层引擎定位与全系兼容生态表

| 生态属性维度 | 技术细节与关联项目 |
|---|---|
| **引擎官方定位** | 开源代理核心（Proxy Core，GPL-3.0 协议），提供标准化 RESTful API 供各类前端界面调测 |
| **唯一官方仓库** | `https://github.com/MetaCubeX/mihomo` |
| **驱动的图形客户端全景** | **桌面端**：[Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[v2rayN](/clients/v2rayn/)（支持切换接入）、[Clash Mi](/clients/clash-mi/)<br>**Android**：[FlClash](/clients/flclash/)、[CMFA](/clients/android/)、[Clash Mi](/clients/clash-mi/)<br>**iOS**：[Clash Mi](/clients/clash-mi/)（外区免费；另 Stash 为兼容 YAML 语法的苹果自研引擎）<br>**OpenWrt 软路由**：[OpenClash](/clients/openclash/)、`Nikki`（需 OpenWrt 24.10+） |
| **完整支撑的协议族** | `Shadowsocks` (含 SS2022)、`VMess`、`VLESS` (XTLS-Vision / Reality)、`Trojan`、`Hysteria` / `Hysteria2`、`TUIC`、`WireGuard` 及新版传输特性（如 `AnyTLS` 需匹配新核） |

---

## 二、Mihomo 对比停更旧核心的四大代际突破

### 1. 告别「订阅空白」：全面支持 Reality 与 Hysteria2
2024 年之后的新建与主流升级机场大量部署了针对 TLS 指纹抗干扰优化的 **VLESS-Reality** 以及针对跨国弱网防丢包的 **Hysteria2 / TUIC**（例如一翻云、灵动云、无忧链接部分线路等测试归档均可印证）。如果您电脑里还保留着早期停更的老版 `Clash for Windows` 或老版本内核，拉取包含这些新协议字段的 YAML 配置时会直接无声跳过或报错崩溃，升级换代至基于 Mihomo 的客户端是唯一稳妥路线。

### 2. `.mrs` 二进制 Rule-Set 规则集（内存暴降、秒级启动）
过去为了分流国内外数万个网站，YAML 配置文件动辄塞进几十万字纯文本 `DOMAIN-KEYWORD`、`IP-CIDR`，低配安卓手机或 256MB 内存路由器加载一次卡半分钟甚至直接内存溢出（OOM）崩溃。Mihomo 引入的 **`rule-providers` + `.mrs` 高压缩前缀树二进制规则文件** 让规则在毫秒级完成加载与 O(1) 级路由查找，大幅提升移动端续航与软路由稳定性。

### 3. `Sniffer` 域名嗅探技术（拯救 TUN 与软路由分流）
当流量进入虚拟网卡（TUN 模式）或 OpenWrt 路由器透明网关时，很多手机 App 或操作系统底层调用往往直接拿着提前查好的 IP 地址发起握手而不带明文域名。一旦缺失域名线索，`OpenAI` 或 `Netflix` 等精细域名规则就会失效！Mihomo 内建的 **Sniffer 引擎**能够在零配置干预下直接解析 TLS ClientHello 握手里的 **SNI 服务器名称** 与 HTTP Header Host，将「死 IP 连接」瞬间还原成精确域名送入预期分流组。

### 4. 分流 DNS 架构（`Fake-IP` + `Respect-Rules` 防泄漏）
支持精细化的 `nameserver-policy` 与 `proxy-server-nameserver` 分层解析机制：国内网站走国内高速本地直连 DoH 返回最快就近 CDN，境外未知与敏感服务则留给 `Fake-IP` 或可信加密海外 DoH 从远程节点一并解出，既防范国内 CDN 调度到美国导致看 B 站卡顿，又死死堵住本地运营商 DNS 污染与泄漏漏洞（参考 [DNS 检查实操指南](/guides/dns-and-ip-check/)）。

---

## 三、Mihomo 内核 vs sing-box 内核怎么抉择？

| 决策视角 | [Mihomo (Clash.Meta)](/clients/mihomo/) | [sing-box](/clients/sing-box/) |
|---|---|---|
| **订阅获取顺滑度** | **碾压级友好**：当前几乎所有开放第三方订阅机场原生直接吐出标准 Clash YAML | 原生客户端吃独特 JSON，若机场没做单独输出需靠 Karing/Hiddify 转换 |
| **内存与极客能效** | 桌面端极其充裕，`.mrs` 优化后移动与中高端路由同样流畅 | 全平台极致底层优化、单一强一致路由体系，特别受到新式低内存路由喜爱 |
| **普通人首选建议** | 有标准 Clash 订阅无脑入 Mihomo 家族（Clash Verge Rev / FlClash / OpenClash） | 用 Karing / Hiddify 多核聚合端，或高阶玩家手写统一 JSON 路由库 |

---

## 四、本专题延伸问题与进阶资源

- **关联内核与实践指南**：对照另一大核心引擎 → [sing-box 技术档案](/clients/sing-box/)；查看 Mihomo 如何配合规则配置运作 → [Clash 分流规则教程](/guides/clash-rules/) 与 [TUN 模式讲解](/guides/tun-mode/)。
- **规划中三级选题**：*Mihomo `respect-rules` DNS 设置为什么能彻底解决海外网盘解析不准问题*、*如何把老版本万行文本 Clash 规则无痛替换成轻量 `MetaCubeX .mrs` 规则集*、*OpenClash 升级 Mihomo 内核后部分老旧节点 `skip-cert-verify` 兼容排查*。

---

## 五、Mihomo 内核常见问题 FAQ

1. **Mihomo 内核跟大家平时说的「Clash」和「Clash.Meta」是什么关系？**  
   原始 Clash 及 Clash Premium 已归档停更。社区主线延续引擎 Clash.Meta 后更名为 Mihomo（官方仓 `MetaCubeX/mihomo`），目前主流开源 GUI 与软路由插件都在调用这一引擎。

2. **Mihomo 内核是给我直接双击打开的一个桌面应用程序吗？**  
   不是。它只是后台无界面的核心转发程序；普通用户应安装调用它的桌面或移动端壳（例如 Clash Verge Rev、FlClash、Clash Mi、CMFA、OpenClash）。

3. **相比已经停更的旧 Clash 内核，升级使用 Mihomo 带来的最大体验提升有哪些？**  
   原生支持 VLESS-Reality 与 Hysteria2 新协议（旧版完全不认）、`.mrs` 二进制高速规则极省内存、`Sniffer` 精准防规则漏网以及强化的分流 DNS 防泄漏体系。

4. **什么是 Mihomo 配置里的「Sniffer 域名嗅探」？为什么开启后用 AI 和流媒体稳很多？**  
   因为开启 TUN 模式或路由器代理时大量 App 只传目标 IP 不传域名，Sniffer 能从 TLS SNI 自动提取出真实域名重新匹配分流策略组，大幅降低 AI/流媒体错走直连或香港的失误率。

5. **为什么有些机场出现 `AnyTLS` 协议需要保持新版内核？**  
   新传输包装与协议演进（如光速云部分测试图涉及 `AnyTLS`）率先落地在最新社区内核迭代版本中，在桌面客户端内核页面及时跟随官方正式稳定版升级可确保持久高兼容。

6. **应该去哪里核查 Mihomo 核心的官方发布与源码？**  
   唯一官方仓库为 GitHub **`MetaCubeX/mihomo`**，一切下载与核对二进制校验码（SHA256）均以该官方库 Release 为准。

---

## 六、上游专题与配置直达

<RelatedDocuments :links="[
  { title: '返回：代理客户端全库 (/clients/)', href: '/clients/', desc: '查看驱动在 Mihomo 与 sing-box 之上的全 23 款工具' },
  { title: 'Clash Verge Rev 专题教程', href: '/clients/clash-verge-rev/', desc: 'Windows/macOS/Linux 最主流 Mihomo 图形界面实践' },
  { title: 'sing-box 统一内核对比', href: '/clients/sing-box/', desc: '了解下一代全端统一 JSON 代理引擎优势差异' },
  { title: 'Clash 分流规则与策略组编写', href: '/guides/clash-rules/', desc: '掌握 Rule-Set、Sniffer 与 AI 专用组配置实战' },
  { title: 'OpenWrt 软路由生态', href: '/clients/openwrt/', desc: '查看路由器上的 Mihomo 插件 OpenClash 与 Nikki 24.10+ 要求' }
]" />
