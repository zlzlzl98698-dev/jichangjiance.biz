---
title: 测试方法与指标标准 (Methodology) - 机场检测数据口径规范
description: 详细定义机场检测的延迟、吞吐、丢包、抖动单位标准，数据分类体系（Measured/Vendor/Historical/Mock）及横向比较限制条件。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 检测实验室
dataStatus: measured
---

# 测试方法与指标标准（Testing Methodology）

**核心结论（Answer-First）<strong>：任何性能结论的成立都以「公开测试条件与可追溯数据源」为前提。本站将一切数据严格划分为 </strong>Measured、Vendor、Historical、Editorial 与 Unverified** 五类，并严禁将不同后端带宽、不同时段、不同协议的单次快照合并排名。

## 一、统一指标计量口径

| 指标 | 标准单位 | 口径说明与注意事项 |
|---|---|---|
| **延迟（Latency）** | `ms`（毫秒） | 必须指明测量层（ICMP / TCP RTT / TLS RTT / HTTPS Ping） |
| **下载 / 上传速度** | `Mbps` 或 `MB/s` | $1\ \text{MB/s} = 8\ \text{Mbps}$；截图中未明确二进制进制时不擅自强行混算 |
| **网络抖动（Jitter）** | `ms` | 须基于连续多轮采样计算，单次测试不能填写抖动数值 |
| **丢包率（Packet Loss）** | `%` | 须注明采样总包数或节点数，如实保留 `0B` 死节点 |
| **价格与流量** | `人民币 (¥)` / `GB` | 明确区分「月付实际支出」「年付总额」「年付折算月均」及「一次性不限时」 |
| **测试时间** | `YYYY-MM-DD HH:MM:SS (CST)` | 默认 `Asia/Shanghai (UTC+8)`，明确标注是否为晚高峰（20:00–23:00） |

## 二、不可归并比较的红线准则

1. **不同时段不可直比**：凌晨 `00:21`（如一翻云）与核心晚高峰 `21:40`（如无忧链接）的并发环境完全不同。
2. **不同后端与并发数不可直比**：`MAI-TEST-BOT 5Gbps` 后端与 `MiaoSu 9Gbps` 后端、单线程与 32 线程测试速率不能放在同一把尺子上做绝对排名。
3. **单次截图不推导出长期稳定**：长期稳定性必须依靠多周/多月的连续观测样本覆盖。
4. **品牌方声明不自动升级为实测**：如「2Gbps 带宽」「晚高峰 0 丢包」「1 小时修复承诺」均保持 `Vendor Data` 标记。

<RelatedDocuments :links="[
  { title: '查看历史测试报告库', href: '/lab/reports/', desc: '浏览全量 18 份已归档测试记录' },
  { title: '关于数据更正机制', href: '/about/corrections/', desc: '了解冲突字段保留规范' }
]" />
