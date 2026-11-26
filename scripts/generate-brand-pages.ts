import fs from 'node:fs';
import path from 'node:path';
import { BRANDS, getLowestMonthlyEquivalent, getLowestMonthlyPayPrice } from '../data/brands';
import { TEST_RECORDS } from '../data/tests/tests';
import type { BrandEntity } from '../data/types';

interface BrandAngle {
  archetype: 'measured-rich' | 'measured-partial-text' | 'historical-only' | 'not-tested-gap';
  headlineFocus: string;
  keyTakeaway: string;
  deepDiveTitle: string;
  deepDiveBody: string;
  peerComparisonNote: string;
  roadmapTask: string;
}

const ANGLES: Record<string, BrandAngle> = {
  muguang: {
    archetype: 'historical-only',
    headlineFocus: 'BGP 智能调度与全平台多设备在线（缺原始测速图）',
    keyTakeaway:
      '暮光加速（2023年运营）提供从 ¥109/年（70GB/月）到 ¥180/月（1500GB/月）及三档不限时、¥600定制共 9 档完整套餐，且明确覆盖 Linux 系统与多设备同时在线。需要注意两处资料边界：优惠码在主表记为 muguang5555 而介绍段称未查到公开优惠码；且目前仅有 2026-10-19 非晚高峰地区汇总表，缺少 2026-08-11 原始测速 PNG 截图。',
    deepDiveTitle: '9 档大跨度套餐结构与 Linux 办公适配评估',
    deepDiveBody:
      '暮光加速将周期档位拉升至 1500GB/月（¥180），同时保留 ¥219/150GB 至 ¥959/800GB 的三档不限时流量包，不过一次性包单价在 ¥1.20–¥1.46/GB，明显高于其周期月付单价（¥0.12–¥0.17/GB），因此高频用户更适合月付而非购买高单价不限时包。此外，资料未标明其是否开放 Clash/Shadowrocket 第三方订阅还是依赖专属端，Linux 及软路由用户下单前建议先行工单核实。',
    peerComparisonNote:
      '与同为高套餐覆盖率的光速云（7档）及星岛梦（9档）相比，暮光加速缺乏 2026-08-11 原始 PNG 测速截图，且优惠码存在文档冲突，建议首月先以 ¥20 基础版（120GB）实测后再决定长期续费。',
    roadmapTask: '补充暮光加速 2026 年晚高峰实测 PNG、明确协议名称（VLESS/Trojan/SS）与第三方订阅导入兼容性。'
  },
  feimao: {
    archetype: 'measured-rich',
    headlineFocus: '专属客户端免配置上手与 08-11 早间实测分析',
    keyTakeaway:
      '飞猫云（2023年运营）走的是非常清晰的「零门槛专属客户端」路线：下载官方 App 登录即用，不提供第三方 Clash/Shadowrocket 订阅。拥有 ¥84/年学生版（50GB/月，折合 ¥7/月）至 ¥150/月宇宙版（1000GB）共 7 档套餐，配备 8 折优惠码 flycat888，并保留 2026-08-11 08:52:30 CST 原始测速截图与 10-19 地区记录。',
    deepDiveTitle: '「免配订阅」模式的利弊与 08:52 CST 早间样本局限',
    deepDiveBody:
      '飞猫云放弃了第三方客户端订阅生态，意味着它无法接入 OpenClash、PassWall2 或 Surge 的复杂规则体系，换来的是新手零配置成本。从性能证据看，其 2026-08-11 截图测于上午 08:52:30 CST，属于低并发早间时段，而 2026-10-19 地区记录（香港 21ms / 526Mbps）也注明为非晚高峰。因此，对于晚高峰 4K 流媒体承载能力，建议先用 ¥25/月星耀版验证所在地区晚间表现。',
    peerComparisonNote:
      '在同为「专属客户端免配」阵营中，飞猫云（¥84/年学生版）与无忧链接（¥79/年，2026-10起转专属端）、梯子云（同时保留通用订阅）形成直接对比；若您未来有软路由迁移计划，兼容第三方订阅的梯子云或光速云更具延展性。',
    roadmapTask: '补充飞猫云 20:00–23:00 CST 晚高峰时段测速截图，以及专属客户端具体支持的平台版本明细。'
  },
  weifeng: {
    archetype: 'measured-rich',
    headlineFocus: 'IEPL 性价比入门定位、7元 vs 11.4元冲突及截图索引核对',
    keyTakeaway:
      '微风网络（2023年运营）定位入门高性价比 IEPL 机场，配备 7×24 客服（夜间 AI 值守）。重点审计发现两处真实差异：摘要行写「年付约7元/月 50GB」，但详细套餐表最便宜周期档为「清风 年付 ¥137 / 100GB/月（折合 ¥11.42/月）」；此外压缩包内含 微风-节点测速实测.png，但该文件未出现在 speedtest-manifest.json 的 16 条目索引中（索引列出了快狸），本站已如实保留并标为 review-required。',
    deepDiveTitle: '清风/乘风/破风/御风四档与不限时单价深度核算',
    deepDiveBody:
      '在详细套餐表中，微风网络的月付门槛为「乘风 ¥27/月（200GB）」，比常见 18–20 元月付门槛略高，但单 GB 成本控制在 ¥0.11–¥0.14/GB；另提供信风（¥200/270GB）与长风（¥370/570GB）一次性包。在 2026-10-19 非晚高峰记录中，其香港录得 25ms / 546Mbps。由于资料中协议同时出现 VLESS（文案）与 Shadowsocks（08-11 PNG），且未明确客户端模式，下单前需确认订阅导入方式。',
    peerComparisonNote:
      '微风网络在资料中被指出与 Firefly 存在同系关联。与 Firefly 相比，微风拥有 08-11 原始测速 PNG 文件及 100GB 更大起跳的年付清风档，而 Firefly 则提供了更详细的季/半年/两年/三年多周期折扣阶梯。',
    roadmapTask: '核实 微风-节点测速实测.png 的精确时间戳并在后续补齐 manifest 索引，确认客户端订阅开放状态及 7元/11.4元价格口径。'
  },
  dalaoyun: {
    archetype: 'not-tested-gap',
    headlineFocus: '5.6 元极限平价档同模方案（未测试 · 缺多档价格表）',
    keyTakeaway:
      '大佬云（2024年运营）是品牌清单中 5 家「年付约 5.6 元/月（60GB/月）」同模平价品牌之一，标明 IEPL 专线、VLESS 协议、自研客户端+第三方订阅以及季付及以上 7 折（优惠码 dly888）。目前缺乏独立测速截图、节点地区清单与多档月付价目表，评测状态严格标记为 Not Tested。',
    deepDiveTitle: '为何大佬云、闪电鼠、云界线、榴莲云、环球梯规格高度趋同？',
    deepDiveBody:
      '审计原始品牌文本可见，这五家 2024 年记录的品牌在价格锚点（5.6元/月 60GB）、线路声明（IEPL）、折扣政策（季付及以上7折）及客户端描述上几乎完全一致，仅优惠码、链接前缀以及部分字段完整度（如榴莲云未明确协议、云界线/环球梯 URL 缺 # 号）存在区别。大佬云优势在于明确写明 VLESS 协议且链接格式规范，但在无实测数据前无法证实其晚高峰真实吞吐。',
    peerComparisonNote:
      '在 5.6 元同组中，大佬云与闪电鼠的资料完整度一致；若希望多一倍流量且同样保持较低折算价，可对比同系的 14 元档神行加速（120GB/月）。',
    roadmapTask: '获取大佬云官网完整月付/年付套餐截图、节点覆盖国家列表，并安排 2026 年晚高峰基准测速。'
  },
  xingdaomeng: {
    archetype: 'measured-rich',
    headlineFocus: '2020 年老牌 IEPL · 1 倍流量不限设备与韩/东南亚延伸',
    keyTakeaway:
      '星岛梦与光速云同为清单中仅有的两家 2020 年起运营的老牌服务商，核心卖点为全线 IEPL 专线、1 倍流量、不限设备连接以及覆盖韩国和东南亚等较广亚太节点。提供 ¥96/年小包、¥25–¥130 月付以及 100G/300G/1TB 三档永久不限时包，并留有 2026-08-11 01:48:13 CST 凌晨测速图与 10-19 地区记录。',
    deepDiveTitle: '永久不限时 1TB（¥600）与多设备家庭共享性价比剖析',
    deepDiveBody:
      '星岛梦的永久不限时 1TB 套餐折合每 GB 仅 ¥0.60，与光速云 147 永久套餐（¥0.60/GB）同属全库永久流量包最低单价梯队，且账号不限设备连接与 1 倍率扣费，适合多设备家庭或低频备用场景。需要注意：2026-08-11 截图测于凌晨 01:48:13 CST（极低负载时段），且文案标注 Trojan 协议而 08-11 截图显示 Shadowsocks，同时客户端是否完全开放第三方订阅尚未在文本中写死。',
    peerComparisonNote:
      '与同年资历的光速云对比，光速云明确写明了支持 Clash/Shadowrocket 第三方订阅以及 20 个香港节点明细，且多出 5 张 MiaoKo 多网解锁图；星岛梦则在 100GB–1TB 永久不限时阶梯选择与韩/东南亚延伸描述上各有侧重。',
    roadmapTask: '补充星岛梦晚高峰 20:00–23:00 实测截图，核实客户端订阅导入形式及 Trojan/SS 双协议节点比例。'
  },
  yinxingren: {
    archetype: 'not-tested-gap',
    headlineFocus: '企业级 IPLC 专属客户端（无试用于无第三方订阅 · 缺实测图）',
    keyTakeaway:
      '隐形人（2024年运营）定位中高价位企业级 IPLC 专线，月付白银纪元 ¥24（144GB）起至 ¥185（1.6TB）与 ¥680 定制，总表备注 60+ 节点及「1小时修复承诺（属品牌资料自述）」。需重点留意三大限制：不提供订阅链接（Clash/Shadowrocket 不可用）、不提供免费试用、且在 2026-10-19 表中所有地区测速均为「—」空白且无 08-11 测速图。',
    deepDiveTitle: '闭源专属客户端锁定风险与「100GB vs 144GB / moon80 vs yxr888」冲突',
    deepDiveBody:
      '由于隐形人完全取消了通用订阅链接，如果您计划在 OpenWrt 软路由、Linux 无头服务器或 Surge/Shadowrocket 中使用，隐形人将直接不兼容。同时，原始清单在隐形人条目存在两处冲突：基础摘要写 24元/月 100GB 及优惠码 yxr888，而详细卡片写白银纪元 ¥24 / 144GB 及优惠码 moon80（8折）。在无任何公开测速截图验证「晚高峰零卡顿」宣传前，建议谨慎对待高价年付或千元一次性流量包。',
    peerComparisonNote:
      '与同样定位高规格但「同时保留自研端与通用订阅」的梯子云相比，隐形人的生态灵活性明显受限；与同样走专属端的飞猫云/无忧链接相比，后两者均已提供公开 PNG/JPG 测速图而隐形人仍为空白。',
    roadmapTask: '补采隐形人港/日/新/台/美实际延迟与吞吐截图，并核实 moon80 与 yxr888 优惠码当前有效折扣。'
  },
  ermao: {
    archetype: 'measured-rich',
    headlineFocus: '全线 IEPL 不限设备、独家定制客户端与新加坡节点资料冲突',
    keyTakeaway:
      '二猫云（2023年运营）主打「不做低价跑路盘、专注长期稳定」，全线 IEPL 专线、不限设备连接数且配备独家定制客户端。提供 ¥89/年小包、¥99/100GB 不限时及白猫/橘猫/牛奶猫/黑猫四档月付（¥20–¥160），具备 2026-08-11 10:45:27 CST 原始测速图。须注意介绍段曾称缺乏新加坡站而 10-19 测速表却记录了新加坡数据。',
    deepDiveTitle: '四猫系月付单价剖析与 Claude/Gemini「视节点而定」提醒',
    deepDiveBody:
      '二猫云白猫月付 ¥20 给 130GB（约 ¥0.15/GB），但高阶黑猫档 ¥160 仅 850GB（约 ¥0.19/GB），大流量边际单价反而高于一翻云、光速云与唯兔云。此外官方并未对 Claude 与 Gemini 给出全节点可用承诺，标为视节点而定；且介绍文字明确指出适合短期尝鲜或低预算的用户可先对比更平价选项。',
    peerComparisonNote:
      '与同价位（20元月付起步）的一翻云（150GB，支持三协议订阅）与暮光加速（120GB）相比，二猫云胜在不限设备连接数与拥有 08-11 原始测速截图，但在大模型兼容承诺与大流量单价上偏保守。',
    roadmapTask: '核实二猫云当前实际节点列表是否含新加坡以及独家定制客户端是否仍兼容 Clash 订阅导入。'
  },
  wuyou: {
    archetype: 'measured-rich',
    headlineFocus: '2026-07-18 晚高峰 50 节点双实测图与 2026-10 专属客户端转型',
    keyTakeaway:
      '无忧链接（2025年运营）拥有全站最稀缺的一手实证材料之一：**2026-07-18 21:40 与 21:47 CST（核心晚高峰）珠海联通 9Gbps 32线程 MiaoKo 50/50 全节点测速及御三家流媒体实测截图**。实测香港普遍 518–547MB/s、Netflix/Disney+ 50/50 解锁，但也如实暴露新加坡 SIN-02 仅 17.59KB/s 及香港 HKG-01 YouTube 送中。须注意其自 2026 年 10 月起转向专属客户端模式。',
    deepDiveTitle: '7 月 18 日晚高峰 VLESS 50 节点逐项实测复盘',
    deepDiveBody:
      '在 2026-07-18 21:40 实测中，无忧链接 50 个 VLESS 节点整体表现出较高吞吐与 FullCone UDP 特征（仅个别新加坡节点为 RestrictedCone/Unknown），15 个香港节点平均速度多稳定在 518MB/s–547MB/s；美国 10 个节点平均 12–18MB/s；新加坡 SIN-02 出现 17.59KB/s 单点异常。7 分钟后的流媒体专项（21:47）证实 Netflix 与 Disney+ 50/50 对应解锁，YouTube 49/50 解锁仅 HKG-01 送中(CN)。配合全线 1 倍流量与 ¥79/年 MINI 档（40GB/月），适合轻度与跨境电商用户，但 2026-10 改用专属客户端后不再面向第三方 Clash 玩家。',
    peerComparisonNote:
      '无忧链接是目前极少数同时给出「晚高峰速度全表 + 全节点流媒体对照图」的新晋品牌；与同样针对新手专属端的飞猫云相比，无忧链接具备更充分的晚高峰流媒体实测依据，但 40GB 入门年付流量更小（飞猫 50GB）。',
    roadmapTask: '跟踪 2026 年 10 月切换专属客户端后的新版本稳定性，并补测 ChatGPT 与 TikTok 独立脚本报告。'
  },
  weitu: {
    archetype: 'measured-rich',
    headlineFocus: 'IPLC 1 倍流量 10 档精细价目与 14.9 元限时档核查',
    keyTakeaway:
      '唯兔云（别名 V2 云，2023年运营）主打 IPLC 专线、1 倍流量、不限速与不限设备连接，资料显示覆盖 60+ 节点。提供从 ¥79.90 年付限量款（45GB/月）、¥14.9 节假日限时月付（100GB）到 ¥119.9 至尊版（1000GB）及三档永久包共 10 档选择，留有 2026-08-11 13:55:08 CST 测速 PNG 与 10-19 地区记录。',
    deepDiveTitle: '10 档阶梯与 ¥19.9/150GB 常态性价比评估',
    deepDiveBody:
      '除限时开启的 ¥14.9 档外，唯兔云常态普通版 ¥19.90/月即可获得 150GB（约 ¥0.13/GB），结合 1 倍扣费和不限设备策略，在 20 元以内月付 IPLC 阵营中竞争力较突出；永久不限时 500GB（¥340，¥0.68/GB）亦属于较合理水平。不过 2026-08-11 截图测于午后 13:55 且协议列示 Shadowsocks（文案标 Trojan），客户端订阅兼容状态也尚待补全。',
    peerComparisonNote:
      '与同为 2023 年运营且不限设备的星岛梦（¥25/150GB）、二猫云（¥20/130GB）相比，唯兔云常态月付 ¥19.9/150GB 单价更低；若需要明确支持 OpenWrt 第三方订阅，下单前建议先与客服确认订阅链接格式。',
    roadmapTask: '核实唯兔云第三方客户端订阅支持情况、Trojan 与 SS 协议分布，并补充晚高峰测速采样。'
  },
  firefly: {
    archetype: 'historical-only',
    headlineFocus: '与 Firefly 萤火虫实体去重审计、免翻墙面板与缺 PNG 提示',
    keyTakeaway:
      '本站通过审计将清单 #8「Firefly」与尾部「Firefly 萤火虫（2026-08-09记录）」合并为同一品牌实体。该品牌采用 IPLC + VLESS 架构，年付 ¥96（60GB/月）及 Lite/Plus/Blaze/Nova 月付至三年付全周期定价，优惠码 firefly 享 8 折（年付版不适用），支持支付宝与 USDT（无微信），2026 年 10 月起采用专属客户端不提供订阅。',
    deepDiveTitle: '「8年团队」「免翻墙访问官网」宣传口径与测试缺口审计',
    deepDiveBody:
      'Firefly 在归档资料中被记录与微风网络、飞鸟及一云梯存在同系关系，总表强调「免翻墙访问官网」且 2026-10-19 历史表中录得新加坡 445Mbps、美国 30Mbps（同批最高值）。但严格来说，两份重复记录均未附带 2026-08-11 原始测速 PNG 截图，且「不限速」「8年团队」均属 Vendor Data 自述。购买时尤其注意无微信支付通道且已转向专属客户端。',
    peerComparisonNote:
      '若偏好同样定位的同系产品但需要开源 Clash/Shadowrocket 订阅以及已经落地的 08-11 PNG 测速截图，可先对照微风网络与光速云。',
    roadmapTask: '补充 Firefly 独立晚高峰测速 PNG 截图与流媒体/AI 解锁实测验证，核实其最新官网免翻墙直连地址。'
  },
  yuzhou: {
    archetype: 'measured-partial-text',
    headlineFocus: '仅留存 ¥96 年付起价与 21:04 CST 晚高峰 VLESS 9Gbps 实测截图',
    keyTakeaway:
      '宇宙云属于「商务资料明显缺失但拥有晚高峰实测图」的特殊实体。文本档案明确注明「现有资料不足以列出该品牌全部套餐、月流量与使用方式均待核实」，但它在 2026-08-11 21:04:24 CST（核心晚高峰）留下了珠海联通 9Gbps 32线程 MiaoSu VLESS 测速截图。',
    deepDiveTitle: '为什么宇宙云的 08-11 截图不能直接与 MAI-TEST-BOT 批次混排？',
    deepDiveBody:
      '阅读 `speedtest-manifest.json` 可见，2026-08-11 批次中 14 家使用的是 `MAI-TEST-BOT 2.0.0-dev`（5Gbps 后端、Shadowsocks），而宇宙云使用的是 `主端 4.3.3 / 喵速 4.7.0`（9Gbps 后端、VLESS）。9Gbps 物理后端上限高于 5Gbps，且测试时间恰处 21:04 晚高峰，这使其测试结果极具参考价值的同时，绝不可与其他 5Gbps 白天图片强行合并排出名次。',
    peerComparisonNote:
      '宇宙云与极连云、可信云一样缺少完整的梯度价目表，但宇宙云的套餐流量连基础档都未确定（仅知 ¥96/年历史起价），因此不建议未核实官网实时价格前盲目注册。',
    roadmapTask: '采集宇宙云当期官方完整套餐截图、确认客户端模式（是否支持第三方订阅）及 AI/流媒体独立检测。'
  },
  u1s1: {
    archetype: 'measured-rich',
    headlineFocus: '2025 年 IPLC 新牌 · 2000Mbps 带宽宣称与 22:33 晚间截图',
    keyTakeaway:
      'U1S1（别名：有一说一，2025年运营）采用 IPLC 专线与不限设备策略，套餐命名风格直白（¥96/年就是好用包至 ¥180/月 1500GB 我全都要包），同时拥有 2026-08-11 22:33:29 CST 晚间实测截图与 2026-10-19 地区汇总记录。因上线较新且资料内文提及的 1000GB 一次性包未在主表列出，需按谨慎月付策略评估。',
    deepDiveTitle: '「2000Mbps 带宽」宣传口径与大流量单价实算',
    deepDiveBody:
      '官方资料宣称 2000Mbps 带宽与晚高峰不限速，但这属于共享节点端口级的 Vendor Data 宣传，并不保证普通家庭单线程时刻跑满 2Gbps。价格上，¥20/120GB 起步中规中矩，但 700GB（¥100）和 1500GB（¥180，¥0.12/GB）在重度月付场景具备一定竞争力。',
    peerComparisonNote:
      '在同样具备晚间（21点–23点）测速图的 2025 年新品牌中，U1S1（22:33）侧重周期大流量与 IPLC 宣传，无忧链接（21:40）则额外附带了 50 节点流媒体解锁实测。',
    roadmapTask: '核实 1000GB 一次性流量包是否在售、确认第三方客户端订阅支持详情及连续多周晚高峰表现。'
  },
  lingmao: {
    archetype: 'measured-rich',
    headlineFocus: '中转优化 1 倍流量不限设备、价格/优惠码冲突与 10 月专属端调整',
    keyTakeaway:
      '灵猫网络（2025年运营）是少数明确标明走「中转优化线路」（而非全线标榜专线）的品牌，主打 1 倍流量、不限速不限设备，2026 年 10 月起改用专属客户端。留有 2026-08-11 18:45:40 CST 傍晚测速截图，但内部存在多处价格、优惠码（lmao888 vs lingmao）与不限时包矛盾记录。',
    deepDiveTitle: '灵猫网络三处文本冲突的完整还原与年付 Big 单价',
    deepDiveBody:
      '审计发现：1）基础数据写 19元/150GB，而详细套餐表写月付 Small 为 ¥25/150GB；2）总表备注含「不限时套餐」，但详细套餐表仅列年付小包、月/年 Small 及月/季/年 Big，无任何一次性不限时包；3）优惠码分别出现 lmao888 与 lingmao（且注明年付小包不适用）。排除这些矛盾后，其年付 Big（¥295/年，每月 300GB）折算仅 ¥24.58/月（约 ¥0.08/GB），账面流量单价较低，但考虑到 2025 年新牌身份，仍应先月付验证晚高峰抗压。',
    peerComparisonNote:
      '中转优化架构在成本上通常低于纯 IPLC，对应测试中其 10-19 香港速率（492Mbps）在同批属于正常可用水平；若您必须使用第三方 Clash 客户端，需留意其 2026-10 起转向专属客户端的限制。',
    roadmapTask: '核实灵猫官网真实在售月付门槛（19元 vs 25元）、不限时包是否存在及 lmao888/lingmao 优惠码有效性。'
  },
  jilian: {
    archetype: 'measured-partial-text',
    headlineFocus: '18 元 100GB IEPL + 双客户端生态与 22:46 晚间测速截图',
    keyTakeaway:
      '极连云（2024年运营）资料简炼，聚焦于 18 元/月 100GB 的 IEPL 方案，同时支持自研客户端与第三方订阅导入，明确标注覆盖常见 AI 工具使用场景，并拥有 2026-08-11 22:46:50 CST 晚间实测截图。缺失完整多档价目表与流媒体专项实测。',
    deepDiveTitle: '18 元入门档与 22:46 晚间实测证据价值',
    deepDiveBody:
      '相比只停留在口头宣传的品牌，极连云在 `22:46:50 CST` 留存了一张完整的 1122×1402 MAI-TEST-BOT 测速截图，使其「18元小额月付试跑」风险大幅降低。不过由于清单未展开极连云的大流量套餐、协议名称与逐平台解锁记录，对于高流量或 Netflix 特定区域用户仍需购前向客服确认。',
    peerComparisonNote:
      '极连云与光年梯同处于 18 元档且均支持双客户端生态：极连云少 10GB（100GB vs 110GB），但成立早一年（2024 vs 2025）且测速时间处于 22:46 晚间（光年梯测于 14:38 午后）。',
    roadmapTask: '补充极连云高阶月付/年付套餐全表、明确具体传输协议及 AI/流媒体脚本验证报告。'
  },
  guangnian: {
    archetype: 'measured-partial-text',
    headlineFocus: '18 元 110GB VLESS + IEPL 与 14:38 午后测速图',
    keyTakeaway:
      '光年梯（2025年运营）定位于低价与综合型专线之间，提供 ¥18/月 110GB、VLESS 协议、IEPL 专线以及自研+第三方订阅双支持，同时在品牌资料中涵盖 AI 与主流流媒体场景，并留有 2026-08-11 14:38:04 CST 实测截图。作为 2025 年品牌且测试时点为下午，晚高峰与长期表现待观察。',
    deepDiveTitle: '光年梯 vs 极连云：10GB 流量差之外的协议与时段细节',
    deepDiveBody:
      '光年梯比极连云每月多出 10GB 额度，且文本明确给出了 VLESS 协议标识（尽管 08-11 测速截图内协议显示 Shadowsocks，说明后端可能多协议并行）。在缺乏多档套餐明细与 20:00–23:00 晚高峰实测图的情况下，建议将其作为 ¥18 低门槛月付尝试选项。',
    peerComparisonNote:
      '同为 18 元区间，光年梯比极连云多了流媒体场景说明和明确 VLESS 标签，但极连云资历早一年且拥有 22:46 晚间截图。',
    roadmapTask: '补全光年梯完整多档套餐表与晚高峰 21 点时段实测数据。'
  },
  yifan: {
    archetype: 'measured-rich',
    headlineFocus: 'Hysteria 2 / VLESS-Reality / SS 三协议与大流量月付单价',
    keyTakeaway:
      '一翻云（2025年运营）全节点定位 IEPL 物理专线搭配原生住宅 IP 宣传，支持 Hysteria 2、VLESS-Reality、Shadowsocks 三协议与不限设备。套餐从 ¥98/年（60GB/月）、¥20–¥95 月付（150GB–1.2TB）到 500GB 不限时齐全，具备 2026-08-11 00:21:30 CST 截图与 10-19 地区表。注意优惠码有 yfy6666 与 1FLYYUN 两种记录且无免费试用。',
    deepDiveTitle: '三协议并行优势与「00:21 凌晨截图 vs 晚高峰 0 丢包宣传」核验',
    deepDiveBody:
      '对技术用户而言，一翻云提供 Hysteria 2 与 VLESS-Reality 让跨运营商（尤其是部分地区移动/校园网）抗丢包调优余地大增，且极致版 ¥95/1.2TB 折合每 GB 仅 ¥0.08。但需要严谨指出：品牌资料宣称的「晚高峰 0 丢包、单节点 2Gbps」目前**尚未有晚高峰实测图证实**——其 08-11 截图测于 `00:21:30` 凌晨低并发时段，10-19 表亦注明非晚高峰，加之官方无免费试用，建议先以 ¥20 轻享版自测。',
    peerComparisonNote:
      '与同样定位 20 元 150GB 起步的开源支持品牌比较，一翻云的现代协议组合（Hy2 + Reality）与大流量月付单价非常突出；优惠码请在官网结账测试 yfy6666 与 1FLYYUN。',
    roadmapTask: '补充一翻云晚高峰（20:00–23:00 CST）实测及 Hysteria 2 端口 UDP 表现对比。'
  },
  sogo: {
    archetype: 'measured-rich',
    headlineFocus: '15 国/地区广覆盖、自研客户端（含软路由）与优惠码冲突',
    keyTakeaway:
      'SOGO 云在归档清单中节点覆盖面最广（香港、台湾、日本、新加坡、美国、韩国等 15 个国家和地区），采用全线 IEPL + 三网 BGP 优化 + VLESS，不限速不限设备，拥有 2026-08-11 18:57:59 CST 傍晚测速截图与 10-19 地区记录。关键限制在于不提供第三方订阅链接（Clash/Shadowrocket 不可用），且总表注明为 2026 年新品牌。',
    deepDiveTitle: '「覆盖 15 国」与「专属软路由端」的实际使用评估',
    deepDiveBody:
      'SOGO 云提供 9 档完整价目表（含 120G–1TB 四档不限时），明确宣称自研客户端已覆盖 Windows、macOS、iOS、Android 及主流软路由，缓解了部分路由器用户对无第三方订阅的担忧，但依然无法接入用户自定义的 OpenClash 规则体系。另总表标优惠码 sss777 而详细卡片标 SOGO10000（9折），官方无免费试用，Claude/Gemini 标为视节点而定。',
    peerComparisonNote:
      '与同样覆盖广且锁定专属客户端的全球云（60+节点）相比，SOGO 云明确列出了 15 个国家/地区定位与自研软路由支持，并在 08-11 测到了 18:57 傍晚样本；两者均对希望自由管理 Clash 规则的玩家不够友好。',
    roadmapTask: '核实 15 国完整清单、自研软路由具体支持的固件列表以及 sss777 与 SOGO10000 优惠码可用性。'
  },
  kexin: {
    archetype: 'measured-partial-text',
    headlineFocus: '25 元档高透明度信息披露与 08-11 截图日期复核提示',
    keyTakeaway:
      '可信云（2024年运营，¥25/月 150GB）是清单中罕见显式披露自身数据局限的品牌——品牌资料直白指出「AI 与流媒体目前缺乏统一实测数据，应保持中性描述」，支持第三方客户端。虽具备 15:32:35 CST 测速 PNG，但 speedtest-manifest.json 专门备注其图底完整日历日期未清晰显示（按批次暂记 2026-08-11），发布前须人工复核原日志。',
    deepDiveTitle: '信息克制原则与待核实字段审查',
    deepDiveBody:
      '对比市面上动辄宣称「100%全解锁」「永不掉速」的营销文案，可信云在资料阶段主动标注 AI/流媒体缺实测，降低了用户的预期落差；且明确支持第三方通用客户端。然而当前文本库仍缺失高阶月付/年付套餐、节点覆盖清单与 AI 解锁脚本证据，客观评测只能将其定位为「具备第三方订阅与单次测速图的 25 元待补全观察对象」。',
    peerComparisonNote:
      '与同为 25 元/150GB、同在 08-11 下午 15 点区间测速的速界相比：速界明确强调 AI 工具场景并兼备自研端，可信云则胜在对自身数据缺口的诚实披露。',
    roadmapTask: '复核 可信云-节点测速实测.png 原始批次日期记录，补充完整套餐价格与独立 AI/流媒体脚本实测。'
  },
  sujie: {
    archetype: 'measured-partial-text',
    headlineFocus: '25 元档唯一重点强调 ChatGPT/Claude/Gemini 场景',
    keyTakeaway:
      '速界（2024年运营，¥25/月 150GB）采用 IEPL + VLESS，支持自研客户端与第三方订阅导入，并具备 2026-08-11 15:39:36 CST 实测截图。其最鲜明的品牌差异化在于明确主打 ChatGPT、Claude、Gemini 等 AI 生产力场景，同时务实提示「AI 可用性受 IP、地区和平台规则影响，不应承诺永久稳定支持」。',
    deepDiveTitle: 'AI 生产力定位与实测证据边界',
    deepDiveBody:
      '虽然速界在文字资料中围绕 AI 访问进行了明确倾斜，但站内现有的 `速界-节点测速实测.png`（15:39 CST）主要记录了节点延迟与带宽吞吐，并未包含逐节点的 OpenAI/Claude/Gemini 解锁校验列。因此本站将速界的 AI 支持状态标注为「资料重点强调（Vendor Supported）」，提示有刚性 AI 需求的用户先买单月实地验证日/新/美节点表现。',
    peerComparisonNote:
      '同为 25 元档，速界（150GB + AI定位 + 双端支持）适合 AI 主导型用户，而光速云极速版（¥25/168GB）在同等价格下多了 18GB 流量与更丰富的 7 档生态及 2020 年运营资历。',
    roadmapTask: '对速界执行独立 MiaoKo/地区解锁脚本实测，并补全除 25 元档外的年付/大流量套餐表。'
  },
  shanyue: {
    archetype: 'historical-only',
    headlineFocus: '纯 IPLC 骨干网定位、专属客户端与缺原始测速图说明',
    keyTakeaway:
      '闪跃定位中高端纯 IPLC 专线，强调骨干网晚高峰不掉速与原生 IP 流媒体解锁，采用专属客户端（不提供订阅链接）。提供 ¥96/年与闪动/飞跃/瞬移/跃迁四档月付（¥24–¥134，150GB–1000GB），优惠码 shanyue 8 折（年付不适用）。留有 2026-10-19 非晚高峰记录（HK 548Mbps），但缺成立年份与 2026-08-11 原始测速 PNG。',
    deepDiveTitle: '折后约 ¥19.2 的月付门槛与无实测图风险平衡',
    deepDiveBody:
      '若使用优惠码 `shanyue` 购买 24 元闪动月付（150GB），折后约 ¥19.20/月，实际门槛低于表面标价。然而「晚高峰稳如泰山」及「全解锁」目前完全依靠品牌文案与 10-19 非晚高峰单值表支撑，缺乏晚高峰独立实测图以及第三方客户端支持。对于必须使用路由器或自定义 Clash 规则的用户并不合适。',
    peerComparisonNote:
      '同在 ¥24–¥25 月付档且同样走专属客户端的还有隐形人（¥24/144GB）与 Firefly（¥25/150GB），三者目前均缺少独立晚高峰 PNG 截图，相对而言 Firefly 的多年付周期表更加完整。',
    roadmapTask: '核实闪跃开业运营年份与底层协议，并补采晚高峰实测图与流媒体测试矩阵。'
  },
  quanqiu: {
    archetype: 'measured-rich',
    headlineFocus: '全球 60+ 节点 Trojan/SS 专线中转与专属客户端模式',
    keyTakeaway:
      '全球云主打 60+ 全球节点规模与 Trojan / Shadowsocks 双协议（2Gbps+ 带宽资源定位），拥有 9 档完整套餐（含 ¥99/年 59GB 轻量、¥20–¥180 月付、三档不限时及 ¥680 独享定制），并留有 2026-08-11 15:50:43 CST 测速 PNG 与 10-19 地区记录。注意不提供订阅链接（仅专属客户端），且总表注为 2026 年新品牌，优惠码存在 qq88 与 qqy7777 冲突。',
    deepDiveTitle: '9 档完整定价与轻量版 59GB 细节观察',
    deepDiveBody:
      '全球云是极少数采用 Trojan + Shadowsocks 双协议定位的专属客户端机场。其轻量年付版为 ¥99/年 59GB/月，月付入门 ¥20 给 120GB（约 ¥0.17/GB），商业方案可达 1500GB（¥180，¥0.12/GB）。08-11 截图证明其已纳入本实验室初始测速归档，但因测于下午 15:50 且为 2026 新牌，建议先用 ¥20 入门档测试。',
    peerComparisonNote:
      '与同样定位大节点覆盖与专属客户端的 SOGO 云比较，两者月付门槛与定位十分接近（¥20/120G vs ¥25/150G），均有 08-11 原始截图，区别在于 SOGO 云明确列了 15 国与软路由自研端且采用 VLESS。',
    roadmapTask: '核实全球云专属客户端支持平台明细、qq88/qqy7777 优惠码实效及晚高峰性能复测。'
  },
  shandianshu: {
    archetype: 'not-tested-gap',
    headlineFocus: '5.6 元极限平价档规范样本（未测试 · 缺完整套餐与截图）',
    keyTakeaway:
      '闪电鼠（2024年运营）是 5 家「年付约 5.6 元/月（60GB/月）」极限平价品牌中档案表述最规范的代表：明确 IEPL 专线 + VLESS 协议 + 自研客户端与第三方订阅双支持，季付及以上 7 折（优惠码 sd88），且推广链接结构完整。但目前处于「未测试（Not Tested）」状态，缺少多档套餐表与节点测速证据。',
    deepDiveTitle: '极限低价 5.6 元/月档的风险收益边界',
    deepDiveBody:
      '折算每月不到 6 元的门槛决定了它的角色只能是「极低预算日常轻度访问或备用线路」。在完全没有独立测速截图和晚高峰丢包验证之前，建议切勿将其作为唯一工作生产力依赖，购前先确认季付折后实际结算金额与节点可用列表。',
    peerComparisonNote:
      '在 5.6 元五强（闪电鼠、大佬云、云界线、榴莲云、环球梯）中，闪电鼠与大佬云无链接格式异常、协议也明确标注为 VLESS，规范性略优于缺少协议的榴莲云和链接缺 # 号的云界线/环球梯。',
    roadmapTask: '补充闪电鼠完整套餐价目表、节点覆盖地区以及首次独立测速截图。'
  },
  yunjiexian: {
    archetype: 'not-tested-gap',
    headlineFocus: '5.6 元平价档 · 推广链接缺少 # 号及邀请码双版本警示',
    keyTakeaway:
      '云界线（2024年运营）基本规格与闪电鼠、大佬云完全一致（年付约 5.6 元/月 60GB、IEPL + VLESS、自研+第三方客户端、季付及以上 7 折）。审计中发现两大显著差异：其推广 URL 缺少标准哈希符号 `#`（仅采用 `/?code=...` 查询格式），且正文记录的 code（aycnwNUi）与总表 code（HBaZ91c6）不一致；尚无测速数据（Not Tested）。',
    deepDiveTitle: '链接格式异常核查与购买前置动作',
    deepDiveBody:
      '在单页应用（SPA）型机场前端面板中，缺失 `#/` 有时会导致特定路由器或浏览器打开注册页出现参数丢失或 404。因此点击入口时请务必检查是否正常跳转到注册界面且优惠/邀请状态正常加载；同样建议仅作极低成本测试观察，等待后续补齐测速档案。',
    peerComparisonNote:
      '规格与大佬云、闪电鼠高度重合，无明显产品端差异化，主要区分点在于链接格式异常警示与不同邀请码。',
    roadmapTask: '核实云界线实际可正常跳转的官方注册 URL，补齐套餐表与实测截图。'
  },
  liulianyun: {
    archetype: 'not-tested-gap',
    headlineFocus: '5.6 元档唯一未统一标注协议类型的品牌（未测试）',
    keyTakeaway:
      '榴莲云（2024年运营）同属年付约 5.6 元/月（60GB/月）的 IEPL 极限平价档，支持自研客户端与第三方订阅导入（优惠码 ll88 季付及以上 7 折）。它与其他 4 家同模品牌的最大差异在于：品牌资料未统一提供底层传输协议类型，且尚无测速截图（Not Tested）。',
    deepDiveTitle: '为什么缺失「协议类型」会影响客户端选择？',
    deepDiveBody:
      '如果订阅底层使用的是老旧 Shadowsocks/VMess 与现代 VLESS-Reality 或 Hysteria2，对客户端版本要求完全不同（例如旧版 Shadowrocket 或部分老路由器固件不兼容新协议）。在明确协议前选购存在一定盲盒风险，若对协议透明有要求，可对比明确标出 VLESS 的同价位选项。',
    peerComparisonNote:
      '在 5.6 元档阵营里，闪电鼠与大佬云已明确标出 VLESS；榴莲云须向客服或购后查看面板才可知晓实际协议。',
    roadmapTask: '核实榴莲云实际下发订阅协议类型、补充套餐明细与独立节点测速。'
  },
  shenxing: {
    archetype: 'not-tested-gap',
    headlineFocus: '14 元/月（120GB）中间档定位与新用户 7 折（未测试）',
    keyTakeaway:
      '神行加速（2024年运营）在同系平价品牌矩阵中切出了一个「中间档」：年付折算约 ¥14/月给到 120GB/月，容量刚好是 5.6 元档（60GB）的两倍，同样采用 IEPL + VLESS 与自研+第三方双客户端模式，优惠码 xs0077 享新用户 7 折。当前尚未收录独立测速截图（Not Tested）。',
    deepDiveTitle: '14 元 120GB 中间档的真实竞争力分析',
    deepDiveBody:
      '若新用户 7 折可实际作用于年付或季付，120GB 流量配合 VLESS 与第三方订阅支持，对轻中度跨设备用户具备一定吸引力；但在缺乏节点地区清单与任何测速图的情况下，仍须小心「折算年付门槛较高却未验证当地连通性」的问题。',
    peerComparisonNote:
      '神行加速填补了 5.6 元（60GB）和主流 20 元（120GB–150GB）之间的空白；若看重已经具备 08-11 测速证据的中间价格档，可先对比 ¥18 的极连云与光年梯。',
    roadmapTask: '补全神行加速多档价格表、节点覆盖地区及首轮晚高峰测速截图。'
  },
  huanqiuti: {
    archetype: 'not-tested-gap',
    headlineFocus: '5.6 元平价档 · 推广链接缺少 # 号与同模风险提示（未测试）',
    keyTakeaway:
      '环球梯（2024年运营）规格几乎与闪电鼠、大佬云、云界线相同（IEPL + VLESS + 年付约 5.6 元/月 60GB + 自研/第三方客户端 + 季付及以上 7 折码 HQ66），与云界线一样存在联盟注册链接缺少 `#` 号的特征。暂无测速与流媒体实测数据（Not Tested）。',
    deepDiveTitle: '同模品牌群中的筛选顺序建议',
    deepDiveBody:
      '在完全相同配置与价位下，优先选择链接规范、资料清晰的实体可减少注册与售后沟通成本。如选择环球梯，务必先测试保存链接能否正常直达官网并查看实时在售状态。',
    peerComparisonNote:
      '与云界线同样存在 URL 缺 `#` 特征，与闪电鼠/大佬云/榴莲云构成 5.6 元平价五子矩阵。',
    roadmapTask: '验证环球梯注册地址可用性，采集详细套餐、节点清单及首轮基准测试数据。'
  },
  tiziyun: {
    archetype: 'not-tested-gap',
    headlineFocus: '2025 年新牌 · 自研一键客户端与通用订阅双支持（未测试）',
    keyTakeaway:
      '梯子云（2025年运营）年付入门约 7.4 元/月（60GB/月），采用 IEPL + VLESS，标称 60+ 节点、2Gbps+ 独立带宽（含 500Mbps 高峰冗余）与快速工单客服。其最大产品差异点在于「自研全平台一键登录客户端 + 通用第三方订阅」双支持，比隐形人等封闭端灵活；但目前尚缺真实测速截图（Not Tested）。',
    deepDiveTitle: '「小白一键客户端 + 通用订阅双保留」的生态优势与待证项',
    deepDiveBody:
      '很多新机场为了降低客服成本而直接砍掉第三方订阅（如飞猫云、隐形人、无忧链接），这把软路由与高阶用户挡在了门外。梯子云在资料中同时保留了零门槛一键端与通用订阅，兼顾了新手入门与日后升级。不过品牌资料中「2Gbps+ 带宽」「500Mbps 高峰冗余」「完美解锁」均属 Vendor Data，有待真实测速图落地验证。',
    peerComparisonNote:
      '在同样主打「自研一键登录」的新品牌中，梯子云比隐形人多了通用订阅支持，价格入门门槛（¥7.4折算）也低于隐形人（¥9.08折算）；但在证据完善度上，尚不如已有 08-11 截图的飞猫云与无忧链接。',
    roadmapTask: '补充梯子云月付等完整多档套餐价格，并执行晚高峰测速与 AI/流媒体独立验证。'
  },
  lingdong: {
    archetype: 'historical-only',
    headlineFocus: '尾部历史档案（2026-08-09）· 含 07-20 珠海联通 60 测速解锁文字摘要',
    keyTakeaway:
      '灵动云（2025年开业，依资料规则置于列表后部）保留了 2026-08-09 历史品牌库档案，列出从 ¥99/年穿云至 ¥180/月 1.5TB 凌霄的多年付全周期价目表及三档一次性流量包。虽未附带原始测速图，但留有 2026-07-20/21 珠海联通 9Gbps（60 测速 / 60 解锁）文字摘要：速率 20–80MB/s、OpenAI 全解锁，但 TikTok 多失败、新/台 YT 送中、美国01 整节点失败、台湾落地识别偏欧（ES）。',
    deepDiveTitle: '2026-07 实测摘要暴露的真实优缺点与历史有效性警示',
    deepDiveBody:
      '灵动云的 2026-07 文字摘要非常坦诚地揭示了典型「偏科机场」的特征：OpenAI 表现优异、速率够用（20–80MB/s），但 HTTPS 延迟偏高且 TikTok 与港台流媒体区域定位瑕疵明显（台湾识别为西班牙 ES、新台 YouTube 送中、美国01 失败）。同时，档案距离当前已有一段时间，历史推广入口、优惠码（未核实）及至尊定制流量字段（截图遮挡）均标注为待核实。',
    peerComparisonNote:
      '同样位于尾部历史记录位的浪网（未实测）与 EdgeNova（无详测）相比，灵动云至少保留过一份非常具体的 60 节点解锁文字实测结果，但其近 30 日状态仍待重新查验。',
    roadmapTask: '核实灵动云最新有效网址与优惠码，重测近 30 日节点速率、TikTok 与台湾定位是否已修复。'
  },
  langwang: {
    archetype: 'not-tested-gap',
    headlineFocus: '尾部历史档案（2026-08-09）· 截图遮挡且完全未实测',
    keyTakeaway:
      '浪网（依资料规则排在后部）源自 2026-08-09 历史记录，截图层面标注 IEPL 专线并提供入门/进阶/高端/商业全周期（最高三年付 ¥5400）及流量包、定制线路。然而该品牌在原资料中明确标记为「未实测」，且入门档流量存在截图遮挡（截150G），设备限制、节点地区、协议、支付与客户端信息全数缺漏。',
    deepDiveTitle: '多核心字段缺漏下的风险边界提示',
    deepDiveBody:
      '对于一家缺失了「协议」「客户端」「设备数」「节点地区」「退款政策」与「任何测速数据」的历史记录品牌，用户无法在下单前判断自己常用的软件或目标地区是否可用。此外，部分多年付高端档金额高达数千元，**在独立复测和资料补齐完成前，切勿盲目选择长期高价档位**。',
    peerComparisonNote:
      '在尾部三品牌中，浪网的数据缺口最为显著（既无 07-20 测试摘要也缺协议和支付记录），目前仅保留作为历史价目归档。',
    roadmapTask: '核实浪网当前是否仍在正常运营，解锁并补全被遮挡的入门流量、协议、客户端与首轮实测截图。'
  },
  edgenova: {
    archetype: 'not-tested-gap',
    headlineFocus: '尾部历史档案（2026-08-09）· 限时月付 ¥15 与极界系列折算核查',
    keyTakeaway:
      '边缘节点 EdgeNova（依资料规则置于列表后部）源自 2026-08-09 历史记录，定位高速直连 / IPLC 与多线路自动分配，提供限时月付 ¥15（72G）、限时年付 ¥108（45G/月）以及极界标准/进阶/高级/极限四档，支持支付宝/微信/USDT 与 8 折码 TH888。未提供逐地区可比测速与 AI/流媒体独立实测（Not Tested）。',
    deepDiveTitle: '极界系列月付与年付价差核查（仅约 9 折）',
    deepDiveBody:
      '通过核算 EdgeNova 的历史价目可见：极界·标准月付 ¥25（12个月 ¥300）对应年付 ¥270（仅省 10%）；极界·极限月付 ¥200（12个月 ¥2400）对应年付 ¥2300（仅省 4.2%）。与常见年付 7–8 折的机场相比，EdgeNova 极界年付的折扣激励非常微弱，且未说明支持协议和客户端，因此即便验证可用，也仅建议从 ¥15 限时月付或 ¥25 标准月付试水。',
    peerComparisonNote:
      '相较于有 2026-08-11 实测截图且月付 18 元起的极连云、光年梯，EdgeNova 在缺乏实测证据与协议细节的条件下，性价比与透明度均处劣势。',
    roadmapTask: '核实 EdgeNova 入口有效性、具体采用协议、客户端兼容性并补全首次地区测速与 AI 测试。'
  }
};

