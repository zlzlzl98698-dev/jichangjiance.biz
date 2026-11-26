<script setup lang="ts">
import { computed, ref } from 'vue';
import { BRANDS, getBrandStats, getLowestMonthlyEquivalent } from '../../../../data/brands';
import BrandCard from './BrandCard.vue';

const query = ref('');
const statusFilter = ref<'all' | 'measured' | 'historical' | 'not-tested'>('all');
const clientFilter = ref<'all' | 'supported' | 'not-supported' | 'unverified'>('all');
const protocolFilter = ref<'all' | 'VLESS' | 'Shadowsocks' | 'Trojan' | 'Hysteria'>('all');
const priceFilter = ref<'all' | 'under10' | '10to25' | 'over25'>('all');
const sortBy = ref<'priority' | 'measured-first' | 'price-asc' | 'plans-desc'>('priority');

const stats = getBrandStats();

const filteredBrands = computed(() => {
  const q = query.value.trim().toLowerCase();
  const list = BRANDS.filter((b) => {
    if (q) {
      const hay = [b.name, ...b.aliases, b.slug, b.positioning, ...b.lineTypes, ...b.protocols]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (statusFilter.value !== 'all') {
      if (statusFilter.value === 'not-tested') {
        if (b.dataStatus !== 'not-tested' && b.dataStatus !== 'partial') return false;
      } else if (b.dataStatus !== statusFilter.value) {
        return false;
      }
    }
    if (clientFilter.value !== 'all' && b.thirdPartyClientSupport !== clientFilter.value) {
      return false;
    }
    if (protocolFilter.value !== 'all') {
      const protoStr = b.protocols.join(' ').toLowerCase();
      if (!protoStr.includes(protocolFilter.value.toLowerCase())) return false;
    }
    if (priceFilter.value !== 'all') {
      const eq = getLowestMonthlyEquivalent(b);
      if (eq === null) return false;
      if (priceFilter.value === 'under10' && eq >= 10) return false;
      if (priceFilter.value === '10to25' && (eq < 10 || eq > 25)) return false;
      if (priceFilter.value === 'over25' && eq <= 25) return false;
    }
    return true;
  });

  return [...list].sort((a, b) => {
    if (sortBy.value === 'priority') return a.promotionPriority - b.promotionPriority;
    if (sortBy.value === 'measured-first') {
      const score = (s: string) => (s === 'measured' ? 0 : s === 'partial' ? 1 : s === 'historical' ? 2 : 3);
      return score(a.dataStatus) - score(b.dataStatus) || a.promotionPriority - b.promotionPriority;
    }
    if (sortBy.value === 'price-asc') {
      const pa = getLowestMonthlyEquivalent(a) ?? 9999;
      const pb = getLowestMonthlyEquivalent(b) ?? 9999;
      return pa - pb;
    }
    return b.plans.length - a.plans.length;
  });
});

function resetFilters() {
  query.value = '';
  statusFilter.value = 'all';
  clientFilter.value = 'all';
  protocolFilter.value = 'all';
  priceFilter.value = 'all';
  sortBy.value = 'priority';
}
</script>

<template>
  <section class="jc-directory">
    <div class="jc-dir-stats">
      <div class="jc-stat-pill">收录实体：<strong class="jc-mono">{{ stats.totalBrands }}</strong> 家</div>
      <div class="jc-stat-pill">含实测截图：<strong class="jc-mono">{{ stats.measuredCount }}</strong> 家</div>
      <div class="jc-stat-pill">仅历史数据：<strong class="jc-mono">{{ stats.historicalOnlyCount }}</strong> 家</div>
      <div class="jc-stat-pill">待测试/补齐：<strong class="jc-mono">{{ stats.notTestedCount }}</strong> 家</div>
      <div class="jc-stat-pill">收录套餐：<strong class="jc-mono">{{ stats.totalPlans }}</strong> 档</div>
    </div>

    <div class="jc-dir-controls">
      <div class="jc-control-group jc-control-search">
        <label for="jc-brand-search">搜索品牌 / 别名 / 协议</label>
        <input
          id="jc-brand-search"
          v-model="query"
          type="search"
          placeholder="例如：光速云、VLESS、IEPL、EdgeNova..."
        />
      </div>

      <div class="jc-control-group">
        <label for="jc-status-filter">证据状态</label>
        <select id="jc-status-filter" v-model="statusFilter">
          <option value="all">全部状态</option>
          <option value="measured">Measured（有实测图）</option>
          <option value="historical">Historical（历史数据）</option>
          <option value="not-tested">Not Tested / 待补充</option>
        </select>
      </div>

      <div class="jc-control-group">
        <label for="jc-client-filter">客户端订阅</label>
        <select id="jc-client-filter" v-model="clientFilter">
          <option value="all">不限客户端模式</option>
          <option value="supported">支持第三方订阅</option>
          <option value="not-supported">仅专属客户端</option>
          <option value="unverified">待核实</option>
        </select>
      </div>

      <div class="jc-control-group">
        <label for="jc-proto-filter">协议筛查</label>
        <select id="jc-proto-filter" v-model="protocolFilter">
          <option value="all">全部协议</option>
          <option value="VLESS">VLESS</option>
          <option value="Shadowsocks">Shadowsocks</option>
          <option value="Trojan">Trojan</option>
          <option value="Hysteria">Hysteria 2</option>
        </select>
      </div>

      <div class="jc-control-group">
        <label for="jc-price-filter">最低折算月均</label>
        <select id="jc-price-filter" v-model="priceFilter">
          <option value="all">全部价位</option>
          <option value="under10">¥10/月以下（多为年付折算）</option>
          <option value="10to25">¥10–¥25/月</option>
          <option value="over25">¥25/月以上</option>
        </select>
      </div>

      <div class="jc-control-group">
        <label for="jc-sort-by">排序方式</label>
        <select id="jc-sort-by" v-model="sortBy">
          <option value="priority">资料推荐序列（光速云优先）</option>
          <option value="measured-first">有实测图优先（客观证据）</option>
          <option value="price-asc">折算月均价格从低到高</option>
          <option value="plans-desc">套餐记录完整度降序</option>
        </select>
      </div>
    </div>

    <div class="jc-dir-result-bar">
      <span>当前匹配：<strong class="jc-mono">{{ filteredBrands.length }}</strong> / {{ BRANDS.length }} 家品牌</span>
      <button v-if="filteredBrands.length !== BRANDS.length" type="button" class="jc-reset-btn" @click="resetFilters">
        重置全部筛选
      </button>
    </div>

    <div v-if="filteredBrands.length > 0" class="jc-brand-grid">
      <BrandCard v-for="brand in filteredBrands" :key="brand.brandId" :brand="brand" />
    </div>

    <div v-else class="jc-empty-state">
      <p><strong>未找到符合当前筛选条件的机场品牌。</strong></p>
      <p>部分品牌可能因历史资料尚未补充完整而处于「待核实」状态，您可以重置条件查看全量 31 个品牌。</p>
      <button type="button" class="jc-btn-secondary" @click="resetFilters">显示全部 31 个品牌</button>
    </div>
  </section>
</template>

<style scoped>
.jc-dir-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.jc-stat-pill {
  padding: 6px 12px;
  border-radius: 7px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  font-size: 13px;
}
.jc-dir-controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 12px;
  padding: 16px;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  margin-bottom: 14px;
}
.jc-control-search {
  grid-column: span 2;
}
@media (max-width: 640px) {
  .jc-control-search { grid-column: span 1; }
}
.jc-control-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.jc-control-group label {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}
.jc-control-group input,
.jc-control-group select {
  padding: 7px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13.5px;
}
.jc-dir-result-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}
.jc-reset-btn {
  background: none;
  border: 1px solid var(--vp-c-border);
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--vp-c-brand-1);
  font-size: 12.5px;
}
.jc-brand-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 16px;
}
.jc-empty-state {
  padding: 36px 20px;
  text-align: center;
  border-radius: 10px;
  border: 1px dashed var(--vp-c-border);
  background: var(--vp-c-bg-soft);
}
</style>
