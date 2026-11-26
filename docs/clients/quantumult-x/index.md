---
title: Quantumult X (圈 X) 指南 (2026) - iOS 高阶分流、Rewrite 重写与转换兼容注意
description: 详尽解析 iOS 经典买断制软件 Quantumult X（圈 X）：独立 QX 配置规则与 Rewrite/Task 脚本生态、外区 App Store 买断安全规范、无法直接导入原始 Clash YAML 的配置边界以及脚本文档防范安全准则。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 客户端软件
schemaType: SoftwareApplication
dataStatus: measured
faq:
  - q: Quantumult X (圈 X) 买完后能直接把我手头的「Clash 订阅链接」粘贴导入就上网吗？
    a: 不能！这是新手买 Quantumult X 时最容易卡死的门槛！ Quantumult X 使用的是一套完全独立、语法自成体系的配置文件与规则语法（QX 规范），它无法直接读懂并导入标准的 Clash YAML 文件！要么您在购买的开放订阅机场后台寻找是否有专属的一键「导出到 Quantumult X / 圈 X 订阅」按钮，要么就得配合可信的本地工具（如自建 Sub-Store）转换后方可引入节点（纯懒人免折腾依然优先选 Shadowrocket 或 Clash Mi / Stash）。
  - q: 圈 X 最出名的是什么功能？为什么很多资深苹果用户极其偏爱它？
    a: 在一众苹果客户端中，Quantumult X 围绕「极其活跃丰富的 Rewrite（请求重写）/ MitM 解密去广告 / Task 定时签到脚本社区」闻名，同时搭载了高度细粒度且美观直观的节点策略分流界面、内置 DoH/DoT 自定义 DNS 策略与稳定 iCloud 配置跨机同步，极受喜欢深入折腾去开屏广告、界面微调与脚本玩法的进阶苹果玩家欢迎。
  - q: Quantumult X 目前支持最新的 Hysteria2 和 VLESS Reality 机场协议吗？
    a: 购买新机场前务必与当前最新协议核实！ 依据软件特性说明，Quantumult X 兼容 `Shadowsocks`、`VMess`、`Trojan` 与部分配置规范下的 `VLESS`，但其自研闭源核心在面对部分极新前沿传输协议或特定机场复杂 Reality 参数时，兼容广度通常略保守于开源更新速度飞快的 Shadowrocket 或 Mihomo/sing-box（Stash/Karing/Clash Mi）。购置搭配圈 X 的机场建议先核查是否具备标准 Trojan/SS/兼容节点选项。
  - q: 在社区（比如 GitHub/Telegram）找别人写的 QX 去广告与解锁 Rewrite 远程脚本库，直接引用安全吗？
    a: 必须保持高度安全警惕！ Rewrite 脚本与 MitM 功能在技术上具有读取和修改 HTTP/HTTPS 通信内容的高权限。请千万不要盲目订阅来源不明的未知远程重写库，极少数恶意脚本存在注入隐藏跳转、盗取特定站点网页授权 Cookie 的实质危险；日常仅开启基础分流与经过安全极客长期审查的知名公开简洁配置即可。
  - q: 在国区 App Store 搜得到 Quantumult X 吗？购买需要注意什么苹果安全红线？
    a: 同样已从中国大陆区商店全面下架，必须使用非中国区（如美区/港区）Apple ID 在官方 App Store 一次性买断下载；严格遵守外区 ID 只在「App Store 应用商店右上角切换下载、下载完切回日常国区、死禁登录桌面灰色系统设置 iCloud」的铁律防锁机！
---

# Quantumult X (圈 X) 技术档案 (2026)：分流脚本、独立语法与安全守则

**核心结论（Answer-First）**：<strong>[Quantumult X](/clients/quantumult-x/)（简称圈 X）</strong>是 iOS 历史上最具极客定制美感的买断制付费网络工具之一，以丰富直观的分流界面、自定义 DoH/DoT 以及活跃的 `Rewrite` 请求重写去广告与 `Task` 自动化脚本闻名。但准备购入前必须认清两道客观技术门槛：**第一，它采用完全独立的配置体系，不原生直接兼容 Clash YAML 订阅（必须机场单独提供 QX 格式或自行合规安全转换）；第二，面对 `VLESS Reality` 等部分前沿协议兼容性不如开源/小火箭宽泛，且盲目引入陌生高权限远程 Rewrite 脚本存在显著隐私安全风险。**

