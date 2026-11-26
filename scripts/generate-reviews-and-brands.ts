import fs from 'node:fs';
import path from 'node:path';
import { BRANDS, BRAND_BY_SLUG, getLowestMonthlyEquivalent, getLowestMonthlyPayPrice } from '../data/brands';
import { TEST_RECORDS } from '../data/tests/tests';
import { AFFILIATE_LINKS } from '../data/links';
import { BRAND_COMPARISONS } from '../data/articles/catalog';
import type { BrandEntity } from '../data/types';

type ReviewArchetype =
  | 'exclusive-first'
  | 'peak-evidence-first'
  | 'conflict-audit-first'
  | 'veteran-ecosystem-first'
  | 'historical-or-dedup-first'
  | 'not-tested-template-audit';

interface BespokeProfile {
  archetype: ReviewArchetype;
  headlineFocus: string;
  keyTakeaway: string;
  customSectionTitle: string;
  customSectionBody: string;
  peerNote: string;
  nextAuditTask: string;
}

const PROFILES: Record<string, BespokeProfile> = {
  muguang: {
    archetype: 'veteran-ecosystem-first',
    headlineFocus: '2023老牌 BGP 智能调度与 9 档全周期套餐评测（缺原始 PNG）',
    keyTakeaway:
      '暮光加速（2023年建档）覆盖从 ¥109/年（70GB/月）到 ¥180/月（1500GB/月）、三档不限时（¥219–¥959）及 ¥600 定制共 9 档完整套餐，明确覆盖 Linux 与多设备同时在线。需要注意两处客观限制：优惠码存在 muguang5555 与无公开优惠码的文档冲突；且目前只有 2026-10-19 非晚高峰汇总表，尚未收录 2026-08-11 原始测速 PNG 截图。',
    customSectionTitle: '9 档宽幅周期定价与 Linux 多设备适配度深度评估',
    customSectionBody:
      '从成本斜率看，暮光加速高阶周期单价优于许多入门级小盘：月付由 ¥20/120GB（¥0.17/GB）稳步降至 ¥180/1500GB（¥0.12/GB），适合需要大额流量的月付长期用户；相反其一次性不限时包（¥219/150GB 至 ¥959/800GB）单价在 ¥1.20–¥1.46/GB，明显高于站内不限时梯队均值，因此不建议当作纯粹囤流量省钱方案。此外资料明确列出 Linux 系统支持，但未写死是否完全开放第三方 Clash 订阅，Linux 命令行用户下单前宜先行工单核对订阅导出方式。',
    peerNote:
      '与同样覆盖 Linux 且拥有完整高档定价的老牌光速云对比，暮光加速缺乏 08-11 原图与 5 张 MiaoKo 实证且优惠码存疑，因此初试门槛建议锁在 ¥20 基础档。',
    nextAuditTask: '补充暮光加速晚高峰（20:00–23:00 CST）实测截图、明确传输协议名称与第三方订阅开放状态。'
  },
  feimao: {
    archetype: 'exclusive-first',
    headlineFocus: '免配置专属客户端、¥84 学生版与 08-11 早间实测评测',
    keyTakeaway:
      '飞猫云（2023年运营）把定位压得非常聚焦：采用「官方专属客户端登录即用」，完全放弃第三方 Clash/Shadowrocket 订阅导出。提供 ¥84/年学生版（50GB/月，折算 ¥7/月）至 ¥150/月宇宙版（1000GB）及 ¥680 不限时共 7 档选择，配备 8 折码 flycat888，并有 2026-08-11 08:52 CST 原始截图与 10-19 地区记录（HK 21ms/526M）。适合极度反感调规则的新手，但不适合软路由与开源技术流。',
    customSectionTitle: '为什么飞猫云主动放弃 Clash 生态？专属模式优劣实战界定',
    customSectionBody:
      '在客户端技术支持成本极高的环境下，飞猫云选择只做自研专属端等于把 YAML 语法崩溃、Rule/Global 误切、系统代理死锁等问题全部从用户眼前剥离。对于单纯打开浏览器搜资料、看视频的新人或长辈平板非常省心；然而硬伤同样显著：OpenWrt 软路由（OpenClash/PassWall2）、Linux 无头端以及靠 Mihomo 全局覆写锁定 AI 地区的用户均完全无法使用。另外在价格效率上，其 ¥84 学生版极便宜但 ¥680/1TB 不限时门槛偏大，且设备数限制、支付与退款细节待补充。',
    peerNote:
      '在专属端体系内，飞猫云（¥84 学生版、2023年）与无忧链接（¥79 MINI、07-18 晚高峰双图）形成鲜明对比；需要 Clash 自由分流者则应转向光速云对比评估。',
    nextAuditTask: '补充飞猫云 20:00–23:00 CST 晚高峰截图、并发设备数上限与独立流媒体解锁核验。'
  },
  weifeng: {
    archetype: 'conflict-audit-first',
    headlineFocus: '7元 vs 11.42元价格口径冲突、微风PNG索引核查与 IEPL 性价比评测',
    keyTakeaway:
      '微风网络（2023年运营）主打高性价比入门 IEPL 机场与 7×24 客服（夜间含 AI 值守），拥有 2026-10-19 香港 25ms/546Mbps 基准记录及「微风-节点测速实测.png」原图。审计重点揭示两项核心差异：摘要文字出现「年付约 7 元/月 50GB」，但详细套餐表最低年付清风为 ¥137/100GB/月（¥11.42/月）；且原始 PNG 文件未列进 speedtest-manifest.json 16 条索引（索引录了快狸），本站手工保留标注复核状态。',
    customSectionTitle: '两重历史文件冲突与「乘风 ¥27/200GB」定价梯度拆解',
    customSectionBody:
      '不遮掩源数据出入是独立评测的第一底线。清风 ¥137/年（每月 100GB）虽然无法像摘要那般 7 元月均起跳，但实际按 100GB 月用量合算依然维持在极健康的 ¥0.11/GB；月付门槛「乘风 ¥27/200GB（¥0.14/GB）」虽略高于部分 18–20 元小包，却给足了 200GB 配额。另注意两档一次性流量包：信风 ¥200/270GB（¥0.74/GB）与长风 ¥370/570GB（¥0.65/GB）在同级别不限时包中具备不俗性价比。因协议在文档（VLESS）与图片（SS）并存且客户端开放状态待写死，下单前请先核实面板。',
    peerNote:
      '原始资料提及微风网络与 Firefly 等品牌存在关联；相比缺 PNG 图且不支持微信支付的 Firefly，微风保有实测 PNG 与大额不限时梯队优势。',
    nextAuditTask: '人工二次核实微风测速 PNG 准确测试时段，确认 Clash/Shadowrocket 第三方导入及 7元/11.4元以官网何者为准。'
  },
  dalaoyun: {
    archetype: 'not-tested-template-audit',
    headlineFocus: '5.6元平价同模矩阵（未测试 · 缺详价与节点清单深度核查）',
    keyTakeaway:
      '大佬云（2024年运营）隶属本站审计的「年付约 5.6 元/月（60GB/月）」五家同模平价组，档案明确记录 IEPL 专线、VLESS 协议、自研+第三方客户端双支持及季付以上 7 折码 dly888，链接格式完整。但截至目前，该品牌缺乏独立测速截图、多档月付表与地区清单，评测评级严格标为 Not Tested。',
    customSectionTitle: '五家 5.6 元同模品牌特征剖析：规范字段之外的未测空白风险',
    customSectionBody:
      '对比大佬云、闪电鼠、云界线、榴莲云与环球梯可见：五者产品结构与描述口吻几乎全同（均 5.6 元 60G、IEPL、7 折优惠）。大佬云相对可取之处在于没有出现云界线/环球梯那样的 URL 缺 `#` 格式异常，也比榴莲云更明确地标出了 VLESS 协议与季付以上 7 折码 `dly888`。但必须清醒告知读者：折算每 GB 约 ¥0.09 的低成本锚定与无任何截图支撑的现状，意味着它绝对不能作为关键办公唯一主力，仅宜做低预期小额摸底或关注补测。',
    peerNote:
      '与同属五子同模且规格同完备的闪电鼠处于完全同等观察档位；需要明确 08-11 实测背书的百元内老牌请转看光速云（¥99）或星岛梦（¥96）。',
    nextAuditTask: '获取大佬云完整各周期价格表、覆盖国家清单并采集首轮晚高峰实测图。'
  },
  xingdaomeng: {
    archetype: 'veteran-ecosystem-first',
    headlineFocus: '2020年老牌 IEPL · 全线 1 倍率不限设备与 1TB 不限时生态评测',
    keyTakeaway:
      '星岛梦与光速云是全库仅存的两家 2020 年起步老牌，明确承诺全线 IEPL 专线、1 倍流量扣费与不限设备数量，覆盖含韩国与东南亚在内的多亚太地区。具备 9 档完整套餐（¥96 年小包、¥25–¥130 月付及 100G/300G/1TB 永久不限时）、08-11 01:48 CST 截图与 10-19 地区表。短板在于 08-11 截图处于凌晨 01:48 低并发闲时、缺失多网与 AI 实测图，且第三方订阅开放边界未在文案写死。',
    customSectionTitle: '1 倍率不限设备承诺与「¥100 / ¥300 / ¥600(1TB)」三阶不限时拆解',
    customSectionBody:
      '面对多台家庭手机/电脑共用且害怕 2x 倍率隐性吃流量的用户，星岛梦白纸黑字的「1 倍流量 + 不限设备」在实操安心度上很有诚意。三档永久包中，¥100 买 100GB（¥1.00/G）方便把紧急容灾试错成本锁死在整百元；而 ¥600 买 1TB 更是把单价拉平到与光速云 147 相同的 ¥0.60/GB 谷底线。遗憾是文本标注 Trojan 而实测图显示 SS、未彻底说明是否支持 OpenWrt 等第三方全协议导入、且缺乏支付退款条款，建议先用月付 ¥25/150G 或 ¥100 小永久体验核实。',
    peerNote:
      '同 2020 老牌内部与光速云比较（详见独立对比文）：光速云胜在明确支持 Clash/小火箭与 ¥147 轻永久即享 ¥0.60/G，星岛梦胜在韩国/东南亚描述与 1TB 大额永久池。',
    nextAuditTask: '补测星岛梦 20:00–23:00 晚高峰并发速度，核实面板订阅兼容格式与具体退款/支付渠道。'
  },
  yinxingren: {
    archetype: 'exclusive-first',
    headlineFocus: '企业级 IPLC 专属端（无试用、不支持第三方、全区零实测与两处冲突）评测',
    keyTakeaway:
      '隐形人（2024年运营）面向高价位企业级 IPLC 定位，月付 ¥24–¥185（144GB–1.6TB）及 ¥680 定制，总表宣称「1小时故障修复（属自述）」。购前须高度警惕四项客观硬制约：1）不提供第三方订阅链接（Clash/OpenWrt 完全不可用）；2）不提供免费试用；3）站内 `10-19` 表全区空白且无 `08-11` 测速图（属于 Not Tested）；4）原始文件存在 100G vs 144G 及 moon80 vs yxr888 优惠码冲突。',
    customSectionTitle: '闭源锁定风险评估与文档内部双重参数矛盾核对',
    customSectionBody:
      '在一众主打「开箱即用专属端」的机场里，隐形人把价格切进了中高位段（白银纪元月付 ¥24 起步、年付折算也超过 ¥9），同时又在规则上完全关闭了第三方订阅导出与任何免费试用机会——这意味着如果您平时使用软路由、Linux 终端或习惯自己调 AI 分流规则，下单后将完全无法兼容。叠加主摘要写作「¥24/100GB + yxr888」而详情写「¥24/144GB + moon80 8折」的冲突，以及缺乏任何独立测速 screenshot 证言，在未补测前绝不建议直接押注年付或千元不限时档。',
    peerNote:
      '与同样自研免配但「保留了通用订阅双支持」的梯子云，或具备 07-18/08-11 真实截图的飞猫云/无忧链接比起来，隐形人缺乏第三方数据背书与工具灵活性。',
    nextAuditTask: '采录隐形人独立港/日/新/美实测截图与解锁图，官方核销 moon80 vs yxr888 及 100G/144G 真值。'
  },
  ermao: {
    archetype: 'conflict-audit-first',
    headlineFocus: '全线 IEPL 1x 不限设备、独家定制端与新加坡矛盾冲突评测',
    keyTakeaway:
      '二猫云（2023年运营）主打「专注长期、不做低价跑路盘」，全线 IEPL 1 倍率不限设备且搭配独家定制客户端，拥有 ¥89 年付、¥99/100GB 不限时与白猫/橘猫/牛奶猫/黑猫（¥20–¥160）四档月付，具备 2026-08-11 10:45 原始截图与 10-19 表（HK 22ms/481M）。需注意两处客观限制：文字介绍曾言缺乏新加坡站而 10-19 表含新加坡记录，且 Claude/Gemini 明确标示「视节点而定」。',
    customSectionTitle: '「四猫梯度单价倒挂」现象剖析与新加坡节点图文对照核实',
    customSectionBody:
      '算清二猫云各档单价可见一项反常规律：入门白猫版 ¥20/130GB 合 **¥0.15/GB** 性价比很整齐；但上探到橘猫（¥40/230G，¥0.17/G）至牛奶猫/黑猫（¥80/430G、¥160/850G，均跳到 **¥0.19/GB**），大流量边际成本不降反升，比光速云与一翻云中高档贵出明显一截。此外产品文本不仅对新加坡站存在矛盾说明（可能系不同时期节点增减造成历史文本差异），还坦言大预算/重度玩家亦或预算敏感短期用户各有更适配品类，整体定位偏向「20 元档稳健不限设备日常尝鲜」。',
    peerNote:
      '同为 ¥20 月付门槛对比：二猫云胜在 2023 年资历、1x 不限设备与 08-11 真实原图；若对比一翻云（¥20/150G 含 Hy2 三协议开放），后者在中大流量单价与 Clash 软路由明确开放上占优。',
    nextAuditTask: '查证二猫云官网当下实装新加坡节点状态，以及独家定制端是否彻底封堵第三方订阅导出。'
  },
  wuyou: {
    archetype: 'peak-evidence-first',
    headlineFocus: '2026-07-18 晚高峰 50 节点双实测图与 2026-10 专属端转型深度评测',
    keyTakeaway:
      '无忧链接（2025年运营）提供了全站最硬核的一手晚高峰实测样本：2026-07-18 21:40 & 21:47 CST（珠海联通 9Gbps MiaoKo）50/50 全节点测速及御三家流媒体对照图！实测香港均值 518–547MB/s 且 Netflix/Disney+ 50/50 对应国全解，同时未掩盖新加坡 SIN-02 跌至 17.59KB/s 及 HKG-01 YouTube 送中。重要变量提醒：自 2026 年 10 月起该品牌全面转为官方专属客户端登录，已不适配开源 Clash 与软路由。',
    customSectionTitle: '21:40 CST 核心晚高峰双图逐节点拆解与「专属端转型」影响',
    customSectionBody:
      '这组 `07-18` 晚间测试极大拉升了无忧链接的技术置信度：在 VLESS 9Gbps 后端下，除极个例 `SIN-02`（17.59KB/s）与少量新加坡/台湾 UDP 受限外，绝大部分节点呈现高吞吐与 FullCone UDP，且 15 个香港节点与十余个日/新/美节点构成扎实冗余。全线 1 倍率 + 不限设备搭配 ¥19/100GB 月付及 ¥108/100GB 不限时也降低了试水门槛。但请务必注意：2026 年 10 月后产品由免转换订阅转为闭源专属客户端，导致过往自由配置 Rule/OpenClash 的极客玩家流失生态兼容性，购买前应充分权衡自身设备依赖。',
    peerNote:
      '同处 2025 年新牌且具备 21–23 点晚间实测图的有 U1S1（22:33 晚测、无流媒体图）；在同为专属客户端的赛道里，无忧与飞猫云对比明显胜在交出了极扎实晚高峰全图。',
    nextAuditTask: '追踪 2026 年 10 月切换专属客户端后的新版客户端稳定度与 ChatGPT/TikTok 脚本复测。'
  },
  weitu: {
    archetype: 'veteran-ecosystem-first',
    headlineFocus: '2023 IPLC 1x 10 档精细价目、限时 ¥14.9 档与永久包高价值评测',
    keyTakeaway:
      '唯兔云（别名 V2 云，2023年运营）定位 IPLC 专线、1 倍流量、不限速不限设备且资料标注 60+ 节点，提供全库最细的 10 档阶梯定价（含 ¥79.9 年付限量、¥14.9 假日限时月付、常态 ¥19.9/150GB 及三档永久包），留有 2026-08-11 13:55 午后测速 PNG 与 10-19 表（HK 27ms/500M）。需要补齐核对的点是：文档标注 Trojan 而实测图显示 SS，且第三方订阅是否开放未明示。',
    customSectionTitle: '10 档阶梯成本分析：为什么 ¥19.9/150GB 与 ¥160/200GB 不限时竞争力突出',
    customSectionBody:
      '如果不追求复杂的三协议高玩调整，单算费用与透明倍率，唯兔云的定价模型极具诚意：常态普通版 ¥19.9/150GB 把单位成本压在 ¥0.13/GB，专业版 ¥59.9/500GB 压至 ¥0.12/GB，配合明文承诺 `1 倍流量` 不限设备，适合多端家用及日常追剧；在应急备胎维度，¥160 买 200GB（¥0.80/GB）与 ¥340 买 500GB（¥0.68/GB）也比多数新品牌便宜整整一档。但必须客观提示：08-11 截图测于午后 13:55（非 21 点高峰）且协议存在 Trojan/SS 双注，软路由及特定协议需求买家请在官网面板先行确认。',
    peerNote:
      '对比同 2023 年、同样 1 倍不限设备的二猫云（¥20/130GB）与星岛梦（¥25/150GB），唯兔云在常态 150GB 与大流量月付上的单价更具吸引力；对比明确开放三协议的一翻云，两者在 20 元档各擅长「资历倍率」与「协议清晰度」。',
    nextAuditTask: '核实唯兔云官网面板当前对第三方 Clash/Shadowrocket 订阅导出政策与晚高峰样本补充。'
  },
  firefly: {
    archetype: 'historical-or-dedup-first',
    headlineFocus: '实体合并去重审计、「免翻墙面板 / 无微信」与历史参考评测',
    keyTakeaway:
      '经实体去重校验，清单第 8 项「Firefly」与尾部 2026-08-09 附录「Firefly 萤火虫」实为同一品牌主体（联盟域同指 vip02.fireflyaff.com），本站已严格合并建档并全部保留差异说明。其主打 IPLC + VLESS 架构、免翻墙直连官网、支持支付宝/USDT（无微信），2026 年 10 月起限定专属客户端且优惠码 firefly 仅限周期档（年付小包不适用）。注意：在 10-19 历史表中美国录得同批极高 30Mbps，但全库缺少 08-11 原始测速 PNG 支撑。',
    customSectionTitle: '去重合并真相解读与「缺乏原始 PNG 截图」之下的客观审慎界线',
    customSectionBody:
      '读取早期合并前两份源记录发现主要差异在尾部旧入口（历史记录注明 `vip02` 地址与周期差异）与文案细节。去重整合后的真实图景是：Firefly 提供了从 ¥96/年到 Lite/Plus/Blaze/Nova 月付至三年付全周期表，资料亦称「8 年团队运营」与「全流媒体/ChatGPT 解锁」；然而上述「8年老团队」「不限速」「全解锁」在本站审计框架下全部属于未经图片原档佐证的 Vendor 自述或 `Historical` 10-19 文字记录（其中新加坡 445Mbps、美国 30Mbps 均注明非晚高峰）。外加 2026-10 已转封闭专属客户端、无微信支付且 Lite/Plus 等多年周期金额不小，建议仅做单月小额检验。',
    peerNote:
      '同系关联的微风网络至少已交付 08-11 实测 PNG 图；若看重免费下载开源工具加标准第三方导入，亦请避开已改专属端的 Firefly。',
    nextAuditTask: '补采 Firefly 首张独立带时间戳 PNG 测速与流媒体脚本结果，复查免翻墙入口连续可用性。'
  },
  yuzhou: {
    archetype: 'peak-evidence-first',
    headlineFocus: '9Gbps 晚高峰 21:04 VLESS 实测强证据 vs 商务套餐字段重度缺失对比评测',
    keyTakeaway:
      '宇宙云代表了一种极其少见的反差档案：「硬件晚高峰测速凭证很硬，但商业价目表几乎空白」。它在 2026-08-11 21:04:24 CST（纯正晚高峰时段）留下珠海联通 9Gbps 32 线程 MiaoSu VLESS 测速截图，证明过当时晚间高负载下的流畅带宽潜力；但文本资料明确标注「现有资料不足以列全套餐、流量额度、月付门槛、客户端支持与成立年份均严重缺失（Partial）」。',
    customSectionTitle: '为什么「有 21:04 晚高峰图」依然只能给它打「Partial 部分待核实」？',
    customSectionBody:
      '阅读 `speedtest-manifest.json` 可见，2026-08-11 批次里大多数品牌跑在 5Gbps SS 上，唯有宇宙云跑在 `主端 4.3.3 / 喵速 4.7.0` 9Gbps 后端且正逢晚上九点高峰测试——这是它极其值钱的地方（且绝不能拿去和 5Gbps 白天图直接乱排名）。然而在用户最关心的商业购买信息上，除了一句「历史起价约 ¥96/年」与高档「¥1000/月独享」，究竟 20 元能不能按月买？一个月给 100G 还是 50G？支不支持 Clash？全部空白！本站严守绝不脑补编造数字的底线，将其标为高观察待补完状态。',
    peerNote:
      '与同样缺完整阶梯表但留存 22:46 晚图的极连云相比，极连云至少清楚写明了 ¥18/100GB 月付门槛与第三方开放支持，购前确定感比宇宙云明确得多。',
    nextAuditTask: '访问官网补采宇宙云完整月付/年付价目截屏、确认第三方订阅兼容性及成立年份记录。'
  },
  u1s1: {
    archetype: 'peak-evidence-first',
    headlineFocus: '2025年 IPLC 新牌 · 22:33 晚间截图、2000M 口宽边界与大流量月付评测',
    keyTakeaway:
      'U1S1（别名有一说一，2025年建档）主打全线 IPLC 专线与不限设备数量，覆盖 ¥96/年与 ¥20–¥180 五档直白命名的月付套餐（700G 仅 ¥100、1500G 仅 ¥180 合 ¥0.12/GB），保有 2026-08-11 22:33:29 CST 晚间实测 PNG 与 10-19 地区记录（HK 538M、SG 408M）。需要留意：宣传中「2000Mbps 带宽」「晚高峰不限速」属于分享节点母鸡端口上限的自述宣传，另外内文提到的 1000GB 一次性包未进入主价目表且客户端模式待确认。',
    customSectionTitle: '22:33 CST 夜间快照价值评估与重度 1.5TB 档位成本核算',
    customSectionBody:
      '作为 2025 年才登场的新锐品牌，U1S1 最大亮点是在 22:33:29 夜晚时段留下了可溯源 1122×1402 PNG 测试原图（结合 10-19 表 HK 538Mbps 的表现），摆脱了纯纸上谈兵嫌疑；大流量段定价尤其猛，1500GB 月付只收 ¥180（合 ¥0.12/GB，且不限设备），在需要高频视频和文件传输的高耗流量户眼里相当抢眼。但仍需严守两点风控：一是新品牌不要跳过月付阶段直接买年付；二是官网主表里尚未见到文档提及的 1000GB 不限时包具体价位与客户端开放政策，务必在后台面板逐一确认。',
    peerNote:
      '同样有晚 21–23 点实测的 2025 新牌中，无忧链接多了 50 节点流媒体解锁截图，U1S1 则保留大流量 ¥180/1.5TB 路线（若确认开放第三方则更具扩展度）。',
    nextAuditTask: '核实 U1S1 1000GB 一次性包实售价、第三方 Clash/小火箭兼容情况及连续多周晚高峰表现。'
  },
  lingmao: {
    archetype: 'conflict-audit-first',
    headlineFocus: '坦诚「中转优化 1 倍率」定位、多处文本价格冲突与 10 月专属端评测',
    keyTakeaway:
      '灵猫网络（2025年运营）是少数不强行包装成纯物理专线、而是坦诚标明「中转优化线路（1 倍率、不限速不限设备）」的新锐机场，拥有 2026-08-11 18:45 CST 傍晚 PNG 与 10-19 数据（HK 21ms/492M）。核心需留意三处资料冲突与变化：1）月付起步存在 ¥18.8/100G vs ¥25/150G 口径差；2）总表提及含不限时但详表缺席（存在 128元/100G vs 100元/128G 反向写法）；3）优惠码同时录有 lmao888 与 lingmao；4）2026-10 起改为专属客户端模式。',
    customSectionTitle: '如实坦白中转定位的务实态度 vs 三重文本口径冲突全拆解',
    customSectionBody:
      '在充斥着「满口 10G IEPL」的市场环境里，灵猫网络肯老老实实注明自己是中转优化并保留 1 倍流量与 21ms/492Mbps 的 10-19 实测表现，这种务实态度非常拉好感；且其 Big 年付档 ¥295/年（每月 300GB，合 ¥24.58/月 · 仅 ¥0.08/GB）在账面单位成本上堪称惊人。然而同一品牌多版本文档之间保留下来的冲突数量较多——尤其 `¥128/100GB` 与 `¥100/128GB` 疑似笔误颠倒，外加 2026-10 客户端转为闭源专属端，因此最稳的做法是用基础单月包检验后再谈年付。',
    peerNote:
      '如果纯粹比较 2026-10 起均走专属端的新晋选手，无忧链接（¥19 起）多了晚 21:40 流媒体全检双图，灵猫则在 Big 年付超大单月流量（300G）价格上更激进。',
    nextAuditTask: '核实官网在售实时月付起价、不限时包有无与价格正反顺序，以及专属端最新稳定性。'
  },
  jilian: {
    archetype: 'peak-evidence-first',
    headlineFocus: '¥18/100GB 极简 IEPL · 双端支持与 22:46 最晚入夜截图评测',
    keyTakeaway:
      '极连云（2024年运营）文本档案高度精简，聚焦于 ¥18/月 100GB 的 IEPL 入门档位，核心加分项在于同时提供「自研端 + 第三方通用订阅导入」与 AI 场景标注，并握有全批 08-11 中最晚入夜时刻（22:46:50 CST）拍摄的 1122×1402 PNG 实测截图。缺失点是大流量梯度价目、节点覆盖国家列表及具体流媒体截图。',
    customSectionTitle: '¥18 预算区间里极稀缺的「22:46 晚间 PNG + 开放第三方」组合价值',
    customSectionBody:
      '在低于 20 元真月付且确定支持导出进 Clash Verge Rev / OpenWrt 软路由的赛道上，很多同价甚至更贵的竞品要么没有测速图、要么拍在凌晨两点，而极连云不仅给出 `22:46` 核心夜间测试样本，还保持双客户端开放兼容性。局限在于当前公开文案几乎没有交代更高阶套餐（200G/500G/年付）以及具体的传输协议名称（仅图片反映 Shadowsocks），适合当 18 元超低试水或轻量研究单月验证对象。',
    peerNote:
      '与同样定位 ¥18 入门双端的 2025 品牌光年梯相比：光年梯每月多给 10GB（110G）并写明了 VLESS 与流媒体说明，极连云则成立早一年且测试时点处于晚间 22:46（光年梯测在 14:38）。',
    nextAuditTask: '补充极连云官网完整高阶套餐价格阶梯、真实协议名称及 AI/流媒体专项测试记录。'
  },
  guangnian: {
    archetype: 'historical-or-dedup-first',
    headlineFocus: '¥18/110GB VLESS + IEPL 双客户端支持与 14:38 午后截图评测',
    keyTakeaway:
      '光年梯（2025年运营）主推 ¥18/月 110GB 入门档，定位 IEPL 专线与 VLESS 协议，支持自研客户端和第三方订阅导入且覆盖 AI 与主流流媒体说明，拥有 2026-08-11 14:38 CST 实测 PNG。客观观察点包括：文档写 VLESS 而 08-11 图显示 SS（多协议/版本差）、测试在下午 14:38 非晚高峰，且缺多档套餐详情。',
    customSectionTitle: '协议双面记录、¥18/110GB 容量效率与新品牌缺项审查',
    customSectionBody:
      '相较极连云，光年梯同价位 18 元能拿到 110GB 且在文档里主动写出 VLESS 协议与流媒体兼容描述（对使用 Mihomo / Shadowrocket 的用户兼容性直观）。同时，我们在 08-11 测试截图底层发现协议栏记录为 Shadowsocks，这表明后台同样可能并存传统 SS 协议池（按各自来源真实并存披露）。作为 2025 年刚上线新兵且缺晚高峰图及年付/大包明细，首购只宜保持 ¥18 单月实验态度。',
    peerNote:
      '同 18 元双端对比极连云，一个强在「夜间 22:46 测图与早一年运营」，一个强在「多 10G 与明确 AI/流媒体/VLESS 文档覆盖」。',
    nextAuditTask: '补全光年梯全周期套餐表、确认 20:00–23:00 晚高峰稳定度并验证 AI 解锁图。'
  },
  yifan: {
    archetype: 'conflict-audit-first',
    headlineFocus: 'Hy2 / VLESS-Reality / SS 三协议开放支持与「00:21 图 vs 0 丢包宣传」评测',
    keyTakeaway:
      '一翻云（2025年运营）在技术玩家群中辨识度很高：明确开放支持 Hysteria 2 + VLESS-Reality + Shadowsocks 三协议第三方通用客户端订阅且不限设备数，价格阶梯横跨 ¥98 年付、¥20–¥95 大流量月付（1.2TB 仅合 ¥0.08/GB）及 ¥100–¥400 不限时包。需审慎核对三点：08-11 截图测于 `00:21:30` 凌晨（尚未验证宣传页所称「晚高峰 0 丢包」）、官方明文无免费试用，以及存在 yfy6666 与 1FLYYUN 双优惠码记录差异。',
    customSectionTitle: '现代三协议优势价值 vs 晚高峰实证空窗审核',
    customSectionBody:
      '市面上很多 ¥20 档机场至今仍只跑单一 Shadowsocks 协议或封死第三方导出；一翻云一次性给足 **Hysteria 2（应对移动宽带丢包优化利器）+ VLESS-Reality（强伪装低拦截）+ SS（老端保底）** 且不限设备，配合舒享版 ¥35/350GB（¥0.10/G）、极致版 ¥95/1.2TB（¥0.08/G）简直直击技术研发与高流量家庭甜区。然而科学评测绝不能替商家省略核查：其官网大字宣称的「晚高峰 0 丢包、2Gbps」目前只有凌晨 `00:21` 一张图与非晚高峰 `10-19` 表支持，且写明无任何免费试用——务必以 ¥20 轻享月付当做第一块试金石。',
    peerNote:
      '20 元 150GB 对决唯兔云（参见独立对比）：一翻云以极低大流量单价及清晰三协议开放胜出，唯兔云以 2023 老资质、全 1x 倍率及 ¥160–¥340 更省钱的不限时包制衡。',
    nextAuditTask: '补采一翻云 20:00–23:00 晚高峰连续测图、验证真实倍率设定与两个优惠码生效逻辑。'
  },
  sogo: {
    archetype: 'exclusive-first',
    headlineFocus: '15国广域节点、自研专属客户端（号称含软路由）与优惠码冲突评测',
    keyTakeaway:
      'SOGO 云（2026年新品牌）主打全线 IEPL + 三网 BGP 优化 + VLESS 协议与不限设备，建档覆盖多达 15 个国家和地区，保有 2026-08-11 18:57 傍晚测速 PNG 与 10-19 表（HK 22ms/479M、SG 46ms/417M）。核心使用门槛在于不提供第三方通用订阅（不支持 Clash/Shadowrocket，改用含 Win/Mac/iOS/Android 乃至声称支持主流软路由的自研端），无免费试用，并存 sss777 与 SOGO10000 优惠码冲突。',
    customSectionTitle: '「15 国广度」与「自研覆盖软路由」的封闭生态实操利弊',
    customSectionBody:
      '大多数仅提供专属客户端的品牌直接把软路由和 TV 端拒之门外；SOGO 云虽同样不提供外部通用订阅 URL，但在说明中主动囊括了自研软路由端，这一定程度缓解了普通家庭全屋接管痛点，但对于已写好高阶 Clash/Mihomo 规则并指望随时迁移多机场的玩家来说锁定感依旧存在。价格跨度完备共 9 档（¥99/年 70G、¥25–¥180 月付以及四档 ¥120–¥880 不限时，单 GB 约 ¥0.88–¥1.00），因属 2026 新盘且官方明确无免费试用、Claude/Gemini 视节点定，只宜先从 ¥25 小额月付验证。',
    peerNote:
      '与同样定位大广度、专属端且同为 2026 新牌的全球云比较：SOGO 云多了 18:57 傍晚测图（全球云为 15:50 午图）与自研软路由宣传，月付门槛则全球云从 ¥20 起略低于 SOGO 云 ¥25。',
    nextAuditTask: '核验 SOGO 云 15 国详细列表与自研软路由真实适配架构（x86/ARM），确认 sss777 与 SOGO10000 折扣。'
  },
  kexin: {
    archetype: 'historical-or-dedup-first',
    headlineFocus: '25元透明克制披露代表与 08-11 截图底部日期核查评测',
    keyTakeaway:
      '可信云（2024年运营，¥25/月 150GB）采用 IEPL + 第三方订阅支持，最与众不同之处在于其档案直白承认「AI 与流媒体目前缺乏统一实测数据，保持中性描述」，拒绝盲目吹嘘解锁成功率。留有一张 `15:32:35 CST` 测速 PNG，但 `speedtest-manifest.json` 明确备注该图片底边完整日历年份未明示（按批次暂记 2026-08-11 并标注 review-required 待二次核查），同时缺多档套餐详情。',
    customSectionTitle: '难得的不夸大披露诚实度 vs 缺失定价深度与图底日期核验',
    customSectionBody:
      '当大量同行在缺实测的情况下还硬把 Claude、Netflix 写成全网通解时，可信云在源文档中主动提示缺乏统一测试、保持客观口径，反映出比较严谨的产品表达风格；同时开放第三方客户端导入对软件玩家很友好。但是从独立评测标准看，现存信息量还远不够饱满——只有一档 ¥25 月付记录，缺年付/大流量/不限时明细，也缺失晚高峰与解锁大图，且仅存测速截图日期仍需归档核校，现阶段建议将其视作透明可查的普通观察候选。',
    peerNote:
      '同日 15 点区间同测且同在 ¥25/150GB 位置的速界，重点向 AI 场景倾斜定位；可信云则胜在对未测数据保持严格留白克制。',
    nextAuditTask: '复检 可信云-节点测速实测.png 原始采集日志年份时间戳，补充官网完整周期价格表及 AI 实测图。'
  },
  sujie: {
    archetype: 'historical-or-dedup-first',
    headlineFocus: '25元双端支持 + AI 应用导向定位与「不承诺永久稳定」务实说明评测',
    keyTakeaway:
      '速界（2024年运营，¥25/月 150GB）定位 IEPL + VLESS、自研+第三方双客户端支持，保有 2026-08-11 15:39:36 CST 实测 PNG。在同类 25 元产品中特色极为清晰：直接瞄准 ChatGPT / Claude / Gemini 等 AI 工具访问，却又没有把话说满——主动附上「AI 可用性受出口 IP、地区及官方风控限制影响，无法作永久不变担保」。欠缺完整多档价目与独立 AI 脚本验证截图。',
    customSectionTitle: 'AI 场景化服务定位核查：文字倾斜支持与实测截图缺列界限',
    customSectionBody:
      '面向刚需科研及对话 AI 用户时，速界提供的自研与第三方双模式允许使用 Clash Verge / Shadowrocket 精准写分流规则，是非常顺畅的技术条件。需要清醒划定证据红线的是：那张 `15:39 CST` 原图检验的是物理延迟与下载带宽，图片中并不包含 ChatGPT/Claude 解锁成功列！因此速界当下的 AI 兼容标签严格停留在「品牌主动聚焦并给出边界提醒（Vendor Supported）」，入手前仍需通过单月实测测试自己日常核心地区节点（新加坡/日本/美西）实际过盾率。',
    peerNote:
      '同样花费 ¥25：光速云极速版每月多出 18GB 流量、明写 ×1 倍率及完整 7 档体系和 5 张 MiaoKo 图（包含 AI 实测截图）；速界则适合想额外对比一家 2024 AI 导向小众备选的用户。',
    nextAuditTask: '对速界补做独立全节点 OpenAI/Gemini/Claude 解锁脚本截图测试，并补齐完整月付/年付价目单。'
  },
  shanyue: {
    archetype: 'exclusive-first',
    headlineFocus: '纯 IPLC 骨干网定位、专属客户端与 ¥19.2 折后门槛评测（缺 PNG 图）',
    keyTakeaway:
      '闪跃定位中高端纯 IPLC 专线与原生 IP，采取仅官方专属客户端（不提供外部订阅）策略，覆盖 ¥96/年小包与四档月付（¥24–¥134，150G–1TB），配 8 折优惠码 shanyue（年付不打折；24 元月付折后合 ¥19.2）。在 2026-10-19 非晚高峰表中香港跑出同批极佳 `548Mbps` 参考数；但缺失建档成立年份、底层协议明细及全部 `08-11` 原始 PNG 测速截图。',
    customSectionTitle: '8 折后约 19 元月付的纸面魅力 vs 无截图与闭源锁定双限制',
    customSectionBody:
      '只看 `10-19` 历史表中香港 548Mbps 的数字与 `¥24 × 0.8 = ¥19.2` 的价格折算，闪跃纸面非常吸引眼球的；但它目前同时面临两项不可忽略的技术与透明度缺口：其一，完全无法导出给 Clash、Shadowrocket 或 OpenWrt 使用，一旦进入专属 App 黑盒便丧失所有分流主导权；其二，全站没有一张带上真实时间戳的原始 PNG 截图或晚高峰图能证实「纯 IPLC 骨干晚高峰稳如泰山」宣传，甚至开业年份与具体采用加密协议都暂缺记录，稳妥起见非纯好奇月付试水不建议重资年付。',
    peerNote:
      '对比同样处于 ¥24–¥25 专属客户端档、且同样缺乏 PNG 的隐形人与 Firefly：Firefly 的长期多周期表最细，闪跃在 ¥24 8 折月付门槛上较亲民。',
    nextAuditTask: '补查闪跃成立年份、官方协议类型与晚高峰实测图和流媒体检验。'
  },
  quanqiu: {
    archetype: 'exclusive-first',
    headlineFocus: '2026 新牌 60+ 节点、Trojan/SS 专属端 9 档套餐与 15:50 实测评测',
    keyTakeaway:
      '全球云（2026年上线）主打 Trojan + Shadowsocks 双协议与 60+ 全球节点覆盖（标称 2Gbps+ 带宽资源），走仅专属客户端（无外部订阅）路线，提供包含 ¥99/年 59GB 轻量、¥20–¥180 月付、三档不限时及 ¥680 独享定制共 9 档完整定价，兼有 2026-08-11 15:50 CST 原图及 10-19 记录（HK 22ms/508M、SG 430M）。提示注意优惠码存在 qq88（8折）与 qqy7777 冲突，且为当年新品牌宜谨慎试水。',
    customSectionTitle: '9 档完整商业体系与「59GB 轻量版」在专属生态里的实测对照',
    customSectionBody:
      '在 2026 年新上线品牌里，全球云难得从一开始就把 9 档阶梯（覆盖极轻年付、120G–1.5TB 月付、三档不限时以及最高 680 独享）写得极为清晰，且在 08-11 测试包中留下下午 15:50 完整 PNG（结合 10-19 表中香港 22ms/508Mbps、新加坡 430Mbps 同批优异均值）证实其当时节点基建能力不俗。不过一方面它是刚刚开始接受市场时间检验的 2026 新实体，另一方面不提供 Clash 导出并存在 `qq88` vs `qqy7777` 券码记录冲突，首单切忌跳过 ¥20 单月体验直接冲多年高额大单。',
    peerNote:
      '与同年上线、同样走纯专属客户端的 SOGO 云比较，全球云少许低一点月付入门价（¥20 vs ¥25）且主标 Trojan+SS，SOGO 则主标 VLESS 并公开提及 15 国与自研软路由方案。',
    nextAuditTask: '确认全球云专属端覆盖平台清单、核销 qq88 与 qqy7777 真实可用度，补测核心晚高峰图。'
  },
  shandianshu: {
    archetype: 'not-tested-template-audit',
    headlineFocus: '5.6元平价五子矩阵规范代表（VLESS+双支持 · 未测试缺图评测）',
    keyTakeaway:
      '闪电鼠（2024年运营）是五家「年付折合约 5.6 元/月（60GB/月）」同模低价机场里文档细节最标准整洁的样板：写清 IEPL 专线 + VLESS 协议、自研+第三方客户端双支持、季付及以上 7 折（码 sd88）及无格式故障链接。遗憾在于目前彻底缺少多档价目表、节点地区明细及任何实测速率图，严格定级为 Not Tested。',
    customSectionTitle: '为何它是「5.6 元同模组」资料相对规范样本，但仍只适合极小成本验证？',
    customSectionBody:
      '把大佬云、闪电鼠、云界线、榴莲云、环球梯排在一起审视时，您会看到完全一致的 5.6 元 60GB 年付骨架与 7 折规则；其中闪电鼠与大佬云字段工整、没有 URL 缺 `#` 问题也明确指定了现代 `VLESS` 协议。但换算到实际成本：全年六七十元的体量决定了高带宽时段承受力必须打个问号——而且在还没有哪怕一张第三方独立晚高峰测速截图前，一切「稳定」二字均为待证状态。对学生轻度查文或留作百元内无关紧要实验线可留意官网实况，切勿托付关键会议或高频办公。',
    peerNote:
      '在 5.6 元组内部规范性优于无协议的榴莲云和少 `#` 的云界线/环球梯；与已有 08-11 截图的老牌百元内小包（如星岛梦 ¥96、光速云 ¥99）对比则缺少实图支撑。',
    nextAuditTask: '获取官网多周期价格明细、具体支持地区表与首轮独立节点实测原图。'
  },
  yunjiexian: {
    archetype: 'not-tested-template-audit',
    headlineFocus: '5.6元平价档 · 推广 URL 缺 # 号异常与双邀请码审计（未测试）',
    keyTakeaway:
      '云界线（2024年运营）核心参数与大佬云、闪电鼠高度重合（年付约 ¥5.6/月 60GB、IEPL + VLESS、自研+第三方、季付以上 7 折）。审计中重点揭示两项异常细节：其记录推广链接缺少标准路由 `#` 号（仅为 `/?code=...` 格式，可能致部分前端 SPA 注册页异常），且正文出现 code `aycnwNUi` 与总表 `HBaZ91c6` 冲突；当前无实测图片（Not Tested）。',
    customSectionTitle: '单页前端路由缺 `#` 号排查指引与同模选型规避逻辑',
    customSectionBody:
      '许多机场后台面板采用了基于 Hash Router 的前端架构，因此标准链接多带 `/#/?code=xxx`。审计发现云界线留存地址直接省去了 `#` 号，虽然部分服务端开启 Rewrite 后也能正常打开，但在特定浏览器或移动客户端跳转时有几率落空或触发 404 参数丢失。加上正文与表格两套代码分歧以及同样没有任何实测测速截图、多档价目和节点清单的制约，在技术透明度尚低时，更建议优先对照无链接故障且细节完整的同等候选。',
    peerNote:
      '和同样 5.6 元起价但链接格式无瑕疵的大佬云、闪电鼠高度重合；与同现少 `#` 特征的环球梯归入同一类链接复查优先级。',
    nextAuditTask: '人工测试并纠正真实有效注册页路由，补齐全部套餐价目及首轮节点测速。'
  },
  liulianyun: {
    archetype: 'not-tested-template-audit',
    headlineFocus: '5.6元同模矩阵中唯独缺失传输协议标注方案（未测试 · 缺价格明细）',
    keyTakeaway:
      '榴莲云（2024年运营）继续沿用年付约 5.6 元/月（60GB/月）、IEPL 专线、自研+第三方客户端及优惠码 ll88（季付以上 7 折）框架。其与其余四款 5.6 元产品最大的实质缺口在于：全份建档资料竟未统一说明底层采用的到底是什么代理协议（如 VLESS 还是 Shadowsocks），同时缺乏任何实测截图（Not Tested）。',
    customSectionTitle: '为什么缺失「底层协议信息」比想象中更影响小白买后装机？',
    customSectionBody:
      '在客户端软件已严重协议分化的 2026 年，老版或极简端若只给 Shadowsocks，与下发 VLESS-Reality 或 Hysteria2 所需匹配的核心版本完全不兼容（详见 [订阅返回 200 为空排查](/troubleshooting/subscription-failed/empty-response-200-ok/)）。当购买前连是 VLESS 还是 SS 都无法知晓，外加全套缺少节点分布地区列表与速度测图时，购买确定性会被进一步压缩；如果偏好明确写明支持 VLESS 与双端架构的小额方案，宜做横向对照后再决断。',
    peerNote:
      '在五家 5.6 元同级组里因协议缺项透明度低于闪电鼠、大佬云；同时整体处于待实测补充队列。',
    nextAuditTask: '核实榴莲云下发核心协议、补充全价目表与首次独立延迟速率测图。'
  },
  shenxing: {
    archetype: 'not-tested-template-audit',
    headlineFocus: '¥14/月 120GB 中间价位卡位与新用户 7 折审计（未测试）',
    keyTakeaway:
      '神行加速（2024年运营）在平价同系梯队里错位卡入「年付折算约 ¥14/月（120GB/月）」，容量刚好为 5.6 元档的两倍，标明 IEPL + VLESS + 自研/第三方双支持及新人 7 折优惠码 xs0077。当前缺点是尚未收录任何独立节点测速截图（Not Tested），多档月付、节点地区及付款退款细则亦暂缺。',
    customSectionTitle: '处于 5.6 元与 18–20 元中间带的 ¥14/120GB 尴尬与核查重点',
    customSectionBody:
      '理论上讲，如果 `xs0077` 新人 7 折真能叠加在 ¥14 折算年付上，单月分摊成本极具想象空间；但现实评测约束是：没有明文列出到底是一次交多少钱的年付总价，也没有公布究竟支持哪几个国家的节点，更缺少任何晚高峰实测图证。当预算其实只比有 22:46 晚高峰实测 PNG 的极连云（¥18 真月付）或光年梯（¥18 真月付）省了几块钱、却需要承担全年待核实锁定风险时，先考虑支持真实低门槛单月试水的有图选手通常更划算。',
    peerNote:
      '流量刚好是 5.6 元五子组（60GB）翻倍版；若确实重视已落地的 08-11 截图实据，同区间直接比对极连云/光年梯/无忧链接更稳。',
    nextAuditTask: '核实神行加速各付费周期实付总额、国家覆盖清单及首次晚高峰测速图。'
  },
  huanqiuti: {
    archetype: 'not-tested-template-audit',
    headlineFocus: '5.6元平价档 · URL 缺 # 号提示与同模核验归档（未测试）',
    keyTakeaway:
      '环球梯（2024年运营）技术描述几乎复刻同组规格：年付折合约 ¥5.6/月（60GB/月）、IEPL 专线 + VLESS、自研+第三方客户端、季付及以上 7 折（优惠码 HQ66）。同云界线一样，在核查推广链接时发现缺失 `#` 号路径标记异常；且当前完全缺少实测测速记录（Not Tested）与多档价目。',
    customSectionTitle: '同质低价盘排队对比时的三道优先筛选线',
    customSectionBody:
      '当数家品牌在同一价格节点、同等技术词汇描述下缺乏实质测试图表时，评测体系绝不鼓励用户靠盲抽碰运气。审核标准建议依次卡死三点：1）链接格式健康可达、官网公告保持近期活跃；2）协议类型清晰不模糊；3）尽可能从已有独立测速图支撑的老牌/新牌起步验证。基于环球梯当下的字段完整度与缺 `#` 提醒，现将其留存作待补测参照索引。',
    peerNote:
      '同云界线共具链接格式注意项，与闪电鼠、大佬云共处同模观察列表。',
    nextAuditTask: '确认官网实际路由入口有效性、补齐详情套餐及首测节点截图。'
  },
  tiziyun: {
    archetype: 'not-tested-template-audit',
    headlineFocus: '2025新锐「自研全平台一键+通用订阅双支持」与 2Gbps 宣传边界评测（未测试）',
    keyTakeaway:
      '梯子云（2025年运营）年付入门约 ¥7.4/月（60GB/月），主打 IEPL + VLESS、60+ 节点及 2Gbps+ 独立带宽（与 500Mbps 高峰冗余宣传），核心突出点是同时提供「自研全平台一键登录软件 + 通用第三方订阅导出」。目前核心瓶颈是尚无任何独立测试原图（Not Tested），多档常规月付价、设备并发及退款条款均有待补录。',
    customSectionTitle: '「双支持架构」在 2025 新品牌中的稀缺性与 Vendor 宣传审核',
    customSectionBody:
      '在 2025–2026 年诞生的新机场里，越来越多厂商（如无忧 10 月后、灵猫、SOGO、全球云）为了阻断恶意采集或减少客服负担纷纷改成闭源专属端，让想既享一键简便、日后又能放进 OpenWrt/Clash 的新手很犯难——梯子云保留双向兼容的策略路线本身值得关注，入门 ¥7.4 折算也低于闭源的隐形人。但务必提醒：「2Gbps+ 独立带宽、500Mbps 冗余、流媒体完美解锁」全部缺乏 `MAI-TEST-BOT / MiaoKo` 截图印证，一切待补齐后才可升级评级。',
    peerNote:
      '论同样双支持且已有 08-11 截图实据的代表，老牌光速云与 2025 新牌一翻云目前资料完备度高出梯子云一大截。',
    nextAuditTask: '核实梯子云详细月付价格体系、优惠码、官网稳定性并补全首次测速图。'
  },
  lingdong: {
    archetype: 'historical-or-dedup-first',
    headlineFocus: '2026-08-09 历史库档案 + 07-20/21 珠海联通 60 测速解锁文字实录评测',
    keyTakeaway:
      '灵动云（2025年开业，依据历史规则位于列表后部）源自 2026-08-09 历史品牌库，保存了从 ¥99/年穿云至 ¥180/月 1.5TB 凌霄的多年全周期价目与三档不限时（均标注部分定制档流量因截图遮挡待核）。难得之处在于虽无 PNG 原图但保留了 `2026-07-20/21 珠海联通 9Gbps` 60 测速文字摘要：速率 `20–80MB/s`、OpenAI 全解，但 TikTok 多败、新台 YT 送中、台湾定位飘为 ES、美国01整节失败。',
    customSectionTitle: '「实诚偏科」07-20 文字实测复盘与历史链接时效警示',
    customSectionBody:
      '这段留存于 7 月下旬的 60 节点详细文字纪要极度真实且有教育意义：它一方面证实灵动云当时跑出了还算够用的 `20–80MB/s` 下载且 OpenAI 通过良好；另一方面也毫不掩饰多处典型故障点——包含 HTTPS 延迟明显偏高、美国 `01` 节点整点失败、新/台节点大量出现 `YT 送中(CN)`、台湾 IP 被误广播至西班牙 `ES` 且 TikTok 大面积受挫！再加之该档案定格在 `2026-08-09` 历史附录位置、优惠码未明且三年付高达 ¥2700–¥5400，当下切勿未验活就直接下单多年付。',
    peerNote:
      '同样位于尾部历史记录区的浪网与 EdgeNova 连一份像样的 60 节点实测文字摘要都不存在；然而灵动云亦急需近期新测证实当期是否仍活跃运营。',
    nextAuditTask: '确认历史推广及官网网址当期活跃度，复测当前版本速度及台湾/TikTok 修正状态。'
  },
  langwang: {
    archetype: 'not-tested-template-audit',
    headlineFocus: '2026-08-09 历史档案 · 截图遮挡与多字段缺失风控评测（未实测）',
    keyTakeaway:
      '浪网依据原始资料规则置放于列表末尾，源自 2026-08-09 历史归档：截图信息标称 IEPL 专线及全周期定价（商业级三年付高达 ¥5400）与不限时包。审核严正指出其存在全站最显著的数据缺口：明确标注「未实测」、入门流量图被遮挡（记录截 150G）、传输协议、客户端兼容模式、设备数限制、节点分布国家与退款规则全部空白待核。',
    customSectionTitle: '面对「全核心参数待核 + 高额三年付档」的零容错风险红线',
    customSectionBody:
      '客观独立评测必须敢于给数据极度不完备的品牌亮红灯提示。对于浪网而言，用户在消费之前根本无法获知最起码的技术答案：它用 VLESS 还是 SS？支持 Clash 还是仅专属软件？到底覆盖几个国家？官方是否支持微信支付宝以及是否退费？而在如此多层信息缺失的状态下，报价表中却出现了数千元级别的商业多年付高额套餐，与 2026-08-09 历史入口随时可能失效的变量叠加后，资金风险度极高，目前阶段强烈建议保持纯历史存档观望。',
    peerNote:
      '在全部 31 家独立实体中，浪网资料空缺程度仅见一例；相比具备清晰价目与至少有图或明确协议的其他 20+ 家品牌，缺乏现阶段选择说服力。',
    nextAuditTask: '核实网站当下真实存活与所有遮挡价目表数字、补齐协议/客户端与首次实测报告。'
  },
  edgenova: {
    archetype: 'not-tested-template-audit',
    headlineFocus: '2026-08-09 历史归档 · ¥15限时月付及极界系列 9 折微弱年差解析',
    keyTakeaway:
      '边缘节点 EdgeNova 源自 2026-08-09 尾部历史品牌库，定位高速直连 / IPLC 多线路自动分配，记录限时月付 ¥15（72GB）、限时年付 ¥108（45GB/月）与极界标准至极限四档（¥25–¥200/月），支持支付宝/微信/USDT 与 8 折码 TH888。核心短板：完全缺位可比测速、协议名称与客户端支持详情，且极界系列年付仅比月付便宜 4.2%–10%，年付划算度极低。',
    customSectionTitle: '极界系列 9 倍风险计算：年付只省 4%–10% 为何绝不建议直买年付？',
    customSectionBody:
      '逐行精算 EdgeNova 的极界价格表可看清一件事：极界·标准月付 ¥25 × 12 = ¥300，年付 ¥270（仅仅省 10%，等于九折）；到了极界·极限档月付 ¥200 × 12 = ¥2400，年付仍要 ¥2300（仅省 **4.2%**！）。拿几近原价的总金额去帮一家协议未知、客户端兼容未知、缺少独立测速原图且入口属 2026-08-09 历史库状态的品牌承担全年风险，在风控算术上极不划算！如核实其最新入口仍活且支持常见 8 折码 `TH888`，至多关注下 ¥15 限时月付测试门槛即可。',
    peerNote:
      '相比已有 2026-08-11 实测图的极连云/光年梯（¥18）或唯兔云（¥19.9/150G），EdgeNova 在信息透明度、证据支撑和价格优惠比例上均处弱势。',
    nextAuditTask: '核实 EdgeNova 入口现况、公布采用协议与客户端支持格式，补采首次实测及解锁图。'
  }
};

