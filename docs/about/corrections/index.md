---
title: 数据更正与冲突核实机制
description: 机场检测品牌价格冲突保留准则、测试图片复核要求及数据更新节奏说明。
pubDate: 2026-11-25
updatedDate: 2026-11-25
verifiedAt: 2026-11-25
category: 关于本站
---

# 数据更正与冲突核实机制

当品牌官网调整套餐、优惠码或客户端策略，导致不同历史文档出现数值冲突时，本站遵循<strong>「不静默覆盖，完整保留来源与时间」</strong>原则：

- 所有冲突均记录于 `reports/BRAND-DATA-AUDIT.md` 及对应品牌详情页的「信息来源、数据冲突审计」模块。
- 2026-08-11 测速资料包中的 16 张原始 PNG 保持只读存档状态，不裁切时间戳、不抹除 0B 或 KB 级异常节点。
- 针对标注为 `review-required` 或 `unverified` 的历史条目，将在后续复测与人工核实后更新 `verifiedAt` 与 `updatedDate`。