---

## 一、技术规格与能力定位边界

| 评估维度 | 官方与实操核实说明 |
|---|---|
| **获取平台与商业模式** | 非中国区 Apple App Store **付费买断**（`id1443988620`）；覆盖 iPhone / iPad |
| **自研闭源核心兼容协议** | 稳妥兼容 **`Shadowsocks`、`VMess`、`Trojan`** 及 **部分配置下的 `VLESS`**（复杂前沿协议需单独逐一验真） |
| **配置文件导入规则** | **不兼容直接贴入原始 Clash YAML**！必须有机场专供的 QX 节点列表格式，或先借本地安全工具转译导入 |
| **标志性进阶强项** | 极高自由度的 `Rewrite`（请求重定向/去开屏弹窗）、`MitM`、定时 `Task`、`DoH/DoT` 与 `iCloud` 配置云同步 |
| **安全警告要点** | 1）禁登共享外区号进手机设置 `iCloud`；2）**绝不盲目订阅高权限来历不明第三方 GitHub Rewrite 重写库**；3）不可用于仅官方专属端机场 |

---

## 二、横向对比：选圈 X、选小火箭还是选 Stash/免费端？

- **完全不想自己折腾转换语法、只想接管全协议（Reality/Hysteria2）**：选 **[Shadowrocket (小火箭)](/clients/shadowrocket/)**（买断全能）；
- **电脑跑 Clash、手机只想原封不动接吃标准 YAML 订阅**：付费选 **[Stash](/clients/stash/)**，零预算免费选外区 **[Clash Mi](/clients/clash-mi/)** 或 **[Karing](/clients/karing/)**；
- **热爱研究手机 App 请求抓改去广告脚本、手里机场提供稳妥 QX/SS/Trojan 节点**：**Quantumult X** 在视觉交互和脚本玩法上的精细度极富乐趣。

---

## 三、Quantumult X 常见问题 FAQ

1. <strong>Quantumult X 买完后能直接把「Clash 订阅链接」粘贴导入就上网吗？</strong>  
   不能。圈 X 完全采用独立语法体系而不识别原始 Clash YAML 配置文件；导入前需确认机场官网有专门的「Quantumult X / 通用列表导出」按钮，或自己通过本地自部署合规工具转换格式。

2. **圈 X 最出名的是什么功能？为什么很多资深苹果用户偏爱它？**  
   除了高颜值策略分流面板和 iCloud 同步之外，最突出的是围绕 `Rewrite` 请求重写与 `Task` 脚本形成的极丰富定制去广告生态与精密的 DoH/DoT 控制。

3. **Quantumult X 目前支持最新的 Hysteria2 和 VLESS Reality 机场节点吗？**  
   购置需核实机场协议列表：对传统 Shadowsocks、VMess、Trojan 及部分标准 VLESS 兼容良好，面对部分前沿复杂 Reality 或最新 UDP 协议拓展时支持广度略不如开源引擎和 Shadowrocket 激进。

4. **在网络找别人写的去广告 Rewrite 远程脚本库安全吗？**  
   需高度谨慎审阅来源。因为请求重写叠加 MitM HTTPS 解密具备直接查看及修改通信明文的极高权限，绝对不可挂载来路不明、未经检验的陌生 GitHub 重写规则链接。

5. **在国区 App Store 搜得到 Quantumult X 吗？购买有何防坑？**  
   国内区均已下架，必须切美区等外区 App Store 账号购买买断。切记外区账号仅用于蓝色应用商店右上角切换，严禁登录手机桌面「设置」里面的系统 iCloud。

---

## 四、上游与替代导航直达

<RelatedDocuments :links="[
  { title: '返回：iOS 客户端总览 (/clients/ios/)', href: '/clients/ios/', desc: '查看苹果全系列免费与买断制工具横向对比表' },
  { title: 'Shadowrocket (小火箭) 档案', href: '/clients/shadowrocket/', desc: '全协议支持广度最高的大众 iOS 首选' },
  { title: 'Stash 苹果原生 Clash 方案', href: '/clients/stash/', desc: '无需配置转换即可直吃 Clash YAML 规则集' },
  { title: '订阅安全与防转换泄密指南', href: '/risk/subscription-security/', desc: '彻底规避恶意远程重写脚本与不安全公用在线转换器' }
]" />