function redactAffUrls(txt: string): string {
  return txt.replace(/https?:\/\/([a-zA-Z0-9.-]+)/g, '（推广入口域名已由安全集中管理：$1 已掩码）');
}

function renderReviewBodyByArchetype(b: BrandEntity, prof: BespokeProfile): string {
  const tests = TEST_RECORDS.filter((t) => t.brandId === b.brandId);
  const hasTests = tests.length > 0;
  const peers = b.relatedBrands
    .map((s) => BRAND_BY_SLUG[s])
    .filter(Boolean)
    .slice(0, 3);

  const peerTableRows = [b, ...peers]
    .map((x) => {
      const m = getLowestMonthlyPayPrice(x);
      const eq = getLowestMonthlyEquivalent(x);
      const cLabel =
        x.thirdPartyClientSupport === 'supported'
          ? '开放第三方订阅'
          : x.thirdPartyClientSupport === 'not-supported'
            ? '仅官方专属端'
            : '待核实';
      return `| ${x.slug === b.slug ? `<strong>${x.name}（本篇）</strong>` : `[${x.name}](/reviews/${x.slug}/)`} | ${x.foundedYear ?? '待核'} | ${m !== null ? `¥${m}/月` : '无月付/待补'} | ${eq !== null ? `¥${eq}/月` : '待核'} | ${cLabel} | \`${x.dataStatus}\` |`;
    })
    .join('\n');

  const testBlock = hasTests
    ? `
<TestMetadata slug="${b.slug}" />

<LatencyChart slug="${b.slug}" />

<SpeedReport brandId="${b.slug}" />

<PacketLossChart slug="${b.slug}" />
`
    : `
> [!WARNING] 数据完整度声明（${b.dataStatus.toUpperCase()}）
> 截至 ${b.verifiedAt}，站内尚无针对 **${b.name}** 的独立节点测试截图记录（状态：\`${b.dataStatus}\`）。所有关于带宽、延迟与解锁的档案表述均源自 \`Vendor Data / Historical Data\`，在补充受控测速图片前不作主观跑分或虚假排名推荐。

<TestMetadata slug="${b.slug}" />

${b.latencyRecords.length > 0 ? `<LatencyChart slug="${b.slug}" />` : ''}
`;

  const conflictSection =
    b.conflicts.length > 0
      ? `
### 原始资料冲突与历史留存审计（绝不静默删改）
${b.conflicts
  .map(
    (c) =>
      `- **${c.field}**：${c.values.map((v) => `\`${redactAffUrls(v.value)}\`（来源：${v.source}）`).join(' vs ')}。*审计决定：${redactAffUrls(c.resolutionNote)}*`
  )
  .join('\n')}
`
      : '';

  const pricingBriefTable = b.plans
    .slice(0, 6)
    .map((p) => {
      const gb = p.trafficGb !== null ? `${p.trafficGb}GB (${p.trafficPeriod})` : '流量待核实';
      const perG = p.pricePerGbCny != null ? `¥${p.pricePerGbCny}/GB` : '待核实';
      return `| ${p.name} | ${p.billingCycle} | ¥${p.priceCny} | ${gb} | ${perG} | ${p.dataStatus} |`;
    })
    .join('\n');

  const pricingAnalysisBlock = `
## 套餐梯队分析与购买前费用注意边界

以下摘录 ${b.name} 建档核心价格框架（共 ${b.plans.length} 档资料记录，更多筛选与实时卡片请直接查商业页 [套餐详单与注册入口](/brands/${b.slug}/)）：

| 套餐名称 | 周期 | 标价 | 流量额度 | 名义每 GB | 状态 |
|---|---|---:|---|---:|---|
${pricingBriefTable}

- **优惠码与适用规则**：记录为 \`${b.couponCode || '暂无/待核实'}\`（适用限制：${b.couponRestrictions}）。
- **付款与退款风险**：支付渠道记录为「${b.paymentMethods.join(' / ')}」；退款规则为「${b.refundPolicy}」。
`;

  const lineProtocolBlock = `
## 线路声明、协议兼容性与 AI / 流媒体实况

<NetworkDiagram slug="${b.slug}" />

- **线路属性核实**：资料标注「${b.lineTypes.join('、')}」，物理底层未经多点持续路由审计前按 \`Vendor Data\` 看待，重点看实测与晚高峰承压表现。
- **支持协议与客户端**：记录协议为 \`${b.protocols.join(' / ')}\`；客户端形态：${b.clientModeNote}

<ClientCompatibility slug="${b.slug}" />

<ServiceAvailabilityMatrix slug="${b.slug}" />
`;

  const scenariosAndVerdictBlock = `
## 同价位 / 同生态横评对照与人群决策矩阵

${prof.peerNote}

| 对比品牌 | 年份 | 月付门槛 | 折算月均最低 | 客户端生态 | 数据状态 |
|---|---:|---:|---:|---|---|
${peerTableRows}

### 六类具体用户选型建议（有条件适用，不作绝对化推广）
1. **轻度资料与偶尔查文献**：${b.plans.some((p) => p.billingCycle === '一次性付费') ? `若已有其他主力且只需要应急，可核查其一次性不限时档；纯轻用先确认月付稳定性再定。` : `缺乏小额不限时备胎档，轻量用户应比对年付小包总支出风险与实际月流量需要。`}
2. **首次尝试科学网络的零基础新手**：${b.thirdPartyClientSupport === 'not-supported' ? `官方提供专属 App 登录即用，避免导入报错困扰，但失去了后续调整分流策略的自由。` : b.thirdPartyClientSupport === 'supported' ? `支持标准第三方订阅，推荐搭配 Clash Verge Rev 或 Shadowrocket 规则入门。` : `客户端导出支持尚未彻底确认，新人首次购买宜从最小单月起步验证操作难度。`}
3. **多设备家庭或开发多终端并发**：设备并发记录为「${b.deviceLimit}」，倍率记录为「${b.trafficMultiplier}」——多端使用时务必优先注意这两项硬上限。
4. **ChatGPT / Claude / Gemini 生产用户**：全库实证表明哪怕同品牌不同地区差异也很大，务必依据服务矩阵避开受限区域并在官网实测高净新加坡/日本/美西节点。
5. **流媒体（Netflix / Disney+ / YouTube）**：${b.dataStatus === 'measured' ? '优先选择实测截图绿灯区节点，注意是否发生跨区识别或单节点送中异常。' : '目前缺少独立脚本批量测图验证解锁，不可轻信口头全解锁承诺。'}
6. **重度流量与低预算用户**：${b.foundedYear && b.foundedYear <= 2023 ? '具备多年度运营基础，依然建议首单只付最短月付跑通当地晚高峰后再决定长周期续费。' : '属较新上线或待补全观察品牌，严禁跳级买大额多年付锁死资金。'}

### 核心优势、局限与后续核验缺口
- **已核实亮点**：${b.advantages.join('；')}
- **客观限制与风控提示**：${[...b.limitations, ...b.riskRecords].join('；')}
- **当前待补缺口**：${b.missingFields.length ? b.missingFields.join('；') : '基础商业与测速字段完整，待定期跟进复测。'}
- **下一步核验任务**：${prof.nextAuditTask}

<EvidenceSource slug="${b.slug}" />
`;

  // 依照 6 大品牌结构原型动态组合章节流，确保每类品牌评测拥有独一无二的主重点叙事
  switch (prof.archetype) {
    case 'exclusive-first':
      return `
## 一、客户端生态审查：${prof.customSectionTitle}

${prof.customSectionBody}

<ClientCompatibility slug="${b.slug}" />

## 二、测试证据与地区基准状态解析

${testBlock}
${conflictSection}

${pricingAnalysisBlock}

## 五、线路声明与 AI / 流媒体兼容评估

<NetworkDiagram slug="${b.slug}" />
<ServiceAvailabilityMatrix slug="${b.slug}" />

${scenariosAndVerdictBlock}
`;
    case 'peak-evidence-first':
      return `
## 一、晚间与实测数据深度复盘：${prof.customSectionTitle}

${prof.customSectionBody}

${testBlock}
${conflictSection}

${lineProtocolBlock}

${pricingAnalysisBlock}

${scenariosAndVerdictBlock}
`;
    case 'conflict-audit-first':
      return `
## 一、资料透明度与核心矛盾审计：${prof.customSectionTitle}

${prof.customSectionBody}
${conflictSection}

## 二、测速实况与测试时段边界评估

${testBlock}

${pricingAnalysisBlock}

${lineProtocolBlock}

${scenariosAndVerdictBlock}
`;
    case 'veteran-ecosystem-first':
      return `
## 一、运营资历与全周期套餐设计：${prof.customSectionTitle}

${prof.customSectionBody}

${pricingAnalysisBlock}
${conflictSection}

## 三、实测快照与跨时段限制解读

${testBlock}

${lineProtocolBlock}

${scenariosAndVerdictBlock}
`;
    case 'historical-or-dedup-first':
      return `
## 一、归档背景与数据界限解析：${prof.customSectionTitle}

${prof.customSectionBody}
${conflictSection}

## 二、现有测试表现与缺失核实说明

${testBlock}

${lineProtocolBlock}

${pricingAnalysisBlock}

${scenariosAndVerdictBlock}
`;
    case 'not-tested-template-audit':
    default:
      return `
## 一、未测试品牌信息透明度与字段缺口核查：${prof.customSectionTitle}

${prof.customSectionBody}
${conflictSection}

## 二、实测验证状态记录（Not Tested）

${testBlock}

${pricingAnalysisBlock}

${lineProtocolBlock}

${scenariosAndVerdictBlock}
`;
  }
}

