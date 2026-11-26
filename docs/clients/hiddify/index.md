---
title: Hiddify 下载与使用教程 (2026) - 五大平台多格式自动切换与 sing-box 客户端
description: 全面介绍全平台开源客户端 Hiddify（hiddify/hiddify-app）：覆盖 Windows、macOS、Android、iOS 与 Linux 五端下载源、自动识别 Clash/V2Ray/sing-box 混合格式订阅、SSH 隧道特色协议及自定义加密订阅限制提醒。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 客户端软件
schemaType: SoftwareApplication
dataStatus: measured
faq:
  - q: Hiddify（hiddify-app）最核心的卖点是什么？适合哪类人？
    a: 最大的核心便利在于全五端通吃（Windows / macOS / Android / iOS / Linux）+ 无需关心机场下发订阅是什么格式！ Hiddify 基于先进的 `sing-box` 内核，能够自动识别并发解析 Clash YAML、V2Ray Base64 与原生 sing-box JSON 多种订阅文件，界面内置「一键智能测速选择最快节点」以及常用地区规则预设，极其适合跨多端且不想手动研究格式转换的新手用户。
  - q: Hiddify 和 Karing 都是基于 sing-box 且都跨五端免费，它们该怎么选？
    a: 两者均为优异且活跃更新的 sing-box 系多平台客户端：Hiddify 界面更偏简洁一键自动优选开关模式、支持包含 SSH 在内的广泛特性并面向全球多语种（带便捷区域预设）；而 Karing 在多份机场订阅聚合、细粒度本地规则覆写及针对中文国内网络习惯优化（含内置 DNS 诊断面板）上表现更接地气。
  - q: 使用 Hiddify 导入某家机场的订阅时为什么会提示无法解析或节点不全？
    a: 有两种主要可能：1）该机场属于仅支持官方专属客户端的服务（例如飞猫云、隐形人、SOGO 云、全球云、闪跃等），根本不开放通用第三方订阅格式；2）极个别机场采用了高度定制或自创的私有加密订阅参数格式，超出了第三方通用转译规则识别范畴（此时应回机场面板尝试选用标准 `Clash` 或 `sing-box` 原始格式入口，或换用对应原生 Mihomo 端）。
  - q: iPhone 用户在外区 App Store 可以直接下载免费使用 Hiddify 吗？
    a: 可以！Hiddify 上架于非中国区 App Store 供 iOS/iPadOS 用户免费下载；Android 用户除可前往 `hiddify/hiddify-app` GitHub Releases 直接抓对应 `arm64-v8a.apk` 外，也需同步做好国产手机电池防杀后台设置；切记苹果切外区号时只能登入 App Store，不可登系统设置 iCloud。
  - q: Hiddify 默认打开后的「地区模式」选不对，会把我微信和国内访问也全拉去绕地球一圈吗？
    a: 一定会！这是一个高发设置误区！ Hiddify 因服务全球多地区用户，初次启动时设置里的 `Region（地区预设）` 一定要准确设为您实际所在的区域 `China (cn)`，这样它内置的分流表才会自动放行中国大陆国内网站直连；若设成其他地区（Other），国内淘宝微信不仅走代理变慢，还会白白扣光流量配额！
---

# Hiddify 全平台深度指南 (2026)：自动适配多格式与 sing-box 轻量化极简方案

**核心结论（Answer-First）**：**[Hiddify](/clients/hiddify/)**（官方仓库 `hiddify/hiddify-app`）是一款基于现代 **[sing-box 内核](/clients/sing-box/)** 打造的完全开源跨五端客户端，横跨 **Windows、macOS、Android、iOS 与 Linux**。它的核心强项是**打破订阅格式壁垒与自动优选故障转移**：无论手里拿的是 Clash YAML、V2Ray 通用链接还是原生 sing-box 订阅，粘贴即可自动转化；但**初次使用必须先在设置确认区域规则设为 `China`（以保国内网站直连），同时留意个别私有格式加密订阅可能无法被通用解析识别的边界**。

---

## 一、软件技术档案与支持概况

