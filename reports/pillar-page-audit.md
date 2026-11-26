# 一级专题页面结构与前后对比审计报告 (pillar-page-audit)

生成日期：2026-11-25  
项目路径：`c:\Users\Pro User\Desktop\jichangjiance.biz`  
对应指令：`C:\Users\Pro User\Desktop\网站总管理\一级专题升级.txt`

## 一、全站十大一级专题审计总览

本次升级在严格保留原有 URL 结构、VitePress 主题设计系统、`data/brands/` 31 家去重品牌库及全部二/三级正文的前提下，对网站十大一级主导航入口页面进行了结构化 Pillar Page 重建：

| 序号 | 专题名称 | 实际保留路由 | 页面定位与结构体裁 | 升级前汉字数 | 升级后汉字数 | 增幅 | H2 / H3 节数 | FAQ 数 |
|---:|---|---|---|---:|---:|---:|---:|---:|
| 1 | 机场推荐 | `/recommend/` | 决策筛选 + 横向选型对比型 | 531 | 6,360 | +1,098% | 9 / 12 | 10 |
| 2 | 价格与套餐 | `/pricing/` | 预算比较 + 单价拆解计算型 | 465 | 5,086 | +994% | 8 / 11 | 10 |
| 3 | 机场品牌 | `/brands/` | 结构化索引 + 冲突披露档案型 | 302 | 4,042 | +1,238% | 7 / 9 | 10 |
| 4 | VPN 与加速器 | `/vpn/` | 产品边界区分 + 技术原理型 | 302 | 3,692 | +1,123% | 7 / 5 | 10 |
| 5 | 客户端软件 | `/clients/` | 六端软件工具选型 + 安全指南型 | 282 | 4,916 | +1,643% | 10 / 10 | 12 |
| 6 | AI 与流媒体 | `/services/` | 五级兼容性实测 + 解锁判断型 | 268 | 3,429 | +1,179% | 8 / 6 | 10 |
| 7 | 线路与节点 | `/network/` | 传输机制 + 五地区性能解析型 | 409 | 8,763 | +2,043% | 19 / 8 | 12 |
| 8 | 使用教程 | `/guides/` | 四大平台配置路线总入口 (HowTo) | 276 | 6,572 | +2,281% | 18 / 0 | 12 |
| 9 | 故障排查 | `/troubleshooting/` | 六步诊断树与排障中心 (HowTo) | 281 | 8,895 | +3,065% | 18 / 0 | 12 |
| 10 | 风险与替代 | `/risk/` | 事实分级 + 风险识别与替代决策 | 385 | 7,867 | +1,943% | 15 / 0 | 12 |
| **合计** | **十大一级专题** | **10 个保留目录页** | **10 种差异化 Pillar 骨架** | **3,501** | **59,622** | **+1,603%** | **119 / 61** | **110** |

> 注：以上「升级后汉字数」仅统计 `docs/<pillar>/index.md` 正文 Markdown 内的 CJK 统一表意文字（`[\u4e00-\u9fff]`），不含页面内嵌套渲染的 `<ComparisonTable />`、`<BrandDirectory />`、`<ClientCompatibility />`、`<ServiceAvailabilityMatrix />`、`<LabDiagnosticTool />` 与 `<RelatedDocuments />` 所生成的大量静态数据表格文字。

## 二、十大专题独立架构差异化核查（防同质化模板校验）

