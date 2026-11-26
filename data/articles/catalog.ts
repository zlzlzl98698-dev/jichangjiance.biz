export type Stage3SearchIntent =
  | 'Informational'
  | 'How-to'
  | 'Troubleshooting'
  | 'Comparison'
  | 'Commercial Investigation'
  | 'Navigational'
  | 'Transactional';

export type Stage3ContentType =
  | '教程文章'
  | '排障文章'
  | '比较文章'
  | '知识文章'
  | '价格文章'
  | '风险文章'
  | '品牌对比';

export interface TertiaryArticleRecord {
  keyword: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  longTailQuestions: string[];
  searchIntent: Stage3SearchIntent;
  audience: string;
  contentType: Stage3ContentType;
  parentPillar: string;
  parentTopic: string;
  parentCluster: string;
  targetUrl: string;
  articleTitle: string;
  contentOutline: string[];
  existingUrl: string | null;
  relatedArticles: string[];
  relatedBrands: string[];
  conversionIntent: string;
  contentPriority: 'P0' | 'P1' | 'P2';
  contentStatus: 'published' | 'planned' | 'needs-data';
  sourceRequirements: string;
  lastReviewedAt: string;
}

export interface BrandComparisonRecord {
  slug: string;
  url: string;
  title: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  brandA: string;
  brandB: string;
  comparisonAngle: string;
  contentPriority: 'P0' | 'P1';
  contentStatus: 'published';
  lastReviewedAt: string;
}