function buildReviewFaqs(b: BrandEntity, prof: BespokeProfile) {
  const lowestM = getLowestMonthlyPayPrice(b);
  const lowestEq = getLowestMonthlyEquivalent(b);
  const tests = TEST_RECORDS.filter((t) => t.brandId === b.brandId);

  return [
    {
      q: `${b.name} 怎么样？主要优势与需要注意的客观局限是什么？`,
      a: `${b.name}（${b.foundedYear ? `${b.foundedYear}年起建档` : '建档年份待核实'}）的核心特点为：${b.advantages.join('、')}；同时需正视以下真实限制：${[...b.limitations, ...b.riskRecords].slice(0, 3).join('；')}。`
    },
    {
      q: `${b.name} 靠谱吗？目前在机场检测数据库里有哪些真实测试证据？`,
      a:
        tests.length > 0
          ? `站内共收录了 ${tests.length} 份与 ${b.name} 相关的实测或摘要记录（测试时刻：${tests.map((t) => `${t.testDate} ${t.testTime}`).join('；')}），当前总数据状态为 ${b.dataStatus}；需要注意单次测试不代表全部时段永不拥塞，建议结合首月验证判断。`
          : `截至最新核查（${b.verifiedAt}），站内暂未采集到 ${b.name} 的独立高速测速 PNG 原图（状态标为 ${b.dataStatus}），因此不将其宣传口号当作实测结论，购买前严禁跳过小额测试直接买高额长期档。`
    },
    {
      q: `${b.name} 可以导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？`,
      a: b.clientModeNote
    },
    {
      q: `${b.name} 起步多少钱？所谓的低价是月付还是年付折算价？`,
      a: `${b.name} 共记录了 ${b.plans.length} 档套餐。月付门槛为 ${lowestM !== null ? `¥${lowestM}/月` : '暂缺清晰单月档'}，计费周期年付折算最低约 ${lowestEq !== null ? `¥${lowestEq}/月` : '待核实'}（折算月均需一次付满一年）。优惠码记录为 ${b.couponCode || '暂无/待核'}（规则：${b.couponRestrictions}）。`
    },
    {
      q: `${b.name} 的节点地区、流量倍率和设备数限制分别是什么？`,
      a: `资料记录地区范围涵盖 ${b.nodeRegions.join('、')}；流量倍率为「${b.trafficMultiplier}」；设备限制为「${b.deviceLimit}」。`
    },
    {
      q: `${b.name} 能顺畅使用 ChatGPT、Claude、Gemini 和看 Netflix 吗？`,
      a: `请看各服务分化：${b.serviceAvailability.slice(0, 6).map((s) => `${s.service}(${s.label})`).join('；')}。标记为「品牌宣称」或「未测试」的平台代表暂缺独立脚本截图校验，购买后需实际核查对应非港节点可用度。`
    },
    {
      q: `${b.name} 支持什么付款方式？买了觉得不好用可以退款吗？`,
      a: `付款方式建档记录为：${b.paymentMethods.join(' / ')}；退款规则为：${b.refundPolicy}。因此购前先通过最低周期试水才是最佳资金保护方式。`
    },
    {
      q: `与 ${b.name} 定位接近、最值得放在一起横向比较的同级替代机场有哪些？`,
      a: `${prof.peerNote} 您也可以通过本站「31 家机场商业目录」与对比文章栏做同口径交叉对比后再作最终决断。`
    }
  ];
}

