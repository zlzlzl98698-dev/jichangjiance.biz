import type { RiskCase } from '../types';

export const RISK_CASES: RiskCase[] = [
  {
    riskId: 'risk-exit-scam-criteria',
    title: '跑路判定与单次节点超时的证据边界',
    category: '跑路与失联',
    evidenceLevel: 'confirmed-pattern',
    summary: '单次节点超时、临时官网域名被屏蔽或测试记录缺失，均不能直接等同于品牌跑路。跑路或停服判断需要多维可追溯证据交叉验证。',
    verificationCriteria: [
      '官方公告渠道（Telegram 频道、工单系统）连续长期停摆且无迁移说明',
      '所有备用域名与订阅入口均返回解析失效或长期超时',
      '多运营商跨地区复测持续不可达，排除本地 DNS 污染或防火墙端口阻断',
      '大量可核实用户的退款/断连工单无人处理'
    ],
    mitigationSteps: [
      '新购服务优先从月付小额套餐开始验证，避免初期大额年付或三年付',
      '保存订单凭证、当前有效订阅链接与官方联系方式，准备至少一家备用机场'
    ],
    relatedPath: '/risk/exit-scam/'
  },
  {
    riskId: 'risk-free-airport',
    title: '免费机场与超低价共享节点的隐私与带宽风险',
    category: '免费风险',
    evidenceLevel: 'confirmed-pattern',
    summary: '无商业收入支撑的免费服务或一元共享节点常面临超卖拥堵、频繁失效、甚至明文流量监听或恶意跳转风险。',
    verificationCriteria: [
      '是否要求关闭 TLS 证书验证（allowInsecure: true）',
      '是否要求安装未经开源审计的专属安装包或根证书',
      '晚高峰带宽与丢包率是否出现系统性不可用'
    ],
    mitigationSteps: [
      '不通过来源不明的免费节点登录网银、工作邮箱或核心账号',
      '优先使用支持 VLESS / Trojan 标准 TLS 校验且协议透明的服务'
    ],
    relatedPath: '/risk/free-airport-risks/'
  },
  {
    riskId: 'risk-fake-client',
    title: '第三方客户端仿冒安装包与山寨 Google Play 应用风险',
    category: '客户端仿冒',
    evidenceLevel: 'project-warning',
    summary: '搜索引擎广告位常见 Clash / v2rayN 仿冒下载站；此外 NekoBox 官方已特别警告 Google Play 上存在已被第三方控制的同名版本。',
    verificationCriteria: [
      '下载域名是否为项目官方 GitHub Releases 或 App Store 正版条目',
      'NekoBox 是否误用了 Google Play 第三方接管版本',
      '安装包数字签名或 SHA256 校验是否匹配官方发布'
    ],
    mitigationSteps: [
      '严格对照本站客户端核实来源，拒绝非官方网盘搬运包',
      '出现可疑弹窗或强制绑定代理权限时立即卸载并更换凭证'
    ],
    relatedPath: '/risk/subscription-security/'
  },
  {
    riskId: 'risk-annual-unlimited',
    title: '年付长周期与永久不限时套餐的资金锁定风险',
    category: '退款纠纷',
    evidenceLevel: 'vendor-disclosure',
    summary: '部分品牌资料明确标注特殊商品/轻量年付不支持退款（如光速云特殊商品不支持退款说明），一次性买断与长周期合约在运营波动时损失更大。',
    verificationCriteria: [
      '核实品牌资料是否声明「特殊商品/年付不支持退款」',
      '对比年付折算月均价与普通月付价差，评估试错成本',
      '品牌开业年份与历史稳定记录是否足够支撑长周期托付'
    ],
    mitigationSteps: [
      '新品牌或缺少连续实测记录的品牌（如 2025 年上线或待核实品牌）先月付观察 1–2 个周期',
      '不将年付折算月均价误解为可按月退订的低月付方案'
    ],
    relatedPath: '/risk/annual-and-unlimited-risks/'
  },
  {
    riskId: 'risk-line-marketing',
    title: 'IEPL / IPLC 专线宣传与出口 IP 归属地的真伪边界',
    category: '线路虚标',
    evidenceLevel: 'confirmed-pattern',
    summary: '出口 IP 归属地（如香港原生 IP）仅说明落地出口，不能证明中间传输一定是 IEPL 或 IPLC 物理专线。同时品牌宣传的 2Gbps 带宽不等于单用户晚高峰实测吞吐。',
    verificationCriteria: [
      '核查单品牌资料中是否存在 IEPL 与 IPLC 描述混用（如光速云、星岛梦等需按套餐区分）',
      '观察晚高峰单线程与多线程 RTT 波动及丢包率表现',
      '避免仅凭宣传页文案将未实测线路标记为「已核实专线」'
    ],
    mitigationSteps: [
      '查看本站《线路检测与真实性分析》方法文档',
      '区分 Vendor Data（品牌宣称）与 Measured Data（实际测试记录）'
    ],
    relatedPath: '/risk/avoid-pitfalls/'
  },
  {
    riskId: 'risk-exclusive-client-lockin',
    title: '仅专属客户端品牌的迁移与生态锁定说明',
    category: '订阅安全',
    evidenceLevel: 'vendor-disclosure',
    summary: '飞猫云、隐形人、SOGO 云、全球云、闪跃及部分 2026 年 10 月后调整为专属客户端的品牌（如无忧链接、Firefly、灵猫网络）不提供第三方订阅链接，需依赖官方 App。',
    verificationCriteria: [
      '是否必须使用专属客户端而无法导入 Clash / Shadowrocket / OpenWrt',
      '多平台场景（如 Linux、软路由、Apple TV）是否受到客户端形态限制'
    ],
    mitigationSteps: [
      '有软路由、多核自定义分流需求的用户应优先核实是否保留第三方订阅支持',
      '在专属客户端环境下同样遵循最小权限原则并关注官方版本更新渠道'
    ],
    relatedPath: '/risk/subscription-security/'
  }
];