export const TERTIARY_ARTICLES: TertiaryArticleRecord[] = [
  // ================= 1. 机场推荐 /recommend/ =================
  {
    keyword: '机场推荐应该看哪些指标',
    primaryKeyword: '机场推荐指标',
    secondaryKeywords: ['怎么看机场好不好', '机场选购标准', '机场稳定度指标', 'IEPL与倍率怎么看'],
    longTailQuestions: ['机场推荐应该看哪些核心指标？', '节点数量多就代表机场越稳定吗？'],
    searchIntent: 'Commercial Investigation',
    audience: '正在对比多家机场且不愿只看推广排行榜的理性买家',
    contentType: '比较文章',
    parentPillar: '/recommend/',
    parentTopic: '/recommend/ranking/',
    parentCluster: '推荐决策与评估指标',
    targetUrl: '/recommend/ranking/airport-selection-metrics/',
    articleTitle: '机场推荐应该看哪些核心指标：延迟、倍率、节点池与客户端生态拆解',
    contentOutline: ['直接结论与五维评分优先级', '为什么商业排名与测速成绩不能混为一谈', '节点冗余与晚高峰时段权重', '价格倍率与客户端锁定风险', '不同用户群指标取舍表'],
    existingUrl: null,
    relatedArticles: ['/recommend/beginner-friendly/dual-redundancy-profile/', '/network/peak-hours/isp-routing-latency-gap/', '/pricing/cost-per-gb/traffic-multiplier-math/'],
    relatedBrands: ['guangsuyun', 'xingdaomeng', 'wuyou', 'feimao'],
    conversionIntent: '引导读者根据自身指标权重进入独立品牌深度评测',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '依托站内 31 家品牌档案、16 份 08-11 原图与 MiaoKo/MiaoSu 环境对比',
    lastReviewedAt: '2026-11-26'
  },
  {
    keyword: '多设备用户和备用机场怎么搭配',
    primaryKeyword: '多设备备用机场搭配',
    secondaryKeywords: ['主备双机场策略', '不限时备用机场推荐', '不限设备数机场', '90/10双冗余'],
    longTailQuestions: ['多设备用户如何选择机场？', '防断连主力和备用机场怎么组合最省钱？'],
    searchIntent: 'Commercial Investigation',
    audience: '远程办公、开发及家中多终端并发用网用户',
    contentType: '价格文章',
    parentPillar: '/recommend/',
    parentTopic: '/recommend/beginner-friendly/',
    parentCluster: '容灾双备与多端场景',
    targetUrl: '/recommend/beginner-friendly/dual-redundancy-profile/',
    articleTitle: '多设备用户与防断连双备份策略：主力月付 + 永久不限时组合实战',
    contentOutline: ['90/10 双冗余容灾核心原理', '不限设备数与开放订阅硬约束', '5 家已核实不限时备胎品牌成本比对', 'Mihomo / Clash 手动故障切换组思路', '避坑：避免主备同模同上游'],
    existingUrl: null,
    relatedArticles: ['/recommend/ranking/airport-selection-metrics/', '/pricing/cheap-airports/under-20-monthly-airports/', '/risk/exit-scam/verify-official-domain-and-status/'],
    relatedBrands: ['guangsuyun', 'xingdaomeng', 'weitu', 'yifan', 'ermao'],
    conversionIntent: '促成用户采用月付主力 + 小额不限时备用双组合，分流至品牌商业详情页',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '全库不限时价格矩阵 + 品牌设备限制字段 + 第三方订阅兼容状态',
    lastReviewedAt: '2026-11-26'
  },

  // ================= 2. 价格与套餐 /pricing/ =================
  {
    keyword: '20元以内月付机场怎么选',
    primaryKeyword: '20元以内月付机场',
    secondaryKeywords: ['十几元月付机场', '20元月付机场推荐', '低门槛灵活月付', '月付vs折算年付'],
    longTailQuestions: ['20 元以内月付机场有哪些选择条件？', '如何避开“折算 6 元其实只能年付”的误导？'],
    searchIntent: 'Commercial Investigation',
    audience: '希望低风险首月试水或控制月费在 20 元以内的新人及学生',
    contentType: '价格文章',
    parentPillar: '/pricing/',
    parentTopic: '/pricing/cheap-airports/',
    parentCluster: '高性价比月付门槛筛选',
    targetUrl: '/pricing/cheap-airports/under-20-monthly-airports/',
    articleTitle: '20 元以内月付机场怎么选：真月付门槛、流量配额与实测档案对照',
    contentOutline: ['核心预算结论：¥15–¥20 才是健康月付起步线', '全库真正在 20 元以内的月付品牌实查', '20 元月付 vs 25 元大厂旗舰（光速云/星岛梦/飞猫云）差距', '各品牌流量单价、倍率与退款条款提醒', '按场景选型与评测入口'],
    existingUrl: null,
    relatedArticles: ['/pricing/cost-per-gb/traffic-multiplier-math/', '/recommend/beginner-friendly/dual-redundancy-profile/'],
    relatedBrands: ['wuyou', 'jilian', 'weitu', 'ermao', 'yifan', 'guangsuyun'],
    conversionIntent: '明确 20 元预算下具体可核实候选并引导查看各品牌评测与套餐详情',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '31 家品牌真实 month-pay plan 数据，核实 ¥18–¥20 档及限时 ¥14.9',
    lastReviewedAt: '2026-11-26'
  },
  {
    keyword: '机场流量倍率怎么算',
    primaryKeyword: '机场流量倍率算法',
    secondaryKeywords: ['机场倍率是什么意思', '1x倍率机场', '100GB流量够用多久', '高倍率隐性损耗'],
    longTailQuestions: ['机场推荐中的流量倍率是什么意思？', '100GB 流量配合 2x/3x 倍率够用多久？'],
    searchIntent: 'Informational',
    audience: '困惑为何看几部视频流量迅速见底的所有套餐买家',
    contentType: '价格文章',
    parentPillar: '/pricing/',
    parentTopic: '/pricing/cost-per-gb/',
    parentCluster: '倍率与单位流量成本',
    targetUrl: '/pricing/cost-per-gb/traffic-multiplier-math/',
    articleTitle: '机场流量倍率怎么算：1x vs 高倍率差异与 100GB/300GB 实际可用估算',
    contentOutline: ['核心计算公式：名义流量 ÷ 节点倍率 = 实际净吞吐', '已核实明确标注 1x 全节点倍率的品牌清单', '100GB / 300GB / 500GB 在不同日均用途下的续航天数表', '高倍率节点如何放大不限时套餐隐性成本', '购前在面板查看节点编号后缀习惯'],
    existingUrl: null,
    relatedArticles: ['/pricing/cheap-airports/under-20-monthly-airports/', '/network/line-authenticity/native-ip-vs-dedicated-line/'],
    relatedBrands: ['guangsuyun', 'xingdaomeng', 'ermao', 'wuyou', 'weitu', 'muguang'],
    conversionIntent: '帮助算清真实每 GB 单价后进入对应品牌套餐详情对比页',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '全库 trafficMultiplier 字段及显式 1x 品牌明细',
    lastReviewedAt: '2026-11-26'
  },

  // ================= 3. VPN 与加速器 /vpn/ =================
  {
    keyword: '公司VPN和代理客户端冲突怎么办',
    primaryKeyword: '企业VPN与代理软件冲突',
    secondaryKeywords: ['Cisco AnyConnect与Clash冲突', 'EasyConnect与TUN模式冲突', '代理与VPN能同时开吗', '办公内网旁路设置'],
    longTailQuestions: ['公司内网 VPN（Cisco/WireGuard）和代理客户端冲突吗？', '同时开启后内网外网都断流怎么解决？'],
    searchIntent: 'Troubleshooting',
    audience: '需要同时连接公司内网 VPN 与海外科研/办公资源的远程工程师与白领',
    contentType: '知识文章',
    parentPillar: '/vpn/',
    parentTopic: '/vpn/vpn-vs-proxy/',
    parentCluster: 'VPN 与代理共存隔离',
    targetUrl: '/vpn/vpn-vs-proxy/enterprise-vpn-coexistence/',
    articleTitle: '公司内网 VPN 与代理客户端（Clash/TUN）冲突原理及双线共存设置指南',
    contentOutline: ['核心原理：两张 L3 虚拟网卡争夺默认路由', '方案 A：关闭代理 TUN 模式退回 7890 系统代理', '方案 B：在 TUN 配置 route-exclude-address 豁免公司网段', '常见公司 VPN（EasyConnect / AnyConnect / WireGuard）表现差异', '验证内网与公网分流不互相踩踏'],
    existingUrl: null,
    relatedArticles: ['/guides/clash-rules/rule-mode-vs-global-mode/', '/clients/clash-verge-rev/import-subscription-and-tun/'],
    relatedBrands: ['guangsuyun', 'yifan'],
    conversionIntent: '纯技术与办公排障辅助，不强插商业广告，仅必要时指引开源规则兼容端',
    contentPriority: 'P1',
    contentStatus: 'published',
    sourceRequirements: '网络工程 OSI 分层路由原则与 Mihomo route-exclude-address 规范',
    lastReviewedAt: '2026-11-26'
  },

  // ================= 4. 客户端软件 /clients/ =================
  {
    keyword: 'Clash Verge Rev 导入订阅和开启TUN教程',
    primaryKeyword: 'Clash Verge Rev教程',
    secondaryKeywords: ['Clash Verge如何导入订阅', 'Clash Verge TUN模式设置', 'Clash Verge Service Mode安装', 'Mihomo客户端设置'],
    longTailQuestions: ['Clash Verge Rev 如何安装并导入机场订阅？', 'Service Mode 报错无法开 TUN 怎么修复？'],
    searchIntent: 'How-to',
    audience: 'Windows / macOS / Linux 新手与桌面主力用户',
    contentType: '教程文章',
    parentPillar: '/clients/',
    parentTopic: '/clients/clash-verge-rev/',
    parentCluster: '桌面 Mihomo 核心实战配置',
    targetUrl: '/clients/clash-verge-rev/import-subscription-and-tun/',
    articleTitle: 'Clash Verge Rev 2026 完整使用教程：官方源防伪、订阅导入与 TUN 服务模式开启',
    contentOutline: ['第一步：仅通过 GitHub Releases 官方仓库核验下载', '第二步：复制机场标准 Clash YAML 订阅导入（区分专属端限制）', '第三步：安装 Service Mode 启用 Wintun / utun 虚拟网卡', '第四步：锁定规则模式（Rule）并延迟测速验证', '高频错误与专属客户端机场限制说明'],
    existingUrl: null,
    relatedArticles: ['/guides/clash-rules/rule-mode-vs-global-mode/', '/troubleshooting/node-timeout/connected-but-no-internet/', '/troubleshooting/subscription-failed/empty-response-200-ok/'],
    relatedBrands: ['guangsuyun', 'yifan', 'jilian', 'guangnian'],
    conversionIntent: '帮助用户顺利配置开放订阅生态（附注哪些品牌不支持 Clash 订阅以免买错）',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'data/clients/clients.ts 官方仓库资料与 Windows/macOS 系统机制',
    lastReviewedAt: '2026-11-26'
  },
  {
    keyword: 'v2rayN 导入订阅与核心切换教程',
    primaryKeyword: 'v2rayN导入订阅',
    secondaryKeywords: ['v2rayN教程', 'v2rayN内核切换Mihomo', 'v2rayN支持Clash订阅吗', 'v2rayN系统代理设置'],
    longTailQuestions: ['v2rayN 如何导入机场 Base64/YAML 订阅链接？', 'v2rayN 里 Xray-core 和 Mihomo 核心怎么选？'],
    searchIntent: 'How-to',
    audience: '习惯使用传统轻量化 Windows/Linux/macOS 跨平台核心器的用户',
    contentType: '教程文章',
    parentPillar: '/clients/',
    parentTopic: '/clients/v2rayn/',
    parentCluster: 'v2rayN 多核协同实操',
    targetUrl: '/clients/v2rayn/import-and-core-setup/',
    articleTitle: 'v2rayN 订阅导入与多核心切换指南：Xray-core vs Mihomo vs sing-box 怎么配合',
    contentOutline: ['确认官方仓 2dust/v2rayN（7.x+ 跨平台版本结构）', '正确区分通用 Base64 节点链接 vs Clash YAML 完整规则订阅', '针对 Hysteria2 / VLESS-Reality 节点指派对应核心引擎', '底部系统代理模式（清除/自动配置/保持不变）与路由切换', '常见核心缺失与订阅更新失败排查'],
    existingUrl: null,
    relatedArticles: ['/clients/clash-verge-rev/import-subscription-and-tun/', '/troubleshooting/subscription-failed/empty-response-200-ok/'],
    relatedBrands: ['guangsuyun', 'yifan'],
    conversionIntent: '任务导向教程，仅提示标准第三方订阅机场适配范围',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'data/clients/clients.ts 对 2dust/v2rayN 核实档案',
    lastReviewedAt: '2026-11-26'
  },
  {
    keyword: 'Shadowrocket iOS 小火箭添加订阅教程',
    primaryKeyword: 'Shadowrocket添加订阅',
    secondaryKeywords: ['小火箭订阅教程', 'iOS小火箭连不上', 'Shadowrocket路由设置配置模式', '外区Apple ID注意事项'],
    longTailQuestions: ['iPhone Shadowrocket（小火箭）怎么添加机场订阅？', '连上小火箭依然访问不了网页怎么处理？'],
    searchIntent: 'How-to',
    audience: 'iPhone 与 iPad 正版小火箭用户',
    contentType: '教程文章',
    parentPillar: '/clients/',
    parentTopic: '/clients/shadowrocket/',
    parentCluster: 'iOS 正版安全配置与排障',
    targetUrl: '/clients/shadowrocket/iphone-setup-and-timeout/',
    articleTitle: 'Shadowrocket（小火箭）iOS 添加订阅与连不上排查：从外区安全装机到真联通测试',
    contentOutline: ['核心安全前提：仅登外区 App Store，绝不进系统设置登录他人 iCloud', '添加机场订阅 URL 与开启打开时自动更新开关', '全局路由必须设「配置（Config）」而非「代理」或「直连」', '把延迟测试改用 CONNECT / URL 避免本地假 PING 误导', 'iOS 断流与仅专属客户端品牌提示'],
    existingUrl: null,
    relatedArticles: ['/guides/clash-rules/rule-mode-vs-global-mode/', '/troubleshooting/node-timeout/connected-but-no-internet/'],
    relatedBrands: ['guangsuyun', 'yifan', 'tiziyun'],
    conversionIntent: '强调安全装机及外区防锁死，客观区分支持小火箭订阅 vs 专属端品牌',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'data/clients/clients.ts 对 Shadowrocket 正版收录核实',
    lastReviewedAt: '2026-11-26'
  },

  // ================= 5. AI 与流媒体 /services/ =================
  {
    keyword: 'ChatGPT提示地区不支持与无法访问排查',
    primaryKeyword: 'ChatGPT地区不支持怎么办',
    secondaryKeywords: ['ChatGPT机场节点推荐', 'OpenAI仅APP HK含义', 'ChatGPT突然打不开', 'AI节点分流规则'],
    longTailQuestions: ['为什么开了机场节点，ChatGPT 还是提示当前地区不支持？', '截图中香港节点标「仅APP(HK)」是什么意思？'],
    searchIntent: 'Troubleshooting',
    audience: '使用 ChatGPT Web / App 时遇到地区封锁、人机验证或风控退出的用户',
    contentType: '排障文章',
    parentPillar: '/services/',
    parentTopic: '/services/chatgpt/',
    parentCluster: 'ChatGPT 访问阻断与节点优选',
    targetUrl: '/services/chatgpt/region-not-supported-fix/',
    articleTitle: 'ChatGPT 无法访问与提示「地区不支持」怎么办：从节点地区切换、Cookie 清理到分流绑定',
    contentOutline: ['直接结论：先排查是否误走香港或送中出口，再无痕刷新清理封控 Cookie', '香港节点为什么常写「仅APP(HK)」而网页端拒绝（引用光速云 62 节点实测图）', '正确配置 OpenAI 专用策略组指向新加坡 / 日本 / 美国可用绿灯节点', '关闭自动延迟测速切线、禁用浏览器安全 DNS', '账号风控 vs 网络节点本身原因的区分标准'],
    existingUrl: null,
    relatedArticles: ['/services/netflix/originals-vs-full-unlock/', '/guides/clash-rules/rule-mode-vs-global-mode/', '/troubleshooting/node-timeout/connected-but-no-internet/'],
    relatedBrands: ['guangsuyun', 'wuyou', 'u1s1'],
    conversionIntent: '指导优先检查拥有 OpenAI 实测截图的品牌，降低风控封号风险',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '光速云 62/70 节点 MiaoKo OpenAI/Gemini 解锁截图与服务故障排障标准',
    lastReviewedAt: '2026-11-26'
  },
  {
    keyword: 'Netflix自制剧和完整解锁非自制剧区别',
    primaryKeyword: 'Netflix解锁差异',
    secondaryKeywords: ['Netflix自制剧是什么意思', 'Netflix为什么看不了非自制剧', '台湾Netflix变GB区', '同户验证提示'],
    longTailQuestions: ['Netflix 原创内容（自制剧）和完整地区库有什么区别？', '测速图显示台湾 Netflix 解锁(GB) 是怎么回事？'],
    searchIntent: 'Informational',
    audience: '希望稳定观看全区日剧/港台剧/版权大片的 Netflix 订阅观众',
    contentType: '知识文章',
    parentPillar: '/services/',
    parentTopic: '/services/netflix/',
    parentCluster: 'Netflix 风控机制与区域识别',
    targetUrl: '/services/netflix/originals-vs-full-unlock/',
    articleTitle: 'Netflix 自制剧 vs 完整区域解锁区别解析：如何看懂实测截图与区属漂移',
    contentOutline: ['核心机制：Netflix Originals 全球可播 vs 第三方版权库严审机房 IP', '全站两份典型实测对照（无忧 07-18 50/50 全解 vs 光速云 70 节点台区识别为 GB）', '如何辨别「解锁仅自制」「解锁完整(对应国)」与「跨区广播定位」', '固定单节点防频繁触发「非同住户验证」实操习惯', '与 Disney+ / YouTube 送中排查串联'],
    existingUrl: null,
    relatedArticles: ['/services/chatgpt/region-not-supported-fix/', '/network/line-authenticity/native-ip-vs-dedicated-line/'],
    relatedBrands: ['wuyou', 'guangsuyun'],
    conversionIntent: '用实测图读法指导流媒体买家避开跨区乱跳或仅自制假解锁',
    contentPriority: 'P1',
    contentStatus: 'published',
    sourceRequirements: '无忧 2026-07-18 御三家实测图 + 光速云 62/70 节点解锁截图',
    lastReviewedAt: '2026-11-26'
  },

  // ================= 6. 线路与节点 /network/ =================
  {
    keyword: '为什么不同运营商测试机场延迟差60ms',
    primaryKeyword: '不同运营商机场延迟差异',
    secondaryKeywords: ['电信联通移动机场区别', '为什么河北联通比长沙电信高60ms', '国内入口物理光距', '三网测速怎么看'],
    longTailQuestions: ['不同运营商为什么机场测速和延迟结果差别很大？', '北方联通看港节点显示 80ms 正常吗？'],
    searchIntent: 'Informational',
    audience: '因地域处于北方或使用移动/广电宽带而发现测速图对不上的用户',
    contentType: '知识文章',
    parentPillar: '/network/',
    parentTopic: '/network/peak-hours/',
    parentCluster: '三网路由差异与跨省光距',
    targetUrl: '/network/peak-hours/isp-routing-latency-gap/',
    articleTitle: '不同运营商为什么测试机场结果差 60ms？三网物理光距与深港入口实证对比',
    contentOutline: ['核心解答：光速限制 + 华南入口分布导致北方宽带天生多 40–70ms', '真实对照档案：光速云目录 MiaoKo 同批 62 节点（长沙电信 vs 广西移动 vs 河北联通）', '为什么移动/广电在夜间跨网 QoS 下更需要中转与合适协议（VLESS vs UDP）', '如何不看静态 RTT 数字，而是结合 P95 抖动与 4K 缓冲实测选机场', '北方用户优先测试日本/韩国近海入口技巧'],
    existingUrl: null,
    relatedArticles: ['/network/line-authenticity/native-ip-vs-dedicated-line/', '/recommend/ranking/airport-selection-metrics/'],
    relatedBrands: ['guangsuyun', 'wuyou', 'u1s1'],
    conversionIntent: '让北方及移动用户学会按自身运营商实测而非轻信南方单机测试图',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '光速云测试图解锁图 12-13-01（长沙电信）、12-13-50（广西移动）、12-13-58（河北联通）真实数据',
    lastReviewedAt: '2026-11-26'
  },
  {
    keyword: '原生IP和机房IP区别与专线真伪识别',
    primaryKeyword: '原生IP与专线真伪识别',
    secondaryKeywords: ['如何识别未验证专线宣传', '原生IP和IEPL专线区别', '机场2Gbps共享宽带真相', '机房IP被墙怎么办'],
    longTailQuestions: ['原生 IP 和普通机房 IP 有什么区别？', '如何识破未经验证的「IEPL/IPLC 专线」营销宣传？'],
    searchIntent: 'Informational',
    audience: '容易被商家文案里的「原生家宽」「2.5Gbps 企业专线」话术迷惑的选购者',
    contentType: '知识文章',
    parentPillar: '/network/',
    parentTopic: '/network/line-authenticity/',
    parentCluster: '线路真伪鉴定与出口 IP 属性',
    targetUrl: '/network/line-authenticity/native-ip-vs-dedicated-line/',
    articleTitle: '原生 IP 和机房 IP 有什么区别？三招识破未经验证的 IEPL 专线宣传',
    contentOutline: ['根本区分：原生 IP 管「落地解锁/AI 身份」，IEPL/BGP 管「国内出海段运输」', '实证揭示：全库多家品牌资料出现「IEPL vs IPLC」混写或纯 Vendor Data 自述', '「总端口 2.5Gbps 不限速」≠「单线程单用户 2Gbps」的物理边界', '本地 3 个必查验证动作（晚高峰连续 Ping 丢包 + 节点多地一致性 + Traceroute 参考）', '实测与自述隔离选购对照表'],
    existingUrl: null,
    relatedArticles: ['/network/peak-hours/isp-routing-latency-gap/', '/services/netflix/originals-vs-full-unlock/', '/risk/exit-scam/verify-official-domain-and-status/'],
    relatedBrands: ['guangsuyun', 'xingdaomeng', 'u1s1', 'yinxingren'],
    conversionIntent: '建立清醒的线路识假能力，优先关注有独立截图归档的服务商',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '全库 IEPL/IPLC Vendor 标签统计及光速云/无忧/星岛梦冲突档案',
    lastReviewedAt: '2026-11-26'
  },

  // ================= 7. 使用教程 /guides/ =================
  {
    keyword: 'Clash规则模式和全局模式有什么区别',
    primaryKeyword: 'Clash规则模式与全局模式区别',
    secondaryKeywords: ['Rule模式和Global模式', 'Clash分流不生效怎么办', '为什么开全局国内网慢', 'Direct直连模式作用'],
    longTailQuestions: ['Clash 规则模式（Rule）与全局模式（Global）有什么区别？', '日常使用和看微信淘宝该保持在哪个模式？'],
    searchIntent: 'How-to',
    audience: '刚装好 Clash Verge Rev / FlClash / Shadowrocket，分不清顶部三挡模式的新人',
    contentType: '教程文章',
    parentPillar: '/guides/',
    parentTopic: '/guides/clash-rules/',
    parentCluster: '分流策略模式与日常规范',
    targetUrl: '/guides/clash-rules/rule-mode-vs-global-mode/',
    articleTitle: 'Clash 规则模式（Rule）与全局模式（Global）区别：什么时候该切换哪一种？',
    contentOutline: ['核心答案：日常 99% 时间死守 Rule（规则模式），仅排查特定冷门站时临时切 Global', '三种模式流量流向对比表（Rule vs Global vs Direct）', '误开全局模式的三大后果：微信网银风控、国内下载慢如蜗牛、套餐流量飞速消耗', '为什么规则模式有时像没生效（缺少规则集/浏览器安全 DNS 抢解析/Global 组选成了 DIRECT）', '与 TUN 模式联动后的流量接管验证'],
    existingUrl: null,
    relatedArticles: ['/clients/clash-verge-rev/import-subscription-and-tun/', '/troubleshooting/node-timeout/connected-but-no-internet/', '/vpn/vpn-vs-proxy/enterprise-vpn-coexistence/'],
    relatedBrands: ['guangsuyun', 'yifan'],
    conversionIntent: '纯配置教程，无强推商业链接',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'Mihomo Rule/Global 路由机制与国内 GEOSITE-CN 标准行为',
    lastReviewedAt: '2026-11-26'
  },

  // ================= 8. 故障排查 /troubleshooting/ =================
  {
    keyword: '节点连接成功但打不开网页怎么办',
    primaryKeyword: '节点连上但打不开网页',
    secondaryKeywords: ['机场节点延迟绿色但无网络', 'Clash系统代理开启没网', '打开系统代理依然无法上网', '代理端口冲突修复'],
    longTailQuestions: ['节点显示绿色延迟也能连上，但为什么浏览器打不开任何外网网页？', '电脑端和手机端排查顺序有什么不同？'],
    searchIntent: 'Troubleshooting',
    audience: '看到测速延迟绿灯亮起，却依然显示 ERR_CONNECTION_RESET 或无法访问网站的用户',
    contentType: '排障文章',
    parentPillar: '/troubleshooting/',
    parentTopic: '/troubleshooting/node-timeout/',
    parentCluster: '假连接与本地网关中断诊断',
    targetUrl: '/troubleshooting/node-timeout/connected-but-no-internet/',
    articleTitle: '节点连接成功（测速绿色）但打不开网页怎么办？六步精准排障清单',
    contentOutline: ['症状界定：节点延迟能 Ping 通 ≠ 流量真的进了代理内核并正确发出', '快速判断与四大常见原因（未开系统代理/Browser 安全 DNS/本地端口占死/Global 错选 Direct）', '逐项排查操作步骤（1 查系统代理与开关 → 2 查浏览器扩展抢接管 → 3 查时间同步 → 4 查 TUN 与 DNS）', '判断究竟是本地客户端还是机场出口服务器问题', '修复成功验证动作与下一步建议'],
    existingUrl: null,
    relatedArticles: ['/troubleshooting/subscription-failed/empty-response-200-ok/', '/guides/clash-rules/rule-mode-vs-global-mode/', '/services/chatgpt/region-not-supported-fix/'],
    relatedBrands: [],
    conversionIntent: '严格保持纯粹排障指南定位，不夹带硬广告；仅提示若换 5G 且跨多国全失效再考虑备选测试',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: '工程故障六步规范（症状 → 判断 → 原因 → 步骤 → 验证 → 下一步）',
    lastReviewedAt: '2026-11-26'
  },
  {
    keyword: '订阅链接返回200但内容为空怎么办',
    primaryKeyword: '订阅返回200但节点为空',
    secondaryKeywords: ['更新订阅成功却没节点', '机场账号正常但节点列表为空', 'YAML格式与Base64格式混贴', '机场转型仅专属客户端提示'],
    longTailQuestions: ['拉取机场订阅明明返回成功（200 OK）没有报错，为什么点进去节点列表是空的？', '哪些机场已经取消第三方订阅改用官方专属客户端？'],
    searchIntent: 'Troubleshooting',
    audience: '点击更新订阅没有任何网络报错，但策略组里空空如也或只剩一条提示文本的用户',
    contentType: '排障文章',
    parentPillar: '/troubleshooting/',
    parentTopic: '/troubleshooting/subscription-failed/',
    parentCluster: '订阅下发内容为空与格式错误',
    targetUrl: '/troubleshooting/subscription-failed/empty-response-200-ok/',
    articleTitle: '订阅链接返回 200 状态但节点列表为空怎么办？五类隐藏原因与恢复步骤',
    contentOutline: ['症状界定：网络通畅拿到返回包，但客户端解析出 0 条可用节点', '五大核心原因（套餐过期/流量清零提示、Base64/YAML 格式混用、返回 Cloudflare 盾 HTML、订阅已转向仅专属端、Token 在后台被重置）', '用浏览器或 curl 直看订阅原始文本的一分钟鉴别法', '针对五种场景的一一对应的处理操作（注意禁用野鸡在线转换泄露 Token）', '验证恢复及向官网工单有效举证'],
    existingUrl: null,
    relatedArticles: ['/clients/clash-verge-rev/import-subscription-and-tun/', '/clients/v2rayn/import-and-core-setup/', '/risk/exit-scam/verify-official-domain-and-status/'],
    relatedBrands: ['feimao', 'wuyou', 'yinxingren', 'sogo', 'quanqiu', 'guangsuyun'],
    conversionIntent: '客观说明专属客户端品牌关闭订阅导出 interfaces 的原因，避免用户白折腾',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'Brand clientModeNote 实盘（飞猫/隐形人/SOGO/全球云/闪跃/无忧2026-10转换）',
    lastReviewedAt: '2026-11-26'
  },

  // ================= 9. 风险与替代 /risk/ =================
  {
    keyword: '如何核实机场官网是否真实及区分停服跑路',
    primaryKeyword: '核实机场官网与区分停服',
    secondaryKeywords: ['如何识别异常假冒机场官网', '机场临时维护和跑路区别', '防走失域名怎么确认', '品牌停服自查清单'],
    longTailQuestions: ['怎么确认打开的机场官网是不是山寨钓鱼镜像？', '如何科学区分机场只是域名被封临时维护，还是真的停服跑路了？'],
    searchIntent: 'Commercial Investigation',
    audience: '发现旧官网打不开、在搜索引擎里准备重搜新入口或怀疑品牌异常的用户',
    contentType: '风险文章',
    parentPillar: '/risk/',
    parentTopic: '/risk/exit-scam/',
    parentCluster: '官网防伪与停服交叉证据界定',
    targetUrl: '/risk/exit-scam/verify-official-domain-and-status/',
    articleTitle: '如何判断机场官网真伪，并严格区分「临时维护换域名」与「实质停服跑路」',
    contentOutline: ['风控五级证据定义（已核实事实 / 官方公告 / 历史事件 / 用户反馈 / 待核实）', '搜索引擎常见假官网三大特征与核对站内唯一记录提示（含 URL 缺 # 提醒）', '临时域名被阻断维护 vs 长期跑路的 6 项交叉验证指标对比表', '确认异常前千万别做和确认异常后立刻该做的止损清单', '依据客户端与预算平滑转向替代候选矩阵'],
    existingUrl: null,
    relatedArticles: ['/recommend/beginner-friendly/dual-redundancy-profile/', '/troubleshooting/node-timeout/connected-but-no-internet/'],
    relatedBrands: ['yunjiexian', 'huanqiuti', 'guangsuyun', 'xingdaomeng', 'wuyou'],
    conversionIntent: '理性风险把关，保护账号安全后再平缓引入可替代候补清单',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'data/risks/risks.ts 四维证据标准 + data/links.ts urlFormatWarning（云界线/环球梯缺 # 号）+ 2026-08-09 历史记录特征',
    lastReviewedAt: '2026-11-26'
  },

  // ================= Published Batch 2 (P1 Backlog Graduated to Live Articles) =================
  { keyword: '10元左右机场套餐怎么选', primaryKeyword: '10元机场套餐', secondaryKeywords: ['百元内年付机场', '¥8–12月均方案'], longTailQuestions: ['10 元左右预算能买到月付吗还是只能选年付小包？'], searchIntent: 'Commercial Investigation', audience: '轻度查资料用户', contentType: '价格文章', parentPillar: '/pricing/', parentTopic: '/pricing/cheap-airports/', parentCluster: '预算分级选型', targetUrl: '/pricing/cheap-airports/10-yuan-budget-guide/', articleTitle: '10 元左右机场套餐怎么选：轻量年付限制与流量底线实算', contentOutline: ['百元内年付真实单价', '不可退款与同模低价风险'], existingUrl: null, relatedArticles: ['/pricing/cheap-airports/under-20-monthly-airports/'], relatedBrands: ['guangsuyun', 'xingdaomeng', 'feimao', 'wuyou'], conversionIntent: '价格分层比较', contentPriority: 'P1', contentStatus: 'published', sourceRequirements: '全库 ¥79–¥109 年付数据', lastReviewedAt: '2026-11-26' },
  { keyword: '一元机场适合长期使用吗', primaryKeyword: '一元机场能长期用吗', secondaryKeywords: ['一分机场常见限制', '超低价节点风控'], longTailQuestions: ['一元机场和一分机场有什么共同的隐性限制？'], searchIntent: 'Commercial Investigation', audience: '预算极低试水买家', contentType: '风险文章', parentPillar: '/pricing/', parentTopic: '/pricing/one-yuan-airports/', parentCluster: '极低价盘经济学与风险', targetUrl: '/pricing/one-yuan-airports/long-term-usability-audit/', articleTitle: '一元机场与一分机场适合长期做主力吗？从带宽成本拆解五项典型限制', contentOutline: ['跨境专线成本底线', '晚高峰挤兑与 AI IP 连坐限制'], existingUrl: null, relatedArticles: ['/pricing/cheap-airports/under-20-monthly-airports/'], relatedBrands: ['dalaoyun', 'shandianshu'], conversionIntent: '风险提示与升级建议', contentPriority: 'P1', contentStatus: 'published', sourceRequirements: '同模 5.6 元组资料与风险规范', lastReviewedAt: '2026-11-26' },
  { keyword: '机场优惠码无法使用怎么办', primaryKeyword: '机场优惠码用不了', secondaryKeywords: ['AMM优惠码限制', 'flycat888折扣条件'], longTailQuestions: ['为什么机场优惠码在结账页面提示不可用或无效？'], searchIntent: 'Troubleshooting', audience: '下单结账期用户', contentType: '价格文章', parentPillar: '/brands/', parentTopic: '/risk/avoid-pitfalls/', parentCluster: '优惠码规则与版本冲突', targetUrl: '/pricing/monthly-vs-annual/coupon-restrictions-explained/', articleTitle: '机场优惠码无法使用常见五种原因：以特价年付、永久包与周期门槛为例', contentOutline: ['特价轻量/永久包排除条款', '历史口径差异复核案例'], existingUrl: null, relatedArticles: ['/pricing/cheap-airports/under-20-monthly-airports/'], relatedBrands: ['guangsuyun', 'firefly', 'muguang', 'yinxingren'], conversionIntent: '结账防踩坑并指向各自商业详情页', contentPriority: 'P1', contentStatus: 'published', sourceRequirements: 'data/links.ts couponRestrictions + conflicts', lastReviewedAt: '2026-11-26' },
  { keyword: '自研客户端和第三方客户端哪个方便', primaryKeyword: '自研客户端vs第三方订阅', secondaryKeywords: ['专属客户端限制', '开放Clash订阅好处'], longTailQuestions: ['自研专属客户端机场和开放第三方 Clash 订阅哪个更好？'], searchIntent: 'Comparison', audience: '纠结上手门槛与未来扩展的购买者', contentType: '比较文章', parentPillar: '/clients/', parentTopic: '/clients/', parentCluster: '客户端生态路线抉择', targetUrl: '/clients/windows/dedicated-app-vs-third-party-clients/', articleTitle: '机场自研专属客户端 vs 第三方通用客户端：省心程度、安全性与软路由自由度对比', contentOutline: ['5 家纯专属与 2026-10 转型实况', '双支持模式（光速云/梯子云）优点'], existingUrl: null, relatedArticles: ['/clients/clash-verge-rev/import-subscription-and-tun/'], relatedBrands: ['guangsuyun', 'feimao', 'wuyou', 'yinxingren', 'tiziyun'], conversionIntent: '按自身设备锁定购买兼容品牌', contentPriority: 'P1', contentStatus: 'published', sourceRequirements: '31 家品牌 thirdPartyClientSupport 分布', lastReviewedAt: '2026-11-26' },
  { keyword: 'FlClash和Clash Verge区别', primaryKeyword: 'FlClash与Clash Verge对比', secondaryKeywords: ['FlClash怎么样', '桌面开源客户端对比'], longTailQuestions: ['FlClash 与 Clash Verge Rev 两款开源客户端有哪些核心差异？'], searchIntent: 'Comparison', audience: '桌面端及安卓同系切换用户', contentType: '比较文章', parentPillar: '/clients/', parentTopic: '/clients/flclash/', parentCluster: '桌面 Mihomo 客户端选型', targetUrl: '/clients/flclash/flclash-vs-clash-verge-rev/', articleTitle: 'FlClash 与 Clash Verge Rev 横向对比：跨五端 UI 一致性 vs 覆写增强能力', contentOutline: ['UI 框架（Flutter vs Tauri）区别', '规则覆写与跨移动协同差异'], existingUrl: null, relatedArticles: ['/clients/clash-verge-rev/import-subscription-and-tun/'], relatedBrands: [], conversionIntent: '开源客户端选型', contentPriority: 'P1', contentStatus: 'published', sourceRequirements: 'data/clients/clients.ts 官方开源仓库档案', lastReviewedAt: '2026-11-26' },
  { keyword: 'Mihomo和Clash有什么关系', primaryKeyword: 'Mihomo和Clash关系', secondaryKeywords: ['Clash Meta内核演化', 'Clash删库后续'], longTailQuestions: ['为什么现在开源客户端都改用 Mihomo 内核而不直接叫 Clash？'], searchIntent: 'Informational', audience: '了解历史命名演进的新旧用户', contentType: '知识文章', parentPillar: '/clients/', parentTopic: '/clients/mihomo/', parentCluster: '核心架构演进科普', targetUrl: '/clients/mihomo/mihomo-and-clash-history/', articleTitle: 'Mihomo 和原版 Clash 有什么关系？从停更归档到当代生态的内核演化梳理', contentOutline: ['原版 Clash 历史归档事实', 'Mihomo 对 VLESS Reality 与 Hysteria2 扩充'], existingUrl: null, relatedArticles: ['/clients/clash-verge-rev/import-subscription-and-tun/'], relatedBrands: [], conversionIntent: '科普消除旧名仿冒混淆', contentPriority: 'P1', contentStatus: 'published', sourceRequirements: 'data/clients/clients.ts', lastReviewedAt: '2026-11-26' },
  { keyword: 'Claude连接失败怎么排查', primaryKeyword: 'Claude机场连接失败排查', secondaryKeywords: ['Claude账号封号风险', 'Claude节点推荐规则'], longTailQuestions: ['为什么同一个节点 ChatGPT 正常但 Claude 立刻报错或封号？'], searchIntent: 'Troubleshooting', audience: 'Anthropic Claude 订阅付费用户', contentType: '排障文章', parentPillar: '/services/', parentTopic: '/services/claude/', parentCluster: 'Claude 风控自保与分流', targetUrl: '/services/claude/connection-failed-and-anti-ban/', articleTitle: 'Claude 连接失败与防封排查指南：从禁止自动测速切线到无痕会话固化', contentOutline: ['禁用 url-test 自动切区', '全库 Claude 数据现状（目前仅 Vendor / 视节点而定）'], existingUrl: null, relatedArticles: ['/services/chatgpt/region-not-supported-fix/'], relatedBrands: ['ermao', 'sogo', 'yinxingren', 'sujie', 'kexin'], conversionIntent: '明确数据尚缺与实操避险动作', contentPriority: 'P1', contentStatus: 'published', sourceRequirements: '需补测批量 Claude 自动化截图，目前仅基于 Vendor 规则与网络原理', lastReviewedAt: '2026-11-26' },
  { keyword: 'Gemini出现Something went wrong怎么办', primaryKeyword: 'Gemini报错Something went wrong', secondaryKeywords: ['Gemini节点地区限制', 'Gemini支持新加坡马来西亚吗'], longTailQuestions: ['Google Gemini 提示 Something went wrong 或地区不可用怎么改节点？'], searchIntent: 'Troubleshooting', audience: '使用 Gemini 网页及 API 的科研开发者', contentType: '排障文章', parentPillar: '/services/', parentTopic: '/services/gemini/', parentCluster: 'Gemini 地区解锁调优', targetUrl: '/services/gemini/something-went-wrong-fix/', articleTitle: 'Gemini 出现 Something went wrong 怎么办？结合 62 节点实测锁定新加坡/美西节点', contentOutline: ['香港节点受限现状', '引用光速云 62 节点实测日/美红标与新加坡/大马绿灯'], existingUrl: null, relatedArticles: ['/services/chatgpt/region-not-supported-fix/'], relatedBrands: ['guangsuyun', 'ermao'], conversionIntent: '指导按地区实测图切换策略组', contentPriority: 'P1', contentStatus: 'published', sourceRequirements: '光速云 62 节点 MiaoKo 图实测结果', lastReviewedAt: '2026-11-26' },
  { keyword: '手机VPN为什么会自动断开', primaryKeyword: '手机VPN自动断开原因', secondaryKeywords: ['Android代理锁屏断网', 'iOS后台杀进程'], longTailQuestions: ['Android 和 iPhone 手机锁屏后 VPN/代理经常自动断开怎么设置？'], searchIntent: 'Troubleshooting', audience: '移动端长期挂后台用户', contentType: '排障文章', parentPillar: '/vpn/', parentTopic: '/vpn/mobile-desktop-vpn/', parentCluster: '移动端保活设置', targetUrl: '/vpn/mobile-desktop-vpn/mobile-auto-disconnect-fix/', articleTitle: '手机代理与 VPN 熄屏后频繁自动断开？Android 电池白名单与 iOS 内存策略设置', contentOutline: ['Android Doze 与国产 ROM 后台杀软', 'iOS NEPacketTunnelProvider 内存限制（避免大体积规则）'], existingUrl: null, relatedArticles: ['/clients/shadowrocket/iphone-setup-and-timeout/'], relatedBrands: [], conversionIntent: '纯设备设置排障', contentPriority: 'P1', contentStatus: 'published', sourceRequirements: 'OS 网络守护机制', lastReviewedAt: '2026-11-26' },
  { keyword: '香港节点和日本节点怎么选', primaryKeyword: '香港节点vs日本节点', secondaryKeywords: ['香港和日本哪个延迟低', '10-19亚太实测对比'], longTailQuestions: ['日常浏览、看视频和用 AI 时，香港节点和日本节点应该选哪个？'], searchIntent: 'Comparison', audience: '纠结地区落地的桌面和移动用户', contentType: '比较文章', parentPillar: '/network/', parentTopic: '/network/hong-kong/', parentCluster: '亚太主力落地区域分工', targetUrl: '/network/hong-kong/hk-vs-jp-routing-guide/', articleTitle: '香港节点与日本节点怎么选？延迟差值（22ms vs 55ms）与 AI 解锁兼容性对比', contentOutline: ['物理延迟差（港 21–27ms vs 日 53–57ms）', 'AI（ChatGPT/Gemini）为何偏向日/新而不是香港'], existingUrl: null, relatedArticles: ['/network/peak-hours/isp-routing-latency-gap/', '/services/chatgpt/region-not-supported-fix/'], relatedBrands: ['guangsuyun', 'wuyou', 'xingdaomeng', 'feimao'], conversionIntent: '明确按用途分流而非死守单个国家', contentPriority: 'P1', contentStatus: 'published', sourceRequirements: '10-19 五区表 + 07-18/08-11/MiaoKo 多图数据', lastReviewedAt: '2026-11-26' },
  // ================= Planned Needs-Data Queue (Not Yet Published Markdown -> Excluded from Sitemap!) =================
  { keyword: '11家未测试新品牌首轮统一测速建档', primaryKeyword: '未测试机场首轮实测补齐', secondaryKeywords: ['Not Tested机场实测队列', '2026新机场补测'], longTailQuestions: ['目前标记为 Not Tested 的 11 家机场何时会有实测速率截图？'], searchIntent: 'Informational', audience: '关注待测品牌透明进度的访客', contentType: '知识文章', parentPillar: '/recommend/', parentTopic: '/recommend/ranking/', parentCluster: '实验室补测公开计划', targetUrl: '/recommend/ranking/pending-brands-audit-queue/', articleTitle: '待核实机场（Not Tested 组）补测标准与当前数据缺口跟踪清单', contentOutline: ['现有 11 家未测或部分缺失品牌明细', '统一测试环境采图标准'], existingUrl: null, relatedArticles: ['/recommend/ranking/airport-selection-metrics/'], relatedBrands: ['dalaoyun', 'yinxingren', 'shandianshu', 'yunjiexian', 'liulianyun', 'shenxing', 'huanqiuti', 'tiziyun', 'langwang', 'edgenova'], conversionIntent: '透明说明信息边界', contentPriority: 'P2', contentStatus: 'needs-data', sourceRequirements: '需先完成真实环境测速图采样后才能正式发布正文并入 Sitemap', lastReviewedAt: '2026-11-26' }
];

