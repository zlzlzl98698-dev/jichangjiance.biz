---
title: 历史测试报告与横向性能对比工作台 (/lab/reports/)
description: 汇总机场检测 2026-08-11 批次 16 张测速实测截图、2026-07-18 无忧链接晚高峰图、2026-10-19 15 品牌五地区历史基准静态数据表与可筛选横向对比表。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 检测实验室
layoutStyle: report
schemaType: Dataset
dataStatus: measured
---

# 历史测试报告与横向性能对比数据库

**核心结论（Answer-First）**：本页汇集全站已归档的 **18 份测试记录**（覆盖 `2026-08-11` 实测截图批次、`2026-07-18` 晚高峰 MiaoKo 截图、`2026-07-20/21` 灵动云摘要与 `2026-10-19` 15 品牌非晚高峰五地区历史记录）。**缺测品牌统一显示「未测试」，不作补零或强行排名。**

## 一、31 家品牌横向性能与价格筛查工作台

<ComparisonTable region="香港" />

## 二、2026-10-19 非晚高峰 15 品牌五地区历史基准静态数据表（GEO 可直读）

> [!NOTE] 口径声明
> 以下数值提取自 **品牌公开档案库（2026-11 校对）**（原文标注 **2026-10-19 非晚高峰**）。缺录品牌（如大佬云、隐形人、极连云、光年梯、可信云、速界、闪电鼠等）按「未测试」处理。单位为延迟 `ms` 与下载 `Mbps`，不含丢包与抖动字段。

| 品牌 | 香港 (延迟/下载) | 台湾 (延迟/下载) | 新加坡 (延迟/下载) | 日本 (延迟/下载) | 美国 (延迟/下载) |
|---|---|---|---|---|---|
| [光速云](/brands/guangsuyun/) | 22ms / 529Mbps | 41ms / 114Mbps | 46ms / 387Mbps | 57ms / 135Mbps | 143ms / 18Mbps |
| [暮光加速](/brands/muguang/) | 26ms / 509Mbps | 40ms / 107Mbps | 43ms / 419Mbps | 53ms / 150Mbps | 160ms / 19Mbps |
| [飞猫云](/brands/feimao/) | 21ms / 526Mbps | 41ms / 116Mbps | 45ms / 413Mbps | 54ms / 138Mbps | 178ms / 14Mbps |
| [微风网络](/brands/weifeng/) | 25ms / 546Mbps | 40ms / 115Mbps | 43ms / 384Mbps | 54ms / 131Mbps | 167ms / 17Mbps |
| [星岛梦](/brands/xingdaomeng/) | 27ms / 504Mbps | 41ms / 103Mbps | 44ms / 411Mbps | 57ms / 136Mbps | 177ms / 18Mbps |
| [二猫云](/brands/ermao/) | 22ms / 481Mbps | 41ms / 118Mbps | 46ms / 407Mbps | 53ms / 143Mbps | 134ms / 17Mbps |
| [无忧链接](/brands/wuyou/) | 23ms / 531Mbps | 41ms / 107Mbps | 42ms / 418Mbps | 55ms / 147Mbps | 145ms / 17Mbps |
| [唯兔云](/brands/weitu/) | 27ms / 500Mbps | 37ms / 100Mbps | 44ms / 414Mbps | 56ms / 147Mbps | 179ms / 17Mbps |
| [Firefly](/brands/firefly/) | 27ms / 547Mbps | 39ms / 135Mbps | 42ms / 445Mbps | 57ms / 147Mbps | 143ms / 30Mbps |
| [U1S1](/brands/u1s1/) | 24ms / 538Mbps | 39ms / 107Mbps | 46ms / 414Mbps | 57ms / 133Mbps | 134ms / 20Mbps |
| [灵猫网络](/brands/lingmao/) | 22ms / 492Mbps | 40ms / 109Mbps | 46ms / 409Mbps | 57ms / 147Mbps | 164ms / 19Mbps |
| [一翻云](/brands/yifan/) | 23ms / 477Mbps | 40ms / 117Mbps | 42ms / 390Mbps | 53ms / 136Mbps | 180ms / 20Mbps |
| [SOGO 云](/brands/sogo/) | 26ms / 488Mbps | 39ms / 118Mbps | 43ms / 401Mbps | 57ms / 137Mbps | 140ms / 17Mbps |
| [闪跃](/brands/shanyue/) | 23ms / 548Mbps | 38ms / 110Mbps | 44ms / 383Mbps | 53ms / 144Mbps | 143ms / 18Mbps |
| [全球云](/brands/quanqiu/) | 25ms / 489Mbps | 37ms / 117Mbps | 45ms / 430Mbps | 55ms / 133Mbps | 138ms / 18Mbps |

## 三、2026-08-11 与 2026-07-18 原始测试截图档案库

> [!WARNING] 资料包审计提示
> 1. 原始压缩包（`16个机场测速图_2026-08-11_实测版.zip`，SHA-256: `22BBBCDF...0D9D4`，尺寸 `1122 × 1402 px`）包含 16 张测试时间分散在 00:21–22:46 CST 的单日快照，仅能证明当时结果，不能单独证明长期稳定。网页端优先展示压缩 WebP，并保留原始高清 PNG 下载查验入口。
> 2. 压缩包内的 `快狸-节点测速实测.png`（2026-08-11 19:52:22 CST，VLESS，珠海联通 9Gbps 32线程）因快狸尚未列入当前 31 家品牌核心清单，故保留于此报告审计区供查考。
> 3. 压缩包内另包含 `微风-节点测速实测.png`，已在审计报告中登记与 manifest 索引的差异。

<SpeedReport />
