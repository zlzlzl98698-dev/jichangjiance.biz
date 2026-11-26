export type DataStatus =
  | 'measured'
  | 'vendor'
  | 'historical'
  | 'partial'
  | 'unavailable'
  | 'not-tested'
  | 'unverified';

export type ReviewStatus = 'approved' | 'review-required';

export interface BrandPlan {
  name: string;
  billingCycle: '月付' | '季付' | '半年付' | '年付' | '两年付' | '三年付' | '一次性付费';
  priceCny: number;
  trafficGb: number | null;
  trafficNote?: string;
  trafficPeriod: '每月' | '一次性' | '待核实';
  monthlyEquivalentCny?: number | null;
  pricePerGbCny?: number | null;
  discountNote?: string;
  lineRestriction?: string;
  deviceLimit?: string;
  sourceRef: string;
  dataStatus: DataStatus;
}

export interface LatencySnapshot {
  region: string;
  latencyMs: number | null;
  downloadMbps: number | null;
  unitNote?: string;
  testDate: string;
  condition: string;
  dataStatus: DataStatus;
}

export interface ServiceCompatibility {
  service:
    | 'ChatGPT'
    | 'Claude'
    | 'Gemini'
    | 'Netflix'
    | 'Disney+'
    | 'YouTube'
    | 'TikTok'
    | 'Spotify'
    | 'HBO Max';
  status: 'measured-supported' | 'vendor-supported' | 'partial' | 'failed' | 'not-tested' | 'unverified';
  label: string;
  note?: string;
}

export interface DataConflict {
  field: string;
  values: Array<{ value: string; source: string; date?: string }>;
  resolutionNote: string;
}

export interface EvidenceSource {
  title: string;
  sourceType: 'measured' | 'vendor' | 'historical' | 'commercial' | 'editorial';
  reference: string;
  date?: string;
  note?: string;
}

export interface BrandEntity {
  brandId: string;
  name: string;
  aliases: string[];
  slug: string;
  logo: string;
  accentColor: string;
  foundedYear: number | null;
  officialWebsite: string;
  affiliateUrl: string;
  affiliateUrlNote?: string;
  couponCode: string | null;
  couponDiscount?: string | null;
  couponRestrictions: string;
  promotionPriority: number;
  isPrimaryPromotion?: boolean;
  isTailPlacement?: boolean;
  positioning: string;
  summary: string;
  protocols: string[];
  lineTypes: string[];
  nodeRegions: string[];
  nodeCount: number | null;
  nodeCountNote?: string;
  plans: BrandPlan[];
  billingCycles: string[];
  supportedPlatforms: string[];
  dedicatedClient: 'yes' | 'no' | 'hybrid' | 'unverified';
  thirdPartyClientSupport: 'supported' | 'not-supported' | 'unverified';
  clientModeNote: string;
  trafficMultiplier: string;
  deviceLimit: string;
  paymentMethods: string[];
  refundPolicy: string;
  advertisedBandwidth: string;
  measuredBandwidth: string;
  latencyRecords: LatencySnapshot[];
  packetLossRecords: string;
  jitterRecords: string;
  speedTests: string[];
  serviceAvailability: ServiceCompatibility[];
  testEnvironment: string;
  testHistory: string[];
  riskRecords: string[];
  advantages: string[];
  limitations: string[];
  suitableFor: string[];
  unsuitableFor: string[];
  conflicts: DataConflict[];
  missingFields: string[];
  evidenceSources: EvidenceSource[];
  dataStatus: DataStatus;
  verifiedAt: string;
  updatedAt: string;
  relatedBrands: string[];
  relatedDocuments: string[];
}

export interface TestRecord {
  testId: string;
  brandId: string;
  brandName: string;
  nodeRegion: string;
  nodeAlias: string;
  testDate: string;
  testTime: string;
  timezone: string;
  testLocation: string;
  networkProvider: string;
  clientName: string;
  clientVersion: string;
  testTool: string;
  testTarget: string;
  connectionType: string;
  advertisedLineType: string;
  sampleCount: number | null;
  latencyMs: number | null;
  latencyP50: number | null;
  latencyP95: number | null;
  jitterMs: number | null;
  packetLossPercent: number | null;
  downloadMbps: number | null;
  uploadMbps: number | null;
  availabilityPercent: number | null;
  serviceStatus: string;
  evidenceImage: string | null;
  evidenceAlt?: string;
  sourceType: 'measured' | 'historical' | 'vendor';
  sourceReference: string;
  dataStatus: DataStatus;
  reviewStatus: ReviewStatus;
  limitations: string[];
  highlights: string[];
}

export interface ClientSoftware {
  clientId: string;
  name: string;
  slug: string;
  category: '第三方通用客户端' | '代理内核' | '路由器管理插件' | '机场专属客户端模式';
  platforms: Array<'Windows' | 'macOS' | 'Android' | 'iOS' | 'Linux' | 'OpenWrt'>;
  cores: string[];
  protocols: string[];
  officialSource: string;
  officialUrl: string;
  licenseOrPricing: string;
  maintenanceStatus: 'active' | 'caution-limited' | 'archive-or-verify' | 'vendor-managed';
  maintenanceNote: string;
  features: string[];
  testingCapabilities: string[];
  securityNotes: string[];
  docPath: string;
  verifiedAt: string;
}

export type SearchIntent =
  | '技术知识型'
  | '检测工具型'
  | '故障解决型'
  | '品牌查询型'
  | '性能比较型'
  | '价格决策型'
  | '注册转化型';

export interface KeywordRecord {
  keyword: string;
  parentKeyword: string;
  topic: string;
  entity: string;
  searchIntent: SearchIntent;
  funnelStage: 'TOFU' | 'MOFU' | 'BOFU';
  source: string;
  searchVolume: number | null;
  impressions: number | null;
  clicks: number | null;
  ctr: number | null;
  position: number | null;
  assignedUrl: string;
  contentStatus: 'published' | 'queued' | 'needs-update';
  priority: 'P0' | 'P1' | 'P2';
  lastUpdatedAt: string;
}

export interface RiskCase {
  riskId: string;
  title: string;
  category: '跑路与失联' | '订阅安全' | '免费风险' | '退款纠纷' | '线路虚标' | '客户端仿冒';
  evidenceLevel: 'confirmed-pattern' | 'vendor-disclosure' | 'project-warning' | 'user-report';
  summary: string;
  verificationCriteria: string[];
  mitigationSteps: string[];
  relatedPath: string;
}
