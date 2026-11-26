<script setup lang="ts">
import { computed, ref } from 'vue';
import { BRANDS, getBrandStats, getLowestMonthlyEquivalent } from '../../../../data/brands';
import { TEST_RECORDS } from '../../../../data/tests/tests';
import { CLIENTS } from '../../../../data/clients/clients';
import { RISK_CASES } from '../../../../data/risks/risks';
import BrandCard from './BrandCard.vue';
import ComparisonTable from './ComparisonTable.vue';
import ServiceAvailabilityMatrix from './ServiceAvailabilityMatrix.vue';
import AffiliateDisclosure from './AffiliateDisclosure.vue';

const stats = getBrandStats();
const quickQuery = ref('');

const quickMatches = computed(() => {
  const q = quickQuery.value.trim().toLowerCase();
  if (!q) return [];
  return BRANDS.filter((b) =>
    [b.name, ...b.aliases, b.slug].join(' ').toLowerCase().includes(q)
  ).slice(0, 6);
});

const featuredEvidenceBrands = computed(() =>
  BRANDS.filter((b) => b.dataStatus === 'measured').slice(0, 4)
);

const topPromoBrands = computed(() => BRANDS.slice(0, 4));
const latestReports = computed(() => TEST_RECORDS.filter((t) => t.evidenceImage).slice(0, 6));

const pillars = [
  { name: '机场推荐', href: '/recommend/', desc: '场景化选型、稳定/高速/新手机场分组依据' },
  { name: '价格与套餐', href: '/pricing/', desc: '月付/年付/不限时对比与每 GB 真实成本' },
  { name: '机场品牌库', href: '/brands/', desc: `${stats.totalBrands} 家去重品牌独立深度档案` },
  { name: 'VPN 与加速器', href: '/vpn/', desc: 'VPN 与代理协议差异、安全评估与游戏加速' },
  { name: '客户端软件', href: '/clients/', desc: `六大操作系统与 ${CLIENTS.length} 款客户端/内核指南` },
  { name: 'AI 与流媒体', href: '/services/', desc: 'ChatGPT / Claude / Gemini / Netflix 解锁矩阵' },
  { name: '线路与节点', href: '/network/', desc: 'IEPL / IPLC / BGP 与港日新台美节点性能' },
  { name: '使用教程', href: '/guides/', desc: '订阅导入、Clash 分流、TUN 模式与测速工具' },
  { name: '故障排查', href: '/troubleshooting/', desc: '节点超时、订阅失败、DNS 污染与降速诊断' },
  { name: '风险与替代', href: '/risk/', desc: '跑路判定标准、免费风险、退款边界与替代方案' }
];
</script>

