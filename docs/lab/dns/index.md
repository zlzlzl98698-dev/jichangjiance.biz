---
title: 机场 DNS 检测 - DNS 泄漏、Fake-IP 机制与解析污染排查
description: 说明代理客户端中的 Fake-IP 与 Redir-Host 机制、DNS 泄漏原因、本地 DoH 配置原则及 YouTube 送中与 DNS 的关联。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 检测实验室
dataStatus: measured
---

# 机场 DNS 检测：污染、泄漏与 Fake-IP 机制详解

**核心结论（Answer-First）**：若海外域名在本地先解析出虚假 IP 或国内 ISP DNS 节点 IP，即使后续流量走代理隧道，依然会导致连接超时、ChatGPT 阻断或 YouTube 定位错误。规范做法是在代理内核中启用规则分流 DNS（`nameserver` 走国内 DoH，`fallback` / `proxy-server-nameserver` 走远端或加密 DNS）。

## 一、三类常见 DNS 异常现象

1. **DNS 泄漏（DNS Leak）**：系统绕过代理内核，直接向运营商本地 53 端口明文请求海外域名。
2. **本地预解析错误缓存**：开启代理前浏览器已缓存污染 IP，开启系统代理后未刷新缓存导致持续超时。
3. **Fake-IP 保留地址冲突**：Clash/Mihomo 使用 `198.18.0.0/16` 虚构 IP 池加速响应，但部分公司内网 VPN 或特定软件不识别 Fake-IP，需切换 `redir-host` 或添加 `fake-ip-filter` 绕过。

## 二、排查操作步骤

1. 在 Clash Verge Rev / Mihomo 配置文件中确认 `dns.enable: true` 且包含 `fake-ip-filter`（放行局域网、NTP、国内常见服务域名）。
2. 检查系统网络适配器是否强行锁定了第三方不良公共 DNS 或残留旧 TUN 虚拟网卡。
3. 若出现某域名无法解析，打开客户端「连接日志」查看匹配规则与最终 DNS 返回。

<RelatedDocuments :links="[
  { title: 'DNS 错误与解析异常排查', href: '/troubleshooting/dns-errors/', desc: '详细排错流程与恢复命令' },
  { title: 'YouTube 送中排查专题', href: '/services/youtube/', desc: '区分节点出口 IP 归属与本地 DNS 影响' }
]" />
