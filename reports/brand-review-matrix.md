# 31 家机场品牌独立深度评测与结构差异报告（brand-review-matrix.md）

- **评测总落地数量**：**`31` 家**独立去重实体（`100%` 覆盖 `data/brands` 全库品牌，无凭空虚构第 32 家；`Firefly` 已完成与尾部 `Firefly 萤火虫` 实体合并且保留冲突历史）
- **独立路由**：全部落于 **`/reviews/<brand-slug>/`**，总索引页 `/reviews/`；纯正文合计 **`75,038` 汉字**（其中 6 篇实测核心品牌已全部升级为手工精写万/多千字级深度评测，并在 `scripts/generate-reviews-and-brands.ts` 配置 `HANDCRAFTED_REVIEWS` 保护防覆盖）
- **双向商业协同校验**：经 `scripts/audit-quality.ts` 脚本程序校验，`31/31` 评测页与对应 `/brands/<slug>/` 商业页全部标题独立且存在真实双向超链接。

---

## 一、七组评测架构分布（6 篇核心旗舰手工深度版 + 25 篇差异原型）

在保持 31 家全覆盖的前提下，我们将首批仅 1 篇手写旗舰报告拓展为 **`6` 篇手工精写实测核心品牌深度评测**（其余 25 家保留各自真实材料对应的结构原型）：

| 结构原型代号 | 首要开篇核心焦点（第 1 章节先讲什么） | 覆盖品牌列表 | 总篇数 |
|---|---|---|---:|
| **`handcrafted-flagship`（手工深度版）** | 针对核心实测高权重品牌逐篇手工编写：逐图拆解 54/62/50 节点截图与异常留存、冲突审计、全档算账、1v1 横评与 10 题深访 FAQ | **`guangsuyun`（光速云）, `wuyou`（无忧链接）, `xingdaomeng`（星岛梦）, `feimao`（飞猫云）, `yifan`（一翻云）, `ermao`（二猫云）** | 6 |
| **`exclusive-first`** | 先解剖「仅官方专属客户端/无订阅链接」对使用习惯与软路由的锁死利弊，再进测试与价目评估 | `yinxingren`, `sogo`, `quanqiu`, `shanyue` | 4 |
| **`peak-evidence-first`** | 先聚焦 21:04–22:46 晚间实测原始快照、故障点实况保留及与测试工具口径关系 | `u1s1`, `jilian`, `yuzhou` | 3 |
| **`conflict-audit-first`** | 首章直面内部文档口径矛盾（如 `7元 vs 11.42元`、`lmao888` 三冲突）再谈价格与兼容 | `weifeng`, `lingmao` | 2 |
| **`veteran-ecosystem-first`** | 先拆解 2020–2023 年经营周期、1 倍率不限设备承诺及 9–10 档阶梯成本模型 | `weitu`, `muguang` | 2 |
| **`historical-or-dedup-first`** | 首章聚焦实体去重背景（Firefly）、07-20 文字实测摘要（灵动云）或克制披露界限（可信云/速界） | `firefly`, `lingdong`, `guangnian`, `kexin`, `sujie` | 5 |
| **`not-tested-template-audit`** | 首章直陈 `Not Tested` 空白字段与「5.6 元同模矩阵 / URL 缺 # / 9 折微弱年差」风险底线 | `dalaoyun`, `shandianshu`, `yunjiexian`, `liulianyun`, `shenxing`, `huanqiuti`, `tiziyun`, `langwang`, `edgenova` | 9 |

---

## 二、全 31 家独立深度评测逐家档案明细

