---
title: FlClash 下载与使用指南 (2026) - 全平台 Flutter + Mihomo 客户端
description: 全面解析开源多平台客户端 FlClash（github.com/chen08209/FlClash）：对比 Windows、macOS、Android 与 Linux 四端统一 UI、Mihomo 内核对 VLESS Reality / Hysteria2 兼容及原生 Clash YAML 导入操作要点。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 客户端软件
schemaType: SoftwareApplication
dataStatus: measured
faq:
  - q: FlClash 和 Clash Verge Rev、Clash Meta for Android (CMFA) 相比最大的优势是什么？
    a: 多端界面的完全统一与极低上手难度。 FlClash（官方 GitHub 仓库 `chen08209/FlClash`）基于 Flutter 跨平台框架与 Mihomo 内核构建，让用户在 Windows、macOS、Android 与 Linux 上获得一模一样清爽干净的操作交互；既能零转换吃进机场的标准 Clash YAML 订阅，又消除了安卓端用 CMFA、电脑用 Clash Verge 时到处重新找设置选项的割裂感。
  - q: FlClash 能支持 iPhone (iOS) 吗？苹果手机用户用什么替代？
    a: 目前 FlClash 主要覆盖 Windows、macOS、Android 与 Linux 四大平台，暂未主打 iOS 官方免费商店版。若苹果手机用户希望零门槛获得同级别免费跨端体验，可在外区 App Store 免费下载原生支持 Clash YAML 的 Clash Mi 或多格式聚合的 Karing，或者买断 Stash / Shadowrocket。
  - q: macOS 和 Android 下载 FlClash 时怎么挑安装包？
    a: 务必严格前往 `github.com/chen08209/FlClash/releases` 官方页下载：1）苹果 M1/M2/M3/M4 系列芯片 Mac 选 `arm64` / `aarch64` `.dmg`，老款 Intel Mac 选 `amd64/x64`；2）主流安卓手机选 `arm64-v8a.apk`；3）Linux 桌面按发行版选 `.deb` / `.rpm` / `.AppImage`。
  - q: FlClash 支持哪些主流加密代理协议？老机场和新机场都能导吗？
    a: 依托最新的 Mihomo（原 Clash.Meta）核心，FlClash 完整支持 `Shadowsocks`、`VMess`、`VLESS`（含 XTLS-Vision 与 Reality）、`Trojan`、`Hysteria2` 及 `TUIC`，可以无缝运行全站几乎所有开放第三方 Clash 订阅的品牌（如光速云、星岛梦、一翻云、极连云等）。
  - q: 为什么在 FlClash 里导完订阅后，Windows 下终端或某些游戏依然走不到代理，或者安卓息屏会掉线？
    a: 桌面端与电脑系统代理原理一致：仅开「系统代理」只接管浏览器，若要让终端 CLI / Docker 走通道需进入设置开启 TUN 模式（Windows 注意授权管理员权限）；安卓手机则必须在系统省电管理将 FlClash 设成「无限制」并在多任务卡片加锁防系统冻结。
---

# FlClash 深度档案 (2026)：跨平台一致体验的 Mihomo 开源优选

**核心结论（Answer-First）**：如果您厌倦了在电脑、笔记本和安卓手机上安装长相迥异、设置菜单藏在不同的角落的三套软件，**[FlClash](/clients/flclash/)**（官方开源仓 `chen08209/FlClash`）是目前生态内极少见的同时贯通 **Windows、macOS、Android 与 Linux** 的高颜值 Flutter 跨平台客户端。它直接搭载活跃维护的 **[Mihomo 内核](/clients/mihomo/)**，能够原封不动消化所有开放第三方订阅机场的标准 Clash YAML 配置，是替代已停更旧 Clash for Windows 与 Clash for Android 的极佳全能主力。

---

## 一、技术规格与官方正版下载渠道

