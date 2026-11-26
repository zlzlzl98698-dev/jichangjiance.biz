# 二级专题内容质量与诚实性审计报告（secondary-content-quality.md）

## 一、篇幅深度与真实数据边界诚实声明

本轮升级严格遵循规划文件中的核心准则：**「资料不足时不强行凑字数。不允许通过重复解释、关键词堆砌或批量生成相似段落完成目标」**。经对 `docs/` 源正文及 `docs/.vitepress/dist/` 编译渲染 HTML 实测统计：

- **全站 `71` 个二级专题正文合计**：`136,864` 个中文汉字；含表格标签与英数字符的非空白正文跨度约 `2,177 – 6,814` 字符/页，页面另挂载 `<ComparisonTable>`、`<ClientCompatibility>`、`<ServiceAvailabilityMatrix>`、`<LabDiagnosticTool>` 与 `<RelatedDocuments>` 交互数据面板。
- **为什么部分二级页正文为 1,000–2,800 汉字而非机械填充到 5,000–8,000 字？**
  1. **客户端单工具页（`clients/stash` `795` 字 ～ `clients/nekobox` `1,862` 字）**：基于 `data/clients/clients.ts` 仅保留已核实的 GitHub/App Store 来源、兼容内核与真实安全警示（如 NekoBox Play 商店警告、Clash 停更迁移等），**不为了凑字数去编造各工具并不存在的高级评测跑分、虚假安装步骤截图或未核实历史版本**。
  2. **缺少批量测速数据的主题（如 `services/claude`、`vpn/vpn-reviews`、`network/iepl-vs-iplc`）**：
     - 全库目前无独立自动化批量 `Claude`、`HBO Max`、`Spotify` 截图，也未收录商业 VPN（Express/Nord/Proton 等）实测记录；
     - 严格禁止编造任何商用 VPN 速度表格或虚构 31 家品牌 Claude 解锁勾号，宁可把字数集中在结构化原理对比、`Vendor Supported` 与真实风控自保操作上。
  3. **多节点数据充足的重头枢纽（`recommend/stable-airports` `3,177` 字、`recommend/ranking` `2,934` 字、`recommend/beginner-friendly` `2,752` 字、`risk/exit-scam` `2,721` 字）**：充分利用了 `2026-08-11`、`07-18`、`10-19` 多批次测速与 31 品牌去重审计事实，达到了高密度决策参考标准。

---

## 二、证据分级、数据冲突留存与不虚标核验

| 审计项目 | 检验要求 | 落地校验结果 |
|---|---|---|
| **Measured vs Historical vs Vendor vs Not Tested** | 绝对禁止把 `Vendor` 品牌口径、凌晨闲时测速、`10-19` 非晚高峰历史表或未测品牌混标为当期晚高峰实测 | **通过**：`ranking`、`peak-hours`、`streaming-matrix`、`ai-testing` 均显著拆分各批次环境参数（`9Gbps MiaoKo` vs `5Gbps MAI-TEST-BOT`）、时间窗口及 11 家未测品牌 |
| **原始资料矛盾与异常保留** | 保留 `光速云 59GB vs 69GB`、`AMM` 优惠码限制、`二猫云` SG 节点差异、`无忧 2026-10` 改专属客户端、`NekoBox Play` 警告、`云界线/环球梯` URL 缺 `#`、`快狸`仅存档未建页 | **通过**：全部冲突均以提示语或对照表如实保留在对应 `recommend`、`pricing`、`services`、`clients`、`risk` 页面中 |
| **五级风险标签规范** | `/risk/` 全专题需区分已核实事实、官方公告、历史事件、用户反馈与待核实情况 | **通过**：已在 `/risk/exit-scam/` 及其余 5 篇 `/risk/` 二级页面严格执行，不将单次超时或资料缺失定性为跑路 |
| **合法授权说明边界** | `/guides/` 与 `/vpn/` 教程限定合法、授权的网络运维与使用场景，不涉及非法绕过或危险破坏指令 | **通过**：教程聚焦订阅格式、分流规则、TUN/DNS 排错与安全下载校验 |

---

## 三、技术构建缺陷深度修复记录（本轮实测捕获并清零）

在升级全部 71 个二级页面并执行编译验证过程中，通过自动化全量脚本实际拦截并彻底修复了三类高隐蔽度工程问题：

1. **YAML Frontmatter 解析故障修复**：
   - 修复 `docs/clients/clash-mi/index.md` `faq.a` 首字符为 `**` 被 `js-yaml` 误解析为 YAML 别名（`unidentified alias`）导致构建失败；
   - 修复 `docs/services/streaming-matrix/index.md` `faq.a` 首字符为反引号 `` `ALISG` `` 引发的序列缩进异常；
   - 批量规范全库 `51` 个二级页面的 `faq:` 字符串：清除 JSON-LD 内无意义 `**` 裸星号并对含 `: ` 或特殊开头符号的回答文本自动安全加引号，确保 `71/71` 页面成功输出合规 `FAQPage` JSON-LD。
2. **CommonMark 中文标点粗体漏译清零**：
   - 由于 CommonMark 规范在 `汉字**「...」**` / `汉字**[链接](url)**` 等无空格边界场景无法闭合强调语法，全站初建 HTML 后曾扫描出 `15` 个二级页正文 `<main>` 含字面 `**`（另有 6 个页在首次替换后出现 `<strong>` 未配对）；
   - 通过精确边界重构为配对 `<strong>...</strong>` 并二次全量构建扫描验证，当前全站 `71 / 71` 二级页面 `<main>` 渲染 HTML 中字面 `**` 残余与 `<strong>` 失衡均为 **`0`**。
3. **无序或遗留格式修补**：
   - 修复了之前 `recommend/stable-airports`、`services/chatgpt`、`risk/avoid-pitfalls`、`risk/annual-and-unlimited-risks`、`vpn/free-vpn` 等历史页面遗留的 `**...<strong>` 与 `</strong>...**` 错配问题。
