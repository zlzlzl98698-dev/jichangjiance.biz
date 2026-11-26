---
title: 网络延迟检测 (Latency) - ICMP、TCPing、TLS RTT 与 HTTPS 延迟解析
description: 解释机场检测中的延迟指标分类，提供授权端点 HTTP 耗时采样工具，明确区分 HTTP 响应时间与原生 ICMP Ping 的技术差异。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 检测实验室
dataStatus: measured
faq:
  - q: 为什么 Clash 里显示节点延迟 40ms，打开网页却提示 200ms 以上？
    a: 若客户端配置的是 TCPing 或简化延迟测试，测得仅是本地到入口或一次往返时间；而真连接 URL Test / HTTPS 延迟包含代理链路跨境、TLS 握手与目标站返回首字节时间，因此通常会显著高于基础 RTT。
  - q: 香港节点的正常延迟区间是多少？
    a: 根据地理位置与运营商差异，华南地区（如广东联通/电信）经优化线路连接香港的 RTT 常在 15ms–40ms，北方地区跨省后常升至 50ms–100ms（如河北联通实测中可见香港 TLS RTT 53ms–102ms）。
---

# 网络延迟检测 (Latency)：RTT、HTTPS 延迟与浏览器采样

**核心结论（Answer-First）<strong>：单看一个「ms」数字毫无意义，必须先看它是</strong>本地 Ping、入口 TCPing、TLS RTT 还是 HTTPS 体感延迟**。在浏览器静态环境中可执行的 Fetch 采样反映的是包含连接建立与服务端处理在内的 **HTTP 响应耗时**，不可冒称为原生 ICMP Ping。

## 一、四大延迟指标对照表

| 指标名称 | 测量层级 | 典型应用工具 | 数值特征（以香港节点为例） |
|---|---|---|---|
| **ICMP Ping** | 网络层 IP 往返 | 系统终端 `ping` | 最低；但**代理节点本身常禁 Ping** 或仅测到本地中转入口 |
| **TCPing / RTT** | 传输层 TCP 握手 | v2rayN TCPing / MAI-TEST-BOT | 约 14ms–35ms（华南）；北方跨省后升高 |
| **TLS RTT** | 安全传输层单次数据交换 | MiaoKo 测速表 | 通常略高于纯 TCP RTT，真实反映加密隧道一次交互成本 |
| **URL Test / HTTPS Ping** | 应用层完整 HTTP(S) 请求 | Clash URL Test / MiaoKo HTTPS 延迟 | 常在 80ms–400ms+（含出口至目标站点往返与 TLS 握手） |

## 二、地理距离与运营商对延迟的影响（实证参考）

在光速云目录留存的 3 组同批次（62 节点 Shadowsocks）MiaoKo 对照截图中，同一组节点在不同省份运营商下呈现出显著差异：
- **长沙电信 @2Gbps**：香港专线 TLS RTT 多为 `20ms–31ms`，HTTPS 延迟 `81ms–111ms`。
- **广西移动 @2Gbps**：香港专线 TLS RTT 多为 `22ms–32ms`，HTTPS 延迟 `86ms–112ms`。
- **河北联通 @2Gbps**：跨省抵达华南入口后，香港专线 TLS RTT 升至 `53ms–102ms`，部分节点的 HTTPS 延迟跳升至 `1200ms+`。

这证明：**同一家机场在不同省份与运营商下的体感延迟差异极大**，他人低延迟截图不可直接套用到自己的本地网络。

<LabDiagnosticTool mode="latency" />

<FaqAccordion />

<RelatedDocuments :links="[
  { title: '香港节点延迟与速度专题', href: '/network/hong-kong/', desc: '对比 15 家品牌香港节点非晚高峰历史数据' },
  { title: '网络抖动分析 (Jitter)', href: '/lab/jitter/', desc: '理解均值很低但偶尔卡顿的原因' },
  { title: '节点延迟过高排查', href: '/troubleshooting/slow-speed-high-latency/', desc: '排除系统代理循环与 DNS 解析拖慢' }
]" />
