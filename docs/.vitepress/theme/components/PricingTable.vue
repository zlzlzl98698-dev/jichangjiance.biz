<script setup lang="ts">
import { computed, ref } from 'vue';
import { BRAND_BY_SLUG } from '../../../../data/brands';

const props = defineProps<{
  slug: string;
}>();

const brand = computed(() => BRAND_BY_SLUG[props.slug]);
const cycleFilter = ref<'all' | 'recurring' | 'onetime'>('all');

const filteredPlans = computed(() => {
  if (!brand.value) return [];
  if (cycleFilter.value === 'all') return brand.value.plans;
  if (cycleFilter.value === 'onetime') {
    return brand.value.plans.filter((p) => p.billingCycle === '一次性付费');
  }
  return brand.value.plans.filter((p) => p.billingCycle !== '一次性付费');
});
</script>

<template>
  <div v-if="brand" class="jc-pricing-wrap">
    <div class="jc-pricing-toolbar">
      <strong>{{ brand.name }} 套餐定价明细（{{ brand.plans.length }} 档资料记录）</strong>
      <div class="jc-cycle-tabs">
        <button type="button" :class="{ active: cycleFilter === 'all' }" @click="cycleFilter = 'all'">全部</button>
        <button type="button" :class="{ active: cycleFilter === 'recurring' }" @click="cycleFilter = 'recurring'">周期套餐（月/季/年）</button>
        <button type="button" :class="{ active: cycleFilter === 'onetime' }" @click="cycleFilter = 'onetime'">一次性不限时</button>
      </div>
    </div>

    <div class="jc-table-scroll">
      <table class="jc-pricing-table">
        <thead>
          <tr>
            <th>套餐名称</th>
            <th>计费周期</th>
            <th>标价 (RMB)</th>
            <th>流量额度</th>
            <th>折算月均 / 单价</th>
            <th>数据状态与备注</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(plan, idx) in filteredPlans" :key="idx">
            <td><strong>{{ plan.name }}</strong></td>
            <td>{{ plan.billingCycle }}</td>
            <td class="jc-mono">¥{{ plan.priceCny }}</td>
            <td class="jc-mono">
              {{ plan.trafficGb !== null ? `${plan.trafficGb} GB` : '待核实' }} / {{ plan.trafficPeriod }}
              <div v-if="plan.trafficNote" class="jc-sub-note">{{ plan.trafficNote }}</div>
            </td>
            <td class="jc-mono">
              <span v-if="plan.monthlyEquivalentCny !== undefined && plan.monthlyEquivalentCny !== null">
                ¥{{ plan.monthlyEquivalentCny }}/月
              </span>
              <span v-if="plan.pricePerGbCny !== undefined && plan.pricePerGbCny !== null">
                · ¥{{ plan.pricePerGbCny }}/GB
              </span>
              <span v-if="plan.monthlyEquivalentCny == null && plan.pricePerGbCny == null">—</span>
            </td>
            <td>
              <span class="jc-badge" :class="`jc-badge--${plan.dataStatus === 'unverified' ? 'not-tested' : plan.dataStatus}`">
                {{ plan.dataStatus === 'historical' ? 'Historical Data' : plan.dataStatus === 'unverified' ? 'Unverified' : 'Vendor Data' }}
              </span>
              <div v-if="plan.discountNote || plan.lineRestriction" class="jc-sub-note">
                {{ [plan.discountNote, plan.lineRestriction].filter(Boolean).join('；') }}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="jc-table-footnote">
      注：以上套餐与价格均提取自归档品牌资料（Vendor/Historical Data），不代表实时官网未变动售价；年付折算月均价须一次性支付年费，不可视作普通月付套餐。
    </p>
  </div>
</template>

<style scoped>
.jc-pricing-wrap {
  margin: 18px 0;
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 16px;
  background: var(--vp-c-bg);
}
.jc-pricing-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
}
.jc-cycle-tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.jc-cycle-tabs button {
  padding: 4px 10px;
  font-size: 12.5px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  cursor: pointer;
}
.jc-cycle-tabs button.active {
  background: var(--vp-c-brand-1);
  color: #fff;
  border-color: var(--vp-c-brand-1);
}
.jc-sub-note {
  font-size: 11.5px;
  color: var(--vp-c-text-3);
  margin-top: 3px;
}
.jc-table-footnote {
  margin: 10px 0 0;
  font-size: 12px;
  color: var(--vp-c-text-3);
}
</style>