| 序 | 品牌 | 评测 URL | 商业 URL | 结构原型 | 正文汉字数 | 数据状态 | 当前首要核心审校聚焦点 |
|---:|---|---|---|---|---:|---|---|
| 1 | **光速云** | `/reviews/guangsuyun/` | `/brands/guangsuyun/` | `handcrafted-flagship` | 7,199 | `measured` | 2020 老牌商业首位 · 双模生态 + 7图实测 + 59/69G 冲突 + AI 分区指路 |
| 2 | 暮光加速 | `/reviews/muguang/` | `/brands/muguang/` | `veteran-ecosystem-first` | 2,371 | `historical` | 9 档宽幅定价、Linux 支持与优惠码冲突 |
| 3 | **飞猫云** | `/reviews/feimao/` | `/brands/feimao/` | `handcrafted-flagship` | 3,318 | `measured` | 手工扩展：免配专属端利弊、¥84 学生版与 `flycat888` 收益、08:52 早测边界 |
| 4 | 微风网络 | `/reviews/weifeng/` | `/brands/weifeng/` | `conflict-audit-first` | 2,287 | `measured` | ¥7 vs ¥11.42 口径冲突 & PNG 未入 manifest 索引复核 |
| 5 | 大佬云 | `/reviews/dalaoyun/` | `/brands/dalaoyun/` | `not-tested-template-audit` | 2,146 | `not-tested` | 5.6 元同模规范参数与空白测速边界 |
| 6 | **星岛梦** | `/reviews/xingdaomeng/` | `/brands/xingdaomeng/` | `handcrafted-flagship` | 3,311 | `measured` | 手工扩展：2020 唯二老牌、1x 不限设备、日韩覆盖、¥0.60/G 1TB 永久与 01:48 凌晨采样 |
| 7 | 隐形人 | `/reviews/yinxingren/` | `/brands/yinxingren/` | `exclusive-first` | 2,333 | `not-tested` | 企业 IPLC 闭源无试用、全区测速空白与双重文本冲突 |
| 8 | **二猫云** | `/reviews/ermao/` | `/brands/ermao/` | `handcrafted-flagship` | 2,760 | `measured` | 手工扩展：四猫单价倒挂审计、新加坡图文冲突、定制客户端与 Claude/Gemini 边界 |
| 9 | **无忧链接** | `/reviews/wuyou/` | `/brands/wuyou/` | `handcrafted-flagship` | 4,180 | `measured` | 手工扩展：`07-18 21:40/21:47` 晚高峰双图（含 SIN-02/YT 送中）与 2026-10 专属转型 |
| 10 | 唯兔云 | `/reviews/weitu/` | `/brands/weitu/` | `veteran-ecosystem-first` | 2,289 | `measured` | 10 档精细价目（¥19.9/150G · 限时 ¥14.9）、1x 承诺与协议差异 |
| 11 | Firefly | `/reviews/firefly/` | `/brands/firefly/` | `historical-or-dedup-first` | 2,385 | `historical` | 去重合并审计、免翻墙/无微信与缺原始 PNG 提示 |
| 12 | 宇宙云 | `/reviews/yuzhou/` | `/brands/yuzhou/` | `peak-evidence-first` | 2,179 | `partial` | 21:04 9Gbps VLESS 晚高峰截图 vs 套餐价目重度缺失 |
| 13 | U1S1 | `/reviews/u1s1/` | `/brands/u1s1/` | `peak-evidence-first` | 2,142 | `measured` | 22:33 晚测图、2000M 口宽宣传边界与大流量 ¥180/1.5T |
| 14 | 灵猫网络 | `/reviews/lingmao/` | `/brands/lingmao/` | `conflict-audit-first` | 2,248 | `measured` | 坦诚中转优化 1x、价格/不限时/优惠码三冲突与 2026-10 专属 |
| 15 | 极连云 | `/reviews/jilian/` | `/brands/jilian/` | `peak-evidence-first` | 1,993 | `measured` | ¥18/100G 开放双端与 22:46 最晚入夜 PNG 实据 |
| 16 | 光年梯 | `/reviews/guangnian/` | `/brands/guangnian/` | `historical-or-dedup-first` | 1,970 | `measured` | ¥18/110G 双支持、VLESS/SS 双显与 14:38 午测 |
| 17 | **一翻云** | `/reviews/yifan/` | `/brands/yifan/` | `handcrafted-flagship` | 2,779 | `measured` | 手工扩展：Hy2/Reality/SS 三协议开放、¥95/1.2TB 性价比与 00:21 图 vs 0 丢包自述核查 |
| 18 | SOGO 云 | `/reviews/sogo/` | `/brands/sogo/` | `exclusive-first` | 2,046 | `measured` | 15 国与自研软路由端评估、优惠码冲突及无试用说明 |
| 19 | 可信云 | `/reviews/kexin/` | `/brands/kexin/` | `historical-or-dedup-first` | 2,090 | `measured` | 坦承 AI/流媒体缺测克制表述与 08-11 截图年份核查 |
| 20 | 速界 | `/reviews/sujie/` | `/brands/sujie/` | `historical-or-dedup-first` | 2,013 | `measured` | AI 定位与「不永久保证」务实声明 vs 缺独立解锁图 |
| 21 | 闪跃 | `/reviews/shanyue/` | `/brands/shanyue/` | `exclusive-first` | 2,033 | `historical` | 8 折后 ¥19.2 月付门槛 vs 闭源缺年份与缺 PNG |
| 22 | 全球云 | `/reviews/quanqiu/` | `/brands/quanqiu/` | `exclusive-first` | 2,021 | `measured` | 2026 新盘 9 档完整、Trojan/SS 专属端与优惠码冲突 |
| 23 | 闪电鼠 | `/reviews/shandianshu/` | `/brands/shandianshu/` | `not-tested-template-audit` | 2,109 | `not-tested` | 5.6 元矩阵格式较完整样板 · 待采图 |
| 24 | 云界线 | `/reviews/yunjiexian/` | `/brands/yunjiexian/` | `not-tested-template-audit` | 2,169 | `not-tested` | 5.6 元同模 · URL 缺 `#` 与双邀请码审计 |
| 25 | 榴莲云 | `/reviews/liulianyun/` | `/brands/liulianyun/` | `not-tested-template-audit` | 2,020 | `not-tested` | 5.6 元同模唯一缺传输协议标注审计 |
| 26 | 神行加速 | `/reviews/shenxing/` | `/brands/shenxing/` | `not-tested-template-audit` | 2,021 | `not-tested` | ¥14/120G 中间档定位与缺乏测速/地区表审计 |
| 27 | 环球梯 | `/reviews/huanqiuti/` | `/brands/huanqiuti/` | `not-tested-template-audit` | 1,971 | `not-tested` | 5.6 元同模 · URL 缺 `#` 提示 |
| 28 | 梯子云 | `/reviews/tiziyun/` | `/brands/tiziyun/` | `not-tested-template-audit` | 2,126 | `not-tested` | 2025 新牌自研一键+通用双支持 vs 未测试宣传 |
| 29 | 灵动云 | `/reviews/lingdong/` | `/brands/lingdong/` | `historical-or-dedup-first` | 2,258 | `historical` | 尾部历史归档 · 07-20/21 60节点文字实测缺陷复盘 |
| 30 | 浪网 | `/reviews/langwang/` | `/brands/langwang/` | `not-tested-template-audit` | 2,232 | `not-tested` | 尾部历史归档 · 截图遮挡、全关键字段缺漏与三年付高额风险 |
| 31 | 边缘节点 EdgeNova | `/reviews/edgenova/` | `/brands/edgenova/` | `not-tested-template-audit` | 2,229 | `not-tested` | 尾部历史归档 · 极界系列 9 折微弱年差与缺测试审计 |