- **`/recommend/`**：围绕「无万能第一」与客户端生态/真实月付/实测状态三大选型门槛组织，集成 `<AffiliateDisclosure brandSlug="guangsuyun" />` 商业优先级分离与 `<ComparisonTable region="香港" />` 横向筛查表，并单列 5 大地区、AI 流媒体、多设备策略与常见五大踩坑。
- **`/pricing/`**：围绕 5 大价格梯队、一元/一分经济学边界、21 款轻量年付真实月均换算表、全库优惠码冲突核验表（如 `AMM`、`yfy6666` vs `1FLYYUN` 等）、流量倍率单价惩罚公式及个人/多设备购买检查清单构建。
- **`/brands/`**：集成 `<BrandDirectory />` 交互式检索组件，结合 3 个资料完整度梯队（16 家实测 / 历史记录 / 11 家未测试或局部缺失）、31 家全量对照总览表、18 家品牌冲突保留审计及官网真伪防钓鱼验证流程。
- **`/vpn/`**：严格割裂传统商业 VPN（OpenVPN/WireGuard/IPsec）、现代加密代理（VLESS/Trojan/Shadowsocks + BGP/IEPL）与网游加速器三类工具层级，对比免费 VPN 隐私风险、手机省电杀后台及 UDP `FullCone NAT` 联机依据。
- **`/clients/`**：区分第三方通用 GUI、底层代理内核（Mihomo / sing-box / Xray-core）、OpenWrt 软路由插件与机场专属客户端，构建 6 大 OS 矩阵表、集成 `<ClientCompatibility />` 全 23 款检索面板，突出 `NekoBox` Google Play 第三方接管警示与 `Nikki` `OpenWrt 24.10+` 硬性要求。
- **`/services/`**：建立五级可用性标准（实测全绿 / 仅 APP 或部分支持 / 送中 / 失败 / 未测试），渲染 `<ServiceAvailabilityMatrix mode="matrix" />`，重点拆解 ChatGPT `仅APP(HK)`、Claude 敏感风控、Gemini 地区条件、Netflix 广播漂移与 YouTube `送中(CN)`。
- **`/network/`**：嵌入 `<NetworkDiagram />` 三段式链路示意图与 `<ComparisonTable region="香港" />`，深入剖析 IEPL vs IPLC、公网三网 BGP 中转 vs 直连、2026-10-19 15 品牌港日新台美基准（HK `21–27ms` / `477–548Mbps`、JP `53–57ms`、SG `42–46ms`、US `134–180ms`）、TCP BDP 单线程规律及 `20:00–23:00 CST` 晚高峰标准。
- **`/guides/`**：采用 `HowTo` Schema，形成 Windows / Android / iPhone / macOS 四平台配置路线地图 + 代理模式（Rule/Global/Direct）+ TUN 虚拟网卡 + Fake-IP vs Redir-Host + 集成 `<LabDiagnosticTool mode="analyzer" />`，通过锚点与精密内链导流至 6 篇实操子教程，避免复制黏贴全文。
- **`/troubleshooting/`**：严格按 **「现象 → 可能原因 → 检查步骤 → 处理方法 → 验证结果 → 下一步」** 六步工程规范编写 11 大高发故障流程，配顶部 30 秒快速诊断跳转表、桌面与移动端差异对照、30 秒三线交叉判别实验及 `Logs` 报错词速查。
- **`/risk/`**：明确将信息标注为「已核实事实 / 官方公告 / 历史事件 / 用户反馈 / 待核实情况」，厘清临时断流与真正停服跑路的四维交叉边界，揭示特殊商品不退款条款（以光速云等为例）、低价与买断锁死陷阱及停服后止损替代迁移步骤。

## 三、全站静态构建与渲染检查结果

- `npm run verify`（`tsc --noEmit` + `audit:brands` + `audit:keywords` + `vitepress build docs` + `audit:links`）执行结果：**全部通过（Exit Code 0）**。
- 静态生成：**129** 个 HTML 页面、**128** 条 Sitemap URL、**0** 处断链、**0** 处 SEO/Canonical/JSON-LD 报错。
- CommonMark 中文粗体渲染专项扫描（检查 10 个专题渲染后的 `<main>` HTML）：所有 10 页均已修复 `**「...」**` 与中文邻接造成的星号泄漏问题，实测字面 `**` 残留数为 **0**，且 **10/10** 页面均正确生成了 `FAQPage` 结构化 JSON-LD。