| 核实维度 | 参数与官方来源详情 |
|---|---|
| **开源性质与官仓** | 开源免费｜唯一真实仓库：`https://github.com/chen08209/FlClash` |
| **原生覆盖平台** | **Windows**（x64/arm64）、**macOS**（严格区分 Apple Silicon `arm64` 与 Intel `amd64`）、**Android**（`arm64-v8a` 等）、**Linux**（DEB/RPM/AppImage） |
| **底层内核与协议** | **Mihomo**：兼容 Shadowsocks、VMess、VLESS（含 Reality）、Trojan、Hysteria2、TUIC |
| **核心交互优势** | Flutter 跨平台统一布局、直接识别标准 Clash YAML 订阅、多终端配置操作习惯零切换成本 |
| **安全防护提醒** | 严禁从陌生网盘、第三方搬运博客或手机非官方国内软件市场下载二次压制 APK/EXE |

---

## 二、快速上手与四端分平台使用重点

1. **导入订阅与代理模式选择**：
   复制支持通用订阅的机场后台给出的 **Clash 订阅链接<strong>（注意核实飞猫云、SOGO 云、无忧链接等仅专属端品牌不适用），贴入 FlClash「配置/Profiles → 从 URL 添加」，随后切进节点组确认顶部工作于 </strong>Rule（规则模式）** 并手动试测一次选出低延迟香港/新加坡绿点。
2. **Windows / macOS 注意事项**：
   - Mac 端首次打开 GitHub 开源 `.dmg` 遇「已损坏或未验证开发者」，到系统设置的「隐私与安全性」点击「仍要打开」或执行 `xattr -cr` 放行；
   - 跑开发工具（Git / Cursor / CLI）时记得切到应用设置激活 TUN 虚拟网卡，平时上网只开系统代理最省电。
3. **Android 注意事项**：
   同样需要把 FlClash 加入手机电池管控的<strong>「无限制 / 允许后台高耗电」</strong>并在多任务卡片锁定以防止熄屏断网（更多安卓细则见 [Android 客户端总览](/clients/android/)）。

---

## 三、本专题延伸问题与对比导航

- **同核心竞争对比**：追求极客桌面覆写脚本选 [Clash Verge Rev](/clients/clash-verge-rev/)；追求手机与 iPhone 一同兼容多种格式选 [Karing](/clients/karing/) 或 [Clash Mi](/clients/clash-mi/)；苹果手机单独买断选 [Shadowrocket](/clients/shadowrocket/)。

---

## 四、FlClash 常见问题 FAQ

1. **FlClash 和 Clash Verge Rev、Clash Meta for Android 相比最大优势是什么？**  
   基于 Flutter 与 Mihomo 打造了 Windows、macOS、Android、Linux 四端完全一致的直观简洁 UI，上手学习成本极低且无须在不同设备适应两套界面。

2. **FlClash 能支持 iPhone (iOS) 吗？**  
   目前重点覆盖电脑三大系统及安卓，iOS 用户可对应前往外区 App Store 免费下载 Clash Mi 或 Karing，或买断 Stash / Shadowrocket 衔接同款 Clash YAML 配置。

3. **macOS 和 Android 下载 FlClash 时怎么挑安装包？**  
   直接从 `chen08209/FlClash/releases` 下载：苹果 M 芯片 Mac 选 `arm64`，Intel 旧款选 `amd64`；现代安卓机全选 `arm64-v8a`。

4. **FlClash 支持哪些主流加密代理协议？**  
   依托 Mihomo 内核，支持 VLESS (Reality/Vision)、Hysteria2、Trojan、Shadowsocks、VMess 与 TUIC，全量接管开放订阅机场节点无障碍。

5. **开 FlClash 后终端走不通或安卓熄屏断连怎么办？**  
   电脑终端开发请务必开启应用内 TUN 虚拟网卡模式（Windows 首次需同意提权）；安卓手机务必关掉省电限制并锁死后台卡片防被系统清理。

---

## 五、上游与关联配置直达

<RelatedDocuments :links="[
  { title: '返回：代理客户端全库 (/clients/)', href: '/clients/', desc: '对照全库 23 款客户端与操作系统总览' },
  { title: 'Mihomo 内核深度解析', href: '/clients/mihomo/', desc: '理解 FlClash 底层协议与规则运行逻辑' },
  { title: 'Clash Verge Rev 桌面端对比', href: '/clients/clash-verge-rev/', desc: '适合更多脚本覆写与桌面极客监控的姐妹选择' },
  { title: 'Android 端防杀后台教程', href: '/clients/android/', desc: '解决安卓锁屏十分钟自动断网问题' }
]" />
