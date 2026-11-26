---
title: 服务可用性检测 (Availability) - AI 与流媒体解锁分级标准
description: 建立「已测试支持」「资料标注支持」「部分支持」「实测失败」「未测试」五级可用性标准，杜绝用商家宣传代替独立脚本验证。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 检测实验室
dataStatus: measured
---

# 服务可用性检测标准：五级状态分类与解锁验证

**核心结论（Answer-First）**：机场对 ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube 与 TikTok 的可用性随时随平台风控与 IP 轮换而变化。本站采用**五级状态标签**，严禁把商家主页写的「全解锁」直接写成「已测试支持」。

## 五级状态定义

1. **Measured Supported（已测试支持）**：有明确截图或脚本输出显示对应节点成功解锁（如无忧链接 2026-07-18 截图实测 Netflix/Disney+ 50/50 全解锁）。
2. **Vendor Supported（资料标注支持）**：仅来自品牌介绍或官网套餐页声称，尚未经过独立复测。
3. **Partial（部分支持 / 视节点而定）**：部分地区成功、部分失败或存在降级/送中（如光速云在 MiaoKo 截图中香港 OpenAI 多显示 `仅APP(HK)`、新/台部分节点 YouTube 显示 `送中(CN)`）。
4. **Failed（已观察到不可用）**：脚本或实测明确返回失败（如灵动云 2026-07 摘要记录 TikTok 多数失败）。
5. **Not Tested / Unverified（未测试 / 待核实）**：当前无实测结果，绝不补写支持结论。

<ServiceAvailabilityMatrix mode="matrix" />