export const BRAND_COMPARISONS: BrandComparisonRecord[] = [
  {
    slug: 'guangsuyun-vs-feimao',
    url: '/compare/guangsuyun-vs-feimao/',
    title: '光速云与飞猫云深度对比 (2026) - 双端开放生态 vs 极简专属客户端怎么选',
    primaryKeyword: '光速云和飞猫云对比',
    secondaryKeywords: ['光速云 vs 飞猫云', '飞猫云和光速云哪个好', '开放订阅与专属客户端区别'],
    brandA: 'guangsuyun',
    brandB: 'feimao',
    comparisonAngle: '2020老牌开放双模（含7图与147永久包）vs 2023极简专属端（¥84学生版+flycat888）',
    contentPriority: 'P0',
    contentStatus: 'published',
    lastReviewedAt: '2026-11-26'
  },
  {
    slug: 'guangsuyun-vs-ermao',
    url: '/compare/guangsuyun-vs-ermao/',
    title: '光速云与二猫云对比 (2026) - 20–25 元主力月付、节点冗余与 AI 解锁边界比较',
    primaryKeyword: '光速云和二猫云对比',
    secondaryKeywords: ['光速云 vs 二猫云', '二猫云和光速云哪个稳', '四猫系列与光速云比价'],
    brandA: 'guangsuyun',
    brandB: 'ermao',
    comparisonAngle: '大流量边际成本（光速云 ¥0.12–0.15/G vs 二猫黑猫 ¥0.19/G）、新加坡冲突与三网实测对比',
    contentPriority: 'P0',
    contentStatus: 'published',
    lastReviewedAt: '2026-11-26'
  },
  {
    slug: 'guangsuyun-vs-xingdaomeng',
    url: '/compare/guangsuyun-vs-xingdaomeng/',
    title: '光速云与星岛梦对比 (2026) - 全站唯二 2020 老牌 IEPL 与永久不限时包实测拆解',
    primaryKeyword: '光速云和星岛梦对比',
    secondaryKeywords: ['光速云 vs 星岛梦', '2020老牌机场对比', '147永久套餐与1TB永久包区别'],
    brandA: 'guangsuyun',
    brandB: 'xingdaomeng',
    comparisonAngle: '同为 2020 年起步老牌：1x 倍率不限设备、永久包 ¥0.60/GB、客户端订阅确定性与实测证据对比',
    contentPriority: 'P0',
    contentStatus: 'published',
    lastReviewedAt: '2026-11-26'
  },
  {
    slug: 'feimao-vs-xingdaomeng',
    url: '/compare/feimao-vs-xingdaomeng/',
    title: '飞猫云与星岛梦对比 (2026) - 零配置专属客户端 vs 2020 老牌 1 倍率家庭共享',
    primaryKeyword: '飞猫云和星岛梦对比',
    secondaryKeywords: ['飞猫云 vs 星岛梦', '新手选飞猫云还是星岛梦', '学生版与96元年付对比'],
    brandA: 'feimao',
    brandB: 'xingdaomeng',
    comparisonAngle: '入门年付（¥84 vs ¥96）、月付同价（¥25/150GB）在客户端自由度与 08-11 实测时段差异',
    contentPriority: 'P1',
    contentStatus: 'published',
    lastReviewedAt: '2026-11-26'
  },
  {
    slug: 'wuyou-vs-feimao',
    url: '/compare/wuyou-vs-feimao/',
    title: '无忧链接与飞猫云对比 (2026) - 两款专属客户端机场与 07-18 晚高峰 vs 08-11 早间测试分析',
    primaryKeyword: '无忧链接和飞猫云对比',
    secondaryKeywords: ['无忧链接 vs 飞猫云', '专属客户端机场对比', '晚高峰50节点测试'],
    brandA: 'wuyou',
    brandB: 'feimao',
    comparisonAngle: '均定位纯专属端模式：2025新秀晚高峰 9Gbps 50节点双图实证 vs 2023学生价专属老手',
    contentPriority: 'P0',
    contentStatus: 'published',
    lastReviewedAt: '2026-11-26'
  },
  {
    slug: 'yifan-vs-weitu',
    url: '/compare/yifan-vs-weitu/',
    title: '一翻云与唯兔云对比 (2026) - 20 元档 150GB 月付主力、三协议支持与不限时包较量',
    primaryKeyword: '一翻云和唯兔云对比',
    secondaryKeywords: ['一翻云 vs 唯兔云', '20元月付150GB对比', 'IPLC与IEPL20元套餐'],
    brandA: 'yifan',
    brandB: 'weitu',
    comparisonAngle: '19.9 元/150GB vs 20 元/150GB 贴身博弈：三协议开放订阅明确度 vs 2023 IPLC 老资质',
    contentPriority: 'P1',
    contentStatus: 'published',
    lastReviewedAt: '2026-11-26'
  }
];