function renderBrandPage(b: BrandEntity): string {
  const angle = ANGLES[b.slug];
  if (!angle) {
    throw new Error(`Missing bespoke angle for brand: ${b.slug}`);
  }

  const brandTests = TEST_RECORDS.filter((t) => t.brandId === b.brandId);
  const lowestEq = getLowestMonthlyEquivalent(b);
  const lowestMonthly = getLowestMonthlyPayPrice(b);
  const layoutStyle = b.dataStatus === 'measured' ? 'report' : 'commercial';

  const frontmatterFaqs = [
    {
      q: `${b.name} 属于什么线路与协议？客户端兼容情况如何？`,
      a: `${b.name} 在资料中标注线路为 ${b.lineTypes.join('、')}，协议记录为 ${b.protocols.join('、')}；客户端方面：${b.clientModeNote}`
    },
    {
      q: `${b.name} 的真实起步价与优惠码是什么？`,
      a: `${b.name} 月付起步记录为 ${lowestMonthly !== null ? `¥${lowestMonthly}/月` : '暂无完整月付明细'}，折算最低月均约 ${lowestEq !== null ? `¥${lowestEq}/月` : '待核实'}；优惠码记录为 ${b.couponCode || '暂无/待核实'}（限制：${b.couponRestrictions}）。`
    },
    {
      q: `${b.name} 是否有独立测速截图和晚高峰稳定性证据？`,
      a:
        brandTests.length > 0
          ? `目前站内收录了 ${brandTests.length} 份与 ${b.name} 相关的测试记录（${brandTests.map((t) => `${t.testDate} ${t.testTime}`).join('；')}），可作为参考；但单次快照仍不代表长期绝对稳定。`
          : `目前站内尚未收录 ${b.name} 的独立节点测速截图（状态：${b.dataStatus}），不建议把品牌宣传语直接当作实测结论。`
    }
  ];

  const yamlFaq = frontmatterFaqs
    .map(
      (f) =>
        `  - q: ${JSON.stringify(f.q)}\n    a: ${JSON.stringify(f.a)}`
    )
    .join('\n');

  const peerLinks = b.relatedBrands
    .map((slug) => {
      const peer = BRANDS.find((x) => x.slug === slug);
      return peer ? `{ title: '${peer.name} 评测档案', href: '/brands/${peer.slug}/', desc: '${peer.positioning.slice(0, 38)}...' }` : '';
    })
    .filter(Boolean)
    .join(',\n  ');

  // 针对四种不同原型调整文章章节顺序与信息重点，避免机械同构
  let bodySections = '';

  if (angle.archetype === 'measured-rich') {
    bodySections = `
## 一、实测证据与测速截图剖析（重点依据）

<TestMetadata slug="${b.slug}" />

<LatencyChart slug="${b.slug}" />

<SpeedReport brandId="${b.slug}" />

<PacketLossChart slug="${b.slug}" />

## 二、品牌技术专题与深度评估：${angle.deepDiveTitle}

${angle.deepDiveBody}

## 三、套餐价格全表与优惠限制核查

<PricingTable slug="${b.slug}" />

<AffiliateDisclosure brandSlug="${b.slug}" buttonLabel="前往 ${b.name} 官方入口" />

## 四、AI 工具与流媒体兼容性评估

<ServiceAvailabilityMatrix slug="${b.slug}" />

## 五、客户端兼容性与网络概念拓扑

<ClientCompatibility slug="${b.slug}" />

<NetworkDiagram slug="${b.slug}" />
`;
  } else if (angle.archetype === 'measured-partial-text') {
    bodySections = `
## 一、核心测速截图与测试条件核查

<TestMetadata slug="${b.slug}" />

<SpeedReport brandId="${b.slug}" />

## 二、差异化定位解析：${angle.deepDiveTitle}

${angle.deepDiveBody}

## 三、已知价格摘要与数据缺口清单

<PricingTable slug="${b.slug}" />

> [!WARNING] 待补充数据队列
> 当前 ${b.name} 仍待核实或补充以下信息：${b.missingFields.join('、')}。在补齐前，本站不擅自填补高阶套餐价格或虚假评分。

<AffiliateDisclosure brandSlug="${b.slug}" buttonLabel="访问 ${b.name} 官方入口核实最新套餐" />

## 四、客户端支持与服务可用性边界

<ClientCompatibility slug="${b.slug}" />

<ServiceAvailabilityMatrix slug="${b.slug}" />
`;
  } else if (angle.archetype === 'historical-only') {
    bodySections = `
## 一、品牌特征与资料冲突重点：${angle.deepDiveTitle}

${angle.deepDiveBody}

## 二、历史套餐价格表与成本计算

<PricingTable slug="${b.slug}" />

<AffiliateDisclosure brandSlug="${b.slug}" buttonLabel="查看 ${b.name} 历史入口" />

## 三、历史测试记录与测试数据边界

<TestMetadata slug="${b.slug}" />

<LatencyChart slug="${b.slug}" />

<TestHistory slug="${b.slug}" />

<PacketLossChart slug="${b.slug}" />

## 四、客户端兼容性与 AI / 流媒体记录

<ClientCompatibility slug="${b.slug}" />

<ServiceAvailabilityMatrix slug="${b.slug}" />
`;
  } else {
    // not-tested-gap
    bodySections = `
## 一、数据审计声明：当前未提供独立实测截图（Not Tested）

> [!CAUTION] 客观证据边界提示
> 截至最近核实日期（\`${b.verifiedAt}\`），${b.name} **尚未收录独立节点测速截图或流媒体脚本验证报告**。下方涉及的线路（${b.lineTypes.join('、')}）及服务定位均来源于归档品牌资料（\`Vendor Data\` / \`Historical Data\`），不可自动升级为实测结论。

<TestMetadata slug="${b.slug}" />

## 二、深度资料拆解：${angle.deepDiveTitle}

${angle.deepDiveBody}

## 三、现有套餐价格摘要与优惠入口

<PricingTable slug="${b.slug}" />

<AffiliateDisclosure brandSlug="${b.slug}" buttonLabel="前往 ${b.name} 入口核实实时信息" />

## 四、客户端支持、服务状态与待补齐清单

<ClientCompatibility slug="${b.slug}" />

<ServiceAvailabilityMatrix slug="${b.slug}" />

### 待补充内容建设任务
- **下一步核实任务**：${angle.roadmapTask}
- **缺失字段记录**：${b.missingFields.join('；')}
`;
  }

  // 为前 11 重点梯队与高证据品牌生成更深度的分析模块（纯真实数据展开，零虚构参数）
  const isPriorityRich = b.promotionPriority <= 11 || b.dataStatus === 'measured';
  const planCostSummary = b.plans
    .map((p) => {
      const gb = p.trafficGb !== null ? `${p.trafficGb}GB` : '流量待核实';
      const eq =
        p.monthlyEquivalentCny != null
          ? `折算 ¥${p.monthlyEquivalentCny}/月`
          : p.billingCycle === '一次性付费'
            ? '一次性买断'
            : '按周期';
      const perGb = p.pricePerGbCny != null ? `¥${p.pricePerGbCny}/GB` : '待核实';
      return `| ${p.name} | ${p.billingCycle} | ¥${p.priceCny} | ${gb} (${p.trafficPeriod}) | ${eq} | ${perGb} |`;
    })
    .join('\n');

  const priorityDeepChapter = isPriorityRich
    ? `
## 套餐每 GB 成本核算、多端部署与故障预案

### 套餐成本核算与周期决策

| 套餐名称 | 计费方式 | 标价 | 流量额度 | 折算月均 | 名义单价 |
|---|---|---:|---|---:|---:|
${planCostSummary}

> [!NOTE] 计费与购买提示
> - 凡属「年付折算」的低价门槛（如年付小包），下单时均须一次性支付整年总额，不可当作可按月退订的低月付方案。
> - 优惠码记录：\`${b.couponCode || '暂无/待核实'}\`（限制条件：${b.couponRestrictions}）。
> - 支付与退款：支付方式记录为「${b.paymentMethods.join(' / ')}」；退款规则为「${b.refundPolicy}」。

### 六大操作系统适配与连接排查建议

- **客户端生态结论**：${b.clientModeNote}
- ${
        b.thirdPartyClientSupport === 'supported'
          ? '支持标准第三方通用客户端（Windows/macOS 推荐 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [v2rayN](/clients/v2rayn/)；Android 推荐 [v2rayNG](/clients/v2rayng/) 或 [FlClash](/clients/flclash/)；iOS 可选 [Shadowrocket](/clients/shadowrocket/) 或 [Karing](/clients/karing/)；路由器可接入 [OpenClash](/clients/openclash/)）。'
          : b.thirdPartyClientSupport === 'not-supported'
            ? '当前定位为<strong>仅专属客户端模式</strong>，无法导出订阅至 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由。如果您依赖路由器透明代理或自定义 Rule-Set 分流，建议参考 [替代品牌矩阵](/risk/alternatives/)。'
            : '第三方订阅兼容性尚未在归档文档中写死，注册后建议先在官网「使用文档 / 订阅中心」确认是否提供 Clash 或 V2Ray 订阅地址。'
      }
- **常见异常应对**：若遇到单节点超时，先核对本地系统 UTC 时间并切换同地区备选编号（参考 [节点超时排查](/troubleshooting/node-timeout/)）；若访问 ChatGPT 或 Gemini 报错，优先切换至新加坡或日本节点并开启无痕窗口（参考 [AI 访问异常排查](/troubleshooting/service-blocked/)）。
`
    : '';

  return `---
title: ${b.name} 评测 (2026) - ${angle.headlineFocus}
description: ${b.name} 客观检测档案：包含价格套餐表、优惠码 ${b.couponCode || '待核实'}、协议与客户端支持、${brandTests.length ? '实测截图证据' : '资料状态审计'}、风险提示与同类品牌对比。
pubDate: 2026-11-25
updatedDate: ${b.updatedAt}
verifiedAt: ${b.verifiedAt}
category: 机场品牌评测
layoutStyle: ${layoutStyle}
dataStatus: ${b.dataStatus}
faq:
${yamlFaq}
---

# ${b.name} 深度评测与检测档案

**核心结论（Answer-First）**：${angle.keyTakeaway}

<BrandProfile slug="${b.slug}" />

${bodySections}
${priorityDeepChapter}
## 同类品牌横向对比与选型定位

${angle.peerComparisonNote}

### 综合优势与客观限制
- **已知优势**：${b.advantages.join('；')}
- **已知限制与风险**：${[...b.limitations, ...b.riskRecords].join('；')}
- **适合人群**：${b.suitableFor.join('；')}
- **不适合人群**：${b.unsuitableFor.join('；')}

## 信息来源、冲突留存与常见问题

<EvidenceSource slug="${b.slug}" />

### 常见问题（FAQ）

${frontmatterFaqs
  .map((f) => `**${f.q}**\n\n${f.a}`)
  .join('\n\n')}

<RelatedDocuments :links="[
  ${peerLinks}${peerLinks ? ',\n  ' : ''}{ title: '返回 31 家机场品牌库', href: '/brands/', desc: '多条件筛选所有收录品牌' },
  { title: '检测实验室横向报告', href: '/lab/reports/', desc: '查阅各品牌原始测速与限制说明' }
]" />
`;
}

function main() {
  let generatedCount = 0;
  for (const brand of BRANDS) {
    if (brand.slug === 'guangsuyun') {
      // 光速云已手写万字级专项页面，跳过覆盖
      continue;
    }
    const dir = path.join(process.cwd(), 'docs', 'brands', brand.slug);
    fs.mkdirSync(dir, { recursive: true });
    const content = renderBrandPage(brand);
    fs.writeFileSync(path.join(dir, 'index.md'), content, 'utf-8');
    generatedCount++;
  }
  console.log(`Generated ${generatedCount} bespoke brand review pages (plus hand-crafted guangsuyun).`);
}

main();