function renderBrandReview(b: BrandEntity): string {
  const prof = PROFILES[b.slug];
  if (!prof) throw new Error(`Missing review profile: ${b.slug}`);

  const faqs = buildReviewFaqs(b, prof);
  const yamlFaq = faqs
    .map((f) => `  - q: ${JSON.stringify(f.q)}\n    a: ${JSON.stringify(f.a)}`)
    .join('\n');

  const cmpMatch = BRAND_COMPARISONS.find((c) => c.brandA === b.slug || c.brandB === b.slug);
  const body = renderReviewBodyByArchetype(b, prof);

  const reviewClosingLinks = [
    `{ title: '查看 ${b.name} 套餐价格、优惠码与注册入口 (/brands/${b.slug}/)', href: '/brands/${b.slug}/', desc: '转往商业详情页查验各档卡片与最新公式说明' }`,
    cmpMatch ? `{ title: '${cmpMatch.title}', href: '${cmpMatch.url}', desc: '${cmpMatch.comparisonAngle}' }` : '',
    `{ title: '返回全部 31 家深度评测中心 (/reviews/)', href: '/reviews/', desc: '浏览全站其余品牌独立评测报告' }`,
    `{ title: '进入机场检测实验室横向报告 (/lab/reports/)', href: '/lab/reports/', desc: '交叉核对原始 08-11 / 07-18 / 10-19 测试数据集' }`
  ]
    .filter(Boolean)
    .join(',\n  ');

  return `---
title: ${b.name}深度评测 (2026) - ${prof.headlineFocus}
description: ${b.name}（${b.foundedYear ?? '年份待核实'}）客观深度评测：分析其线路定位、实测截图或缺失状态、协议与客户端兼容、${b.plans.length} 档套餐单价对比、真实冲突保留、适用人群及替代选择。
pubDate: 2026-11-26
updatedDate: ${b.updatedAt}
verifiedAt: ${b.verifiedAt}
category: 品牌深度评测
layoutStyle: report
schemaType: TechArticle
dataStatus: ${b.dataStatus}
pillar: /brands/
parentTopic: /reviews/
primaryKeyword: ${b.name} 评测
faq:
${yamlFaq}
---

# ${b.name}深度评测与技术核查报告 (2026)

**直接评测结论（Answer-First）**：${prof.keyTakeaway}

<BrandProfile slug="${b.slug}" />

${body}

## 常见问题解答（FAQ）

${faqs.map((f, idx) => `### ${idx + 1}. ${f.q}\n${f.a}`).join('\n\n')}

---

## 最终评测总结与商业详情页面直达

综上实测与档案审计分析，**${b.name}**（当前资料完备评级：\`${b.dataStatus}\`）最适合：**${b.suitableFor.join('、')}**；同时强烈不建议 **${b.unsuitableFor.join('、')}** 群体直接购入。如果您已评估完风险与限制、需要对照实时各档位价格卡片或获取官方跳转与优惠码，请点击下方进入商业详情页。

<RelatedDocuments :links="[
  ${reviewClosingLinks}
]" />
`;
}