| 项目属性 | 详实规格核对 |
|---|---|
| **开源许可与官方仓** | 开源免费｜GitHub 官方源：`https://github.com/hiddify/hiddify-app` |
| **全平台覆盖** | Windows、macOS（区分芯片架构）、Android（`.apk`）、iOS（外区 App Store）、Linux |
| **底层代理引擎** | **sing-box** |
| **协议覆盖与亮点** | `VLESS`、`VMess`、`Trojan`、`Shadowsocks`、`Hysteria2`、`TUIC`、`SSH`；支持一键自动延迟择优与故障切换 |
| **兼容性核心边界** | 支持大多数开放标准 Clash/V2Ray/sing-box 订阅的机场（如光速云、星岛梦、一翻云）；不兼容仅专属客户端机场及个别私有定制格式订阅 |

---

## 二、新手避坑 3 步关键设置（必查 `Region` 与 `代理模式`）

1. **绝对不能忘的第一步：设置 `Region = China`**  
   装好首次打开 Hiddify 后，点进右上/左侧 **`配置/Config Options → 地区 (Region)`**，将其确认为 **`中国 (China)`**。这一开关会自动激活大陆常见域与 GeoIP 绕过规则，保证打开国内银行、百度、微信、网盘全速直连不扣节点流量！
2. **理解 `系统代理` vs `VPN (TUN)` 运行切换**：
   在 Hiddify 首页连接按钮上方，提供不同模式选择：日常网页冲浪选 **`System Proxy（系统代理）`**；需要全盘接管电脑开发终端 Git/Docker 或安卓移动端全程守护，直接切换选 **`VPN`（即 TUN 模式，Windows 需授予管理员运行权限）**。
3. **验证自动择优切节点行为**：
   Hiddify 习惯优先使用「Automatic（自动择优）」组并自动切换低延迟点。如果日常使用 **ChatGPT / Claude / Gemini** 发现香港因延迟最低总是被自动选上导致 `403`，请在「Proxies」手动选点界面点定一台可用的 **新加坡、日本或美西节点** 而别留给自动选择跳来跳去。

---

## 三、本专题关联对比与延伸

- **同内核姊妹优选**：中文国内场景生态分流更顺手的多端端 → [Karing 指南](/clients/karing/)；纯原生极简 JSON 控 → [sing-box 官方版](/clients/sing-box/)。

---

## 四、Hiddify 常见问题 FAQ

1. **Hiddify 最核心的卖点是什么？适合哪类人？**  
   横跨 Windows/macOS/Android/iOS/Linux 全五大系统开源免费，底层调用 sing-box 引擎能够自动识别转化 Clash/V2Ray/sing-box 等多种订阅格式并自动测速连接，极适合不想折腾格式问题的新手用户。

2. **Hiddify 和 Karing 都是基于 sing-box 且全五端免费，该怎么选？**  
   Hiddify 界面极其精简且带国际化全局自动测速模式；Karing 则对中文多订阅聚合、本地可调 DNS 诊断及精细分流切换优化得更深入。

3. **导入某家机场订阅时提示无法解析或节点不全是怎么回事？**  
   排除掉飞猫云等仅专属客户端品牌之外，部分采用小众自定义加密接口下发的订阅链接可能不被通用逻辑自动译出，回到机场后台换复制标准 `Clash` 或 `sing-box` 订阅链接即可。

4. **iPhone 用户在哪里免费下载 Hiddify？**  
   需切到非中国区（如美区/港区）App Store 商店免费搜索获取，严格注意切外区账号不可登陆进手机系统设置的 iCloud。

5. **Hiddify 初次安装完连接发现打开淘宝和微信很慢、还疯狂耗流量怎么办？**  
   检查软件 Config Options 设置里的地区预设（`Region`），确认已从默认的 Other 正确改成 **`China`**，以确保开启国内地址自动直连。

---

## 五、上游与关联配置直达

<RelatedDocuments :links="[
  { title: '返回：代理客户端全库 (/clients/)', href: '/clients/', desc: '查看全平台 23 款代理软件对比检索矩阵' },
  { title: 'Karing 跨平台客户端指南', href: '/clients/karing/', desc: '同样基于 sing-box、更适合中文分流生态的免费优选' },
  { title: 'sing-box 内核技术档案', href: '/clients/sing-box/', desc: '了解 Hiddify 背后的统一架构与 .srs 规则技术' },
  { title: '订阅导入失败与格式异常排查', href: '/troubleshooting/subscription-failed/', desc: '排查网络屏蔽拉取失败或格式错配问题' }
]" />