<template>
  <div class="jc-home">
    <!-- 2. Hero：机场检测品牌定位、检测方法入口、品牌查询入口 -->
    <section class="jc-hero">
      <div class="jc-hero-badge">AIRPORT NETWORK TESTING LAB · JICHANGJIANCE.BIZ</div>
      <h1>机场检测：网络性能检测实验室、测试数据库与深度品牌评测</h1>
      <p class="jc-hero-lead">
        拒绝将商家宣传参数直接等同于实测结果。本站围绕 <strong>节点延迟、下载吞吐、丢包抖动、线路真实性、IP 质量与 AI/流媒体兼容性</strong> 建立可追溯证据档案，区分 <code>Measured Data</code>、<code>Vendor Data</code> 与 <code>Historical Data</code>。
      </p>

      <div class="jc-hero-actions">
        <a href="/lab/" class="jc-btn-primary">进入检测中心 (/lab/)</a>
        <a href="/brands/" class="jc-btn-secondary">浏览 31 家品牌数据库</a>
        <a href="/brands/guangsuyun/" class="jc-btn-secondary">光速云专项评测档案</a>
        <a href="/lab/methodology/" class="jc-btn-secondary">查看测试方法标准</a>
      </div>

      <!-- 品牌快捷查询入口 -->
      <div class="jc-hero-lookup">
        <label for="jc-home-brand-lookup">快速查询品牌档案（支持中文名 / 拼音 / 别名）：</label>
        <input
          id="jc-home-brand-lookup"
          v-model="quickQuery"
          type="search"
          placeholder="输入品牌名，如：光速云、无忧链接、Firefly、一翻云、EdgeNova..."
        />
        <div v-if="quickMatches.length" class="jc-lookup-results">
          <a v-for="m in quickMatches" :key="m.brandId" :href="`/brands/${m.slug}/`" class="jc-lookup-item">
            <strong>{{ m.name }}</strong>
            <span class="jc-mono">{{ getLowestMonthlyEquivalent(m) ? `折算 ¥${getLowestMonthlyEquivalent(m)}/月起` : '价格待核实' }}</span>
            <span class="jc-badge" :class="`jc-badge--${m.dataStatus === 'not-tested' ? 'not-tested' : m.dataStatus}`">{{ m.dataStatus }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 十大一级专题与实验室静态可爬入口 -->
    <section class="jc-home-section">
      <h2>十大核心专题与技术文档体系</h2>
      <div class="jc-pillar-grid">
        <a v-for="p in pillars" :key="p.href" :href="p.href" class="jc-card jc-pillar-card">
          <strong>{{ p.name }} →</strong>
          <span>{{ p.desc }}</span>
        </a>
      </div>
    </section>

    <!-- 3. 检测数据总览（全部由真实数据动态统计，绝不伪造实时监控计数器） -->
    <section class="jc-home-section">
      <h2>实验室收录与资料状态总览</h2>
      <div class="jc-kpi-grid">
        <div class="jc-kpi-card">
          <span class="jc-kpi-val jc-mono">{{ stats.totalBrands }}</span>
          <span class="jc-kpi-label">去重品牌实体（另归档快狸纯图）</span>
        </div>
        <div class="jc-kpi-card">
          <span class="jc-kpi-val jc-mono">{{ TEST_RECORDS.length }}</span>
          <span class="jc-kpi-label">已入库测试记录（含 2026-08-11 / 07-18 / 10-19）</span>
        </div>
        <div class="jc-kpi-card">
          <span class="jc-kpi-val jc-mono">{{ stats.measuredCount }}</span>
          <span class="jc-kpi-label">具备原始截图实测的品牌数</span>
        </div>
        <div class="jc-kpi-card">
          <span class="jc-kpi-val jc-mono">{{ stats.totalPlans }}</span>
          <span class="jc-kpi-label">已解析套餐价格与周期条目</span>
        </div>
        <div class="jc-kpi-card">
          <span class="jc-kpi-val jc-mono">{{ CLIENTS.length }}</span>
          <span class="jc-kpi-label">已核实代理客户端与内核档案</span>
        </div>
      </div>
    </section>

    <!-- 4. 检测中心入口 -->
    <section class="jc-home-section">
      <h2>检测中心：六大网络诊断与分析模块</h2>
      <div class="jc-lab-grid">
        <a href="/lab/latency/" class="jc-card jc-lab-tile"><strong>延迟检测 (Latency)</strong><span>区分 ICMP Ping、TCP RTT 与 HTTPS 体感延迟</span></a>
        <a href="/lab/speedtest/" class="jc-card jc-lab-tile"><strong>下载测速 (Speedtest)</strong><span>单线程 vs 多线程、Mbps 与 MB/s 换算规范</span></a>
        <a href="/lab/packet-loss/" class="jc-card jc-lab-tile"><strong>丢包率与抖动</strong><span>0B 超时异常识别与连续抖动采样方法</span></a>
        <a href="/lab/dns/" class="jc-card jc-lab-tile"><strong>DNS 泄漏与污染</strong><span>Fake-IP / Redir-Host 机制与本地解析排查</span></a>
        <a href="/lab/ip-quality/" class="jc-card jc-lab-tile"><strong>IP 质量与风控</strong><span>原生住宅 IP vs 机房商宽 IP 对 AI 的影响</span></a>
        <a href="/lab/line-verification/" class="jc-card jc-lab-tile"><strong>线路真实性核查</strong><span>IEPL / IPLC / BGP 中转与直连路径边界</span></a>
      </div>
    </section>

    <!-- 5. 最新检测报告 -->
    <section class="jc-home-section">
      <h2>归档测速报告与原始截图索引</h2>
      <div class="jc-report-grid">
        <article v-for="r in latestReports" :key="r.testId" class="jc-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong>{{ r.brandName }}</strong>
            <span class="jc-badge jc-badge--measured">Measured Data</span>
          </div>
          <p class="jc-mono" style="font-size:12px;color:var(--vp-c-text-3);margin:6px 0;">
            {{ r.testDate }} {{ r.testTime }} · {{ r.connectionType }} · {{ r.clientName }}
          </p>
          <p style="font-size:13px;color:var(--vp-c-text-2);margin:0 0 10px;">{{ r.serviceStatus }}</p>
          <a :href="`/brands/${r.brandId}/`">查看完整品牌评测与原图 →</a>
        </article>
      </div>
    </section>

    <!-- 6. 品牌性能数据表 -->
    <section class="jc-home-section">
      <h2>品牌性能与价格横向对比工作台</h2>
      <ComparisonTable region="香港" />
    </section>

    <!-- 7. 首要商业推广品牌：光速云专项入口 + 商业梯队 -->
    <section class="jc-home-section">
      <h2>重点推广品牌与商业合作披露</h2>
      <p style="font-size:14px;color:var(--vp-c-text-2);">
        光速云为本站指定首要商业推广品牌（2020 年运营，VLESS + IEPL/IPLC 架构）。商业展示优先顺序独立于客观测速排名，本站对所有品牌采用同等数据审计标准。
      </p>
      <AffiliateDisclosure brandSlug="guangsuyun" buttonLabel="访问光速云官方入口" />
      <div class="jc-brand-4grid">
        <BrandCard v-for="b in topPromoBrands" :key="b.brandId" :brand="b" />
      </div>
    </section>

    <!-- 8. 节点地区专题 & 10. 六大操作系统客户端 -->
    <section class="jc-home-section jc-two-col">
      <div class="jc-card">
        <h3>节点地区与线路专题</h3>
        <ul>
          <li><a href="/network/hong-kong/">香港节点延迟与速度对比</a>（2026-10-19 历史记录区间 21ms–27ms）</li>
          <li><a href="/network/japan-singapore/">日本与新加坡节点表现</a>（AI 解锁与跨境电商常用落地）</li>
          <li><a href="/network/taiwan-us/">台湾与美国节点分析</a>（跨洋延迟、流媒体识别与单线程降速）</li>
          <li><a href="/network/peak-hours/">晚高峰（20:00–23:00 CST）稳定性检测专题</a></li>
          <li><a href="/network/iepl-vs-iplc/">IEPL 与 IPLC 专线技术差异与倍率解读</a></li>
        </ul>
      </div>
      <div class="jc-card">
        <h3>六大操作系统代理客户端文档</h3>
        <ul>
          <li><a href="/clients/windows/">Windows 客户端</a>（Clash Verge Rev / v2rayN / FlClash / Karing）</li>
          <li><a href="/clients/macos/">macOS 客户端</a>（区分 Intel 与 Apple Silicon 安装架构）</li>
          <li><a href="/clients/android/">Android 客户端</a>（v2rayNG / CMFA / Hiddify / NekoBox 风险警示）</li>
          <li><a href="/clients/ios/">iOS / iPadOS 客户端</a>（Shadowrocket / Stash / Surge / Quantumult X）</li>
          <li><a href="/clients/linux/">Linux 与 OpenWrt 软路由</a>（DEB/RPM/AppImage、v2rayA、OpenClash、PassWall2、Nikki）</li>
        </ul>
      </div>
    </section>

    <!-- 9. AI 与流媒体服务可用性矩阵 -->
    <section class="jc-home-section">
      <h2>AI 与主流流媒体可用性矩阵</h2>
      <ServiceAvailabilityMatrix mode="matrix" />
    </section>

    <!-- 11-14. 故障诊断 / 热门文档 / 价格比较 / 风险安全 -->
    <section class="jc-home-section jc-two-col">
      <div class="jc-card">
        <h3>常见故障诊断与技术文档</h3>
        <ul>
          <li><a href="/troubleshooting/node-timeout/">全部节点超时怎么办？系统时钟、内核与订阅排查顺序</a></li>
          <li><a href="/troubleshooting/subscription-failed/">订阅更新失败与 YAML 解析错误排查</a></li>
          <li><a href="/troubleshooting/service-blocked/">ChatGPT / Gemini 提示不可用与 YouTube 送中诊断</a></li>
          <li><a href="/guides/tun-mode/">TUN 模式与系统代理的区别及 DNS 劫持处理</a></li>
          <li><a href="/guides/network-testing-tools/">如何正确记录 Speedtest、Ping 与丢包测试日志</a></li>
        </ul>
      </div>
      <div class="jc-card">
        <h3>价格决策与风险防控知识</h3>
        <ul>
          <li><a href="/pricing/cheap-airports/">5.6 元–9 元年付折算 vs 18–25 元月付机场对比</a></li>
          <li><a href="/pricing/one-yuan-airports/">一元机场与一分机场的真实成本与拥堵风险</a></li>
          <li><a href="/pricing/unlimited-traffic/">一次性不限时流量包汇总与适用人群</a></li>
          <li><a href="/risk/exit-scam/">机场跑路判定边界：单次超时不等同于跑路</a></li>
          <li><a href="/risk/subscription-security/">仅专属客户端 vs 第三方订阅与下载防伪指南</a></li>
        </ul>
      </div>
    </section>

    <!-- 15-16. 更新记录与常见问题 -->
    <section class="jc-home-section">
      <h2>平台数据更新说明与常见问题</h2>
      <div class="jc-card">
        <p><strong>最近批量审计更新（2026-11-25）：</strong>完成 31 家独立品牌档案建设（含 Firefly 与 Firefly 萤火虫去重合并、光速云七档套餐与 5 张 MiaoKo 图归档、2026-08-11 批次 16 张测速 PNG 与快狸附加归档说明、22 款客户端维护状态核查及 Apache 静态部署配置）。</p>
        <details class="jc-faq-item">
          <summary>机场检测（jichangjiance.biz）如何区分「实测数据」和「品牌宣传」？</summary>
          <p>本站全站数据严格标注 <code>Measured Data</code>（具备 2026-08-11 或 2026-07-18 原始测速截图）、<code>Vendor Data</code>（品牌资料与套餐声明）、<code>Historical Data</code>（如 2026-10-19 地区汇总表）与 <code>Not Tested</code>（缺实测的品牌）。没有任何实测证据时不编造分数或排名。</p>
        </details>
        <details class="jc-faq-item">
          <summary>为什么部分品牌在榜单显示折算 5.6–8.25 元/月，点进去却需要一次性支付 67–99 元？</summary>
          <p>该价格属于「年付方案折算月均成本」（例如光速云轻量版 ¥99/年 ÷ 12 = ¥8.25/月），并非支持单月 ¥8.25 购买。本站价格表中已明确拆分「月付门槛」与「年付折算月均」。</p>
        </details>
        <details class="jc-faq-item">
          <summary>所有机场都能导入 Clash Verge Rev 或 Shadowrocket 吗？</summary>
          <p>不能。例如飞猫云、隐形人、SOGO 云、全球云、闪跃及部分后期调整的品牌（如无忧链接、Firefly、灵猫网络）采用专属客户端登录模式且不提供第三方订阅链接。选购前请务必查看品牌页的「客户端模式」字段。</p>
        </details>
      </div>
    </section>
  </div>
</template>

<style scoped>
.jc-home {
  max-width: 1240px;
  margin: 0 auto;
  padding: 20px 20px 48px;
}
.jc-hero {
  background: linear-gradient(135deg, #0a1428 0%, #10203d 100%);
  color: #f8fafc;
  border: 1px solid #1e293b;
  border-radius: 14px;
  padding: 36px 28px;
  margin-bottom: 32px;
}
.jc-hero-badge {
  display: inline-block;
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: #38bdf8;
  letter-spacing: 0.08em;
  margin-bottom: 10px;
}
.jc-hero h1 {
  margin: 0 0 12px;
  font-size: clamp(24px, 3.4vw, 34px);
  line-height: 1.28;
  color: #ffffff;
}
.jc-hero-lead {
  font-size: 15.5px;
  line-height: 1.7;
  color: #cbd5e1;
  max-width: 860px;
  margin: 0 0 20px;
}
.jc-hero-lead code {
  background: rgba(56, 189, 248, 0.14);
  color: #7dd3fc;
  padding: 1px 6px;
  border-radius: 4px;
}
.jc-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 22px;
}
.jc-hero-lookup {
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 14px;
}
.jc-hero-lookup label {
  display: block;
  font-size: 13px;
  color: #94a3b8;
  margin-bottom: 6px;
}
.jc-hero-lookup input {
  width: 100%;
  padding: 9px 12px;
  border-radius: 7px;
  border: 1px solid #334155;
  background: #0a1222;
  color: #f8fafc;
  font-size: 14px;
}
.jc-lookup-results {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
}
.jc-lookup-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 6px;
  background: #162238;
  color: #f8fafc;
  text-decoration: none;
  font-size: 13.5px;
}
.jc-lookup-item:hover {
  background: #1e293b;
}
.jc-home-section {
  margin-bottom: 34px;
}
.jc-home-section h2 {
  font-size: 21px;
  margin: 0 0 14px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.jc-pillar-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
  gap: 12px;
}
.jc-pillar-card,
.jc-lab-tile {
  display: flex;
  flex-direction: column;
  gap: 5px;
  text-decoration: none !important;
  padding: 14px;
}
.jc-pillar-card strong,
.jc-lab-tile strong {
  color: var(--vp-c-brand-1);
  font-size: 15px;
}
.jc-pillar-card span,
.jc-lab-tile span {
  font-size: 12.5px;
  color: var(--vp-c-text-2);
}
.jc-kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
}
.jc-kpi-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.jc-kpi-val {
  font-size: 26px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}
.jc-kpi-label {
  font-size: 12.5px;
  color: var(--vp-c-text-2);
}
.jc-lab-grid,
.jc-report-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
}
.jc-brand-4grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
  margin-top: 14px;
}
.jc-two-col {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 16px;
}
.jc-two-col h3 {
  margin-top: 0;
  font-size: 17px;
}
.jc-two-col ul {
  margin: 0;
  padding-left: 18px;
  line-height: 1.8;
  font-size: 14px;
}
.jc-faq-item {
  border-top: 1px solid var(--vp-c-divider);
  padding: 10px 0;
}
.jc-faq-item summary {
  font-weight: 600;
  cursor: pointer;
}
.jc-faq-item p {
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
</style>