function renderBrandCommercialPage(b: BrandEntity): string {
  const lowestM = getLowestMonthlyPayPrice(b);
  const lowestEq = getLowestMonthlyEquivalent(b);
  const linkInfo = AFFILIATE_LINKS[b.slug];

  const hasPerpetual = b.plans.some((p) => p.billingCycle === '一次性付费');
  const commercialFaqs = [
    {
      q: `${b.name} 2026 年最新套餐起步多少钱？有什么周期选择？`,
      a: `当前共收集了 ${b.name} ${b.plans.length} 档归档套餐（涵盖：${b.billingCycles.join(' / ')}）。灵活单月起步为 ${lowestM !== null ? `¥${lowestM}/月` : '暂缺清晰单月价格'}；长周期折算最低月均约 ${lowestEq !== null ? `¥${lowestEq}/月` : '待核实'}（折算价格须一次性按年结算）${hasPerpetual ? '，同时配备一次性不限时流量包' : ''}。`
    },
    {
      q: `${b.name} 优惠码是多少？有没有不能用优惠券的套餐限制？`,
      a: `档案记录优惠码为 ${b.couponCode || '暂无公开优惠码'}（适用限制：${b.couponRestrictions}）。结账页请亲自核对系统最终扣除后实付金额。`
    },
    {
      q: `${b.name} 支持哪些付款方式，如果不满意支持退款吗？`,
      a: `支持支付渠道建档为：${b.paymentMethods.join(' / ')}；售后及退款条款记录为：${b.refundPolicy}。`
    },
    {
      q: `买完 ${b.name} 之后可以用 Clash、Shadowrocket 或 OpenWrt 吗？`,
      a: b.clientModeNote
    }
  ];

  const yamlFaq = commercialFaqs
    .map((f) => `  - q: ${JSON.stringify(f.q)}\n    a: ${JSON.stringify(f.a)}`)
    .join('\n');

  const cmpMatch = BRAND_COMPARISONS.find((c) => c.brandA === b.slug || c.brandB === b.slug);

  const detailLinks = [
    `{ title: '先看：${b.name} 独立深度评测 (/reviews/${b.slug}/)', href: '/reviews/${b.slug}/', desc: '获取实测图表解析、资料冲突审计、优缺点及人群决策分析' }`,
    cmpMatch ? `{ title: '${cmpMatch.title}', href: '${cmpMatch.url}', desc: '对比同价位替代品牌的真实差距' }` : '',
    `{ title: '返回 31 家品牌商业目录 (/brands/)', href: '/brands/', desc: '重新按月付门槛、协议或客户端兼容性多维筛选' }`,
    b.thirdPartyClientSupport === 'not-supported'
      ? `{ title: '替代品牌迁移矩阵 (/risk/alternatives/)', href: '/risk/alternatives/', desc: '需要 Clash/OpenWrt 开放生态的平替选择' }`
      : `{ title: '客户端下载与订阅导入中心 (/clients/)', href: '/clients/', desc: '核对安全官方安装包来源与配置方式' }`
  ]
    .filter(Boolean)
    .join(',\n  ');

  const urlAlert = linkInfo?.urlFormatWarning
    ? `\n> [!WARNING] 链接格式与历史有效提示\n> ${linkInfo.urlFormatWarning}\n`
    : '';

  return `---
title: ${b.name} 套餐价格、优惠码与官方入口 (2026) - 商业参数与购买须知
description: ${b.name} 官方商业详情与套餐核算（共 ${b.plans.length} 档资料）：展示代表性套餐卡片、周期优惠码（${b.couponCode || '待核实'}）适用边界、支付退款条款、客户端兼容核对与官方访问入口。
pubDate: 2026-11-25
updatedDate: ${b.updatedAt}
verifiedAt: ${b.verifiedAt}
category: 品牌商业详情
layoutStyle: commercial
schemaType: WebPage
dataStatus: ${b.dataStatus}
pillar: /brands/
parentTopic: /brands/
primaryKeyword: ${b.name} 价格与优惠码
faq:
${yamlFaq}
---

# ${b.name} 套餐价格、优惠码与官方入口 (2026)

**商业概览（Answer-First）**：**[${b.name}](/reviews/${b.slug}/)** 归档共录有 **${b.plans.length} 档套餐方案**（计费周期包括：\`${b.billingCycles.join('、')}\`），单月付最低门槛 **${lowestM !== null ? `¥${lowestM}/月` : '暂缺清晰单月档'}**，长周期年付折算最低可至 **${lowestEq !== null ? `¥${lowestEq}/月` : '待核实'}**；官方推广优惠码记录为 **\`${b.couponCode || '暂无/待核实'}\`**（适用约束：${b.couponRestrictions}）。**下定长期套餐前，强烈建议先阅读独立撰写的 [${b.name} 深度评测报告](/reviews/${b.slug}/) 并确认自身设备兼容边界。**

<BrandProfile slug="${b.slug}" />

<AffiliateDisclosure brandSlug="${b.slug}" buttonLabel="前往 ${b.name} 官方注册入口" />
${urlAlert}
---

## 一、代表性套餐方案卡片与全量价目对比

<PlanCards slug="${b.slug}" />

<PricingTable slug="${b.slug}" />

> [!NOTE] 下单算账必看（资料透明度提示）
> - 全部折算月均价（如年付分摊金额）在官网结算页面均为**整周期一次性支付总价**，切莫误解为允许按该低价单买一个月。
> - ${b.conflicts.length > 0 ? `资料冲突留存提醒：${b.conflicts.map((c) => `${c.field}（${redactAffUrls(c.resolutionNote)}）`).join('；')}` : '当前档位标价按原始归档记录呈现，具体即时浮动请以下单结账面板显示为准。'}

---

## 二、优惠条件、支付渠道、退款红线与客户端核对

| 商业购买核心条款 | 当前归档核实状态（\`${b.verifiedAt}\`） | 买家下单操作建议 |
|---|---|---|
| **官方优惠码与折扣** | \`${b.couponCode || '暂无/待核实'}\`${linkInfo?.couponDiscount ? `（${linkInfo.couponDiscount}）` : ''} | **限制**：${b.couponRestrictions} |
| **可用支付渠道** | ${b.paymentMethods.join(' / ')} | 留意支付跳转域名一致性，避免陌生个人离线扫码转账 |
| **退款与试用边界** | ${b.refundPolicy} | 若无明确试用及退款保障，首单只买最短 1 个月测试 |
| **客户端导入兼容性** | **${b.thirdPartyClientSupport === 'supported' ? '开放支持第三方通用订阅' : b.thirdPartyClientSupport === 'not-supported' ? '仅官方专属客户端（不支持 Clash/软路由）' : '第三方订阅兼容状态待确认'}** | ${b.clientModeNote} |
| **多设备数与流量倍率** | 设备：${b.deviceLimit} · 倍率：${b.trafficMultiplier} | 多设备共号请提前按需核对并发及真实扣费倍率 |

<ClientCompatibility slug="${b.slug}" />

---

## 三、商业下单前快速防踩坑 4 项自检清单

1. **已核对过客户端兼容性**：${b.thirdPartyClientSupport === 'not-supported' ? `**重点提醒**：${b.name} 采用专属客户端模式，如您需要使用 OpenWrt 软路由或自己写 Clash 分流脚本，切勿错买。` : `如计划部署在 Clash Verge Rev、Shadowrocket 或 OpenWrt，购买后即在用户面板精准复制对应客户端格式接口。`}
2. **先测试单月再锁定多年周期**：避免未在自己家宽跑过 \`20:00–23:00\` 晚高峰前就直接下单大额年付或多年付。
3. **保存付款与条款记录**：保留支付流水单号及下单时套餐描述快照，以应对优惠抵扣争议。
4. **阅读独立评测避盲区**：想深入了解该品牌的真实测速图读法、节点异常留存、AI/流媒体表现及同价竞品差异，请直接点击 **[${b.name} 深度评测页面](/reviews/${b.slug}/)**。

---

## 四、商业购买常见问题（FAQ）

${commercialFaqs.map((f, idx) => `### ${idx + 1}. ${f.q}\n${f.a}`).join('\n\n')}

<RelatedDocuments title="深度评测、同级比价与商业转化闭环" :links="[
  ${detailLinks}
]" />
`;
}

const HANDCRAFTED_REVIEWS = new Set([
  'guangsuyun',
  'wuyou',
  'xingdaomeng',
  'feimao',
  'yifan',
  'ermao'
]);

function main() {
  let reviewsWritten = 0;
  let brandsWritten = 0;

  for (const b of BRANDS) {
    // 1. 生成除手工精写旗舰评测之外的 25 篇结构评测 (/reviews/<slug>/)
    if (!HANDCRAFTED_REVIEWS.has(b.slug)) {
      const reviewDir = path.join(process.cwd(), 'docs', 'reviews', b.slug);
      fs.mkdirSync(reviewDir, { recursive: true });
      fs.writeFileSync(path.join(reviewDir, 'index.md'), renderBrandReview(b), 'utf-8');
      reviewsWritten++;
    }

    // 2. 统一将 31 家 /brands/<slug>/ 升级为聚焦套餐卡片、优惠边界与商业 CTA 的详情页
    const brandDir = path.join(process.cwd(), 'docs', 'brands', b.slug);
    fs.mkdirSync(brandDir, { recursive: true });
    fs.writeFileSync(path.join(brandDir, 'index.md'), renderBrandCommercialPage(b), 'utf-8');
    brandsWritten++;
  }

  console.log(
    `Stage-3 Brand Matrix Generated: ${reviewsWritten} bespoke reviews (+ hand-crafted guangsuyun = ${reviewsWritten + 1} total), ${brandsWritten} commercial detail pages.`
  );
}

main();
