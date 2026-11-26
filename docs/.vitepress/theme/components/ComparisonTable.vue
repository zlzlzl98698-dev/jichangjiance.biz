<script setup lang="ts">
import { computed, ref } from 'vue';
import { BRANDS, getLowestMonthlyEquivalent, getLowestMonthlyPayPrice } from '../../../../data/brands';

const props = withDefaults(
  defineProps<{
    region?: '香港' | '日本' | '新加坡' | '台湾' | '美国';
    onlyMeasured?: boolean;
  }>(),
  {
    region: '香港',
    onlyMeasured: false
  }
);

const selectedRegion = ref(props.region);
const lineFilter = ref<'all' | 'IEPL' | 'IPLC' | 'BGP'>('all');
const statusFilter = ref<'all' | 'measured' | 'has-region-data'>(props.onlyMeasured ? 'measured' : 'all');
const clientFilter = ref<'all' | 'supported' | 'not-supported'>('all');
const sortField = ref<'priority' | 'latency' | 'speed' | 'price'>('priority');

function getRegionRecord(b: (typeof BRANDS)[number], reg: string) {
  return b.latencyRecords.find((r) => r.region === reg);
}

const rows = computed(() => {
  const list = BRANDS.filter((b) => {
    if (statusFilter.value === 'measured' && b.dataStatus !== 'measured') return false;
    if (statusFilter.value === 'has-region-data' && !getRegionRecord(b, selectedRegion.value)) return false;
    if (lineFilter.value !== 'all') {
      const l = b.lineTypes.join(' ').toUpperCase();
      if (!l.includes(lineFilter.value)) return false;
    }
    if (clientFilter.value !== 'all' && b.thirdPartyClientSupport !== clientFilter.value) return false;
    return true;
  });

  return [...list].sort((a, b) => {
    if (sortField.value === 'priority') return a.promotionPriority - b.promotionPriority;
    if (sortField.value === 'latency') {
      const la = getRegionRecord(a, selectedRegion.value)?.latencyMs ?? 9999;
      const lb = getRegionRecord(b, selectedRegion.value)?.latencyMs ?? 9999;
      return la - lb;
    }
    if (sortField.value === 'speed') {
      const sa = getRegionRecord(a, selectedRegion.value)?.downloadMbps ?? -1;
      const sb = getRegionRecord(b, selectedRegion.value)?.downloadMbps ?? -1;
      return sb - sa;
    }
    const pa = getLowestMonthlyEquivalent(a) ?? 9999;
    const pb = getLowestMonthlyEquivalent(b) ?? 9999;
    return pa - pb;
  });
});
</script>

<template>
  <div class="jc-compare-panel">
    <div class="jc-compare-notice">
      <strong>横向比较声明：</strong>
      2026-10-19 地区数值属于非晚高峰历史汇总记录，缺失测试端点的品牌按「未测试」显示，不以 0 分或最低值替代；2026-08-11 截图来自不同时段与工具（SS 与 VLESS），仅作同条件分组参考，不构成绝对全网排名。
    </div>

    <div class="jc-compare-controls">
      <div>
        <label>对比地区</label>
        <select v-model="selectedRegion">
          <option v-for="r in ['香港', '日本', '新加坡', '台湾', '美国']" :key="r" :value="r">{{ r }}</option>
        </select>
      </div>
      <div>
        <label>线路标注</label>
        <select v-model="lineFilter">
          <option value="all">全部线路</option>
          <option value="IEPL">IEPL 专线</option>
          <option value="IPLC">IPLC 专线</option>
          <option value="BGP">BGP 优化/中转</option>
        </select>
      </div>
      <div>
        <label>数据完整度</label>
        <select v-model="statusFilter">
          <option value="all">全部 31 品牌</option>
          <option value="measured">仅含实测图品牌</option>
          <option value="has-region-data">含该地区历史数值品牌</option>
        </select>
      </div>
      <div>
        <label>客户端订阅</label>
        <select v-model="clientFilter">
          <option value="all">不限</option>
          <option value="supported">支持第三方订阅</option>
          <option value="not-supported">仅专属客户端</option>
        </select>
      </div>
      <div>
        <label>排序</label>
        <select v-model="sortField">
          <option value="priority">品牌序列（光速云首列）</option>
          <option value="latency">{{ selectedRegion }}延迟升序（未测置后）</option>
          <option value="speed">{{ selectedRegion }}速度降序（未测置后）</option>
          <option value="price">折算最低月均升序</option>
        </select>
      </div>
    </div>

    <div class="jc-table-scroll">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>{{ selectedRegion }}延迟 (10-19非高峰)</th>
            <th>{{ selectedRegion }}速度 (10-19非高峰)</th>
            <th>实测图证据</th>
            <th>月付门槛 / 折算最低</th>
            <th>客户端模式</th>
            <th>线路资料标注</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in rows" :key="b.brandId">
            <td>
              <a :href="`/reviews/${b.slug}/`"><strong>{{ b.name }}</strong></a>
              <span style="margin-left:6px;font-size:12px;">
                (<a :href="`/brands/${b.slug}/`">套餐</a>)
              </span>
            </td>
            <td class="jc-mono">
              {{ getRegionRecord(b, selectedRegion)?.latencyMs != null ? `${getRegionRecord(b, selectedRegion)?.latencyMs} ms` : '未测试' }}
            </td>
            <td class="jc-mono">
              {{ getRegionRecord(b, selectedRegion)?.downloadMbps != null ? `${getRegionRecord(b, selectedRegion)?.downloadMbps} Mbps` : '未测试' }}
            </td>
            <td>
              <span class="jc-badge" :class="`jc-badge--${b.dataStatus === 'not-tested' ? 'not-tested' : b.dataStatus}`">
                {{ b.speedTests.length ? `${b.speedTests.length} 份记录` : b.dataStatus === 'historical' ? '仅文本记录' : '未测试' }}
              </span>
            </td>
            <td class="jc-mono">
              {{ getLowestMonthlyPayPrice(b) !== null ? `¥${getLowestMonthlyPayPrice(b)}/月` : '无月付表' }} ·
              {{ getLowestMonthlyEquivalent(b) !== null ? `折¥${getLowestMonthlyEquivalent(b)}` : '待核实' }}
            </td>
            <td>
              {{
                b.thirdPartyClientSupport === 'supported'
                  ? '支持第三方'
                  : b.thirdPartyClientSupport === 'not-supported'
                    ? '仅专属端'
                    : '待核实'
              }}
            </td>
            <td>{{ b.lineTypes[0] }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.jc-compare-panel {
  margin: 18px 0;
}
.jc-compare-notice {
  padding: 12px 14px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  font-size: 13px;
  color: var(--vp-c-text-2);
  margin-bottom: 12px;
}
.jc-compare-controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}
.jc-compare-controls div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.jc-compare-controls label {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}
.jc-compare-controls select {
  padding: 6px 8px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
}
</style>
