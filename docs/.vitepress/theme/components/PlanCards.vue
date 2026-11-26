<script setup lang="ts">
import { computed } from 'vue';
import { BRAND_BY_SLUG } from '../../../../data/brands';

const props = withDefaults(
  defineProps<{
    slug: string;
    maxCards?: number;
  }>(),
  {
    maxCards: 5
  }
);

const brand = computed(() => BRAND_BY_SLUG[props.slug]);

// 当套餐多于 maxCards 时精选不同定价层级（入门/主力/大流量/一次性不限时/定制）展示 4-5 档
const representativePlans = computed(() => {
  const b = brand.value;
  if (!b || !b.plans.length) return [];
  if (b.plans.length <= props.maxCards) return b.plans;

  const picked: typeof b.plans = [];
  const used = new Set<number>();
  const pickIdx = (idx: number) => {
    if (idx >= 0 && idx < b.plans.length && !used.has(idx) && picked.length < props.maxCards) {
      used.add(idx);
      picked.push(b.plans[idx]);
    }
  };

  // 1) 最低价周期档；2) 常规月付档；3) 中大月付档；4) 一次性不限时；5) 最高阶档
  const annualIdx = b.plans.findIndex((p) => p.billingCycle === '年付');
  const monthlyIdxs = b.plans
    .map((p, i) => ({ p, i }))
    .filter((x) => x.p.billingCycle === '月付');
  const onetimeIdx = b.plans.findIndex((p) => p.billingCycle === '一次性付费');

  pickIdx(0);
  if (annualIdx >= 0) pickIdx(annualIdx);
  if (monthlyIdxs.length > 0) pickIdx(monthlyIdxs[0].i);
  if (monthlyIdxs.length > 1) pickIdx(monthlyIdxs[Math.floor(monthlyIdxs.length / 2)].i);
  if (onetimeIdx >= 0) pickIdx(onetimeIdx);
  for (let i = 0; i < b.plans.length && picked.length < props.maxCards; i++) {
    pickIdx(i);
  }
  return picked;
});
</script>

<template>
  <div v-if="brand && representativePlans.length > 0" class="jc-plan-cards-wrap">
    <div class="jc-plan-cards-head">
      <strong>{{ brand.name }} 代表性套餐卡片（共录 {{ brand.plans.length }} 档，精选展示 {{ representativePlans.length }} 档）</strong>
      <span class="jc-mono jc-plan-sub">数据源：Vendor / Historical Data（以官网结算页为准）</span>
    </div>
    <div class="jc-plan-cards-grid">
      <div v-for="(plan, idx) in representativePlans" :key="idx" class="jc-card jc-plan-card">
        <div class="jc-plan-top">
          <span class="jc-plan-cycle">{{ plan.billingCycle }}</span>
          <span class="jc-badge" :class="`jc-badge--${plan.dataStatus === 'unverified' ? 'not-tested' : plan.dataStatus}`">
            {{ plan.dataStatus }}
          </span>
        </div>
        <h4 class="jc-plan-name">{{ plan.name }}</h4>
        <div class="jc-plan-price jc-mono">
          ¥{{ plan.priceCny }}
          <span v-if="plan.monthlyEquivalentCny != null" class="jc-plan-eq">
            （折算 ¥{{ plan.monthlyEquivalentCny }}/月）
          </span>
        </div>
        <ul class="jc-plan-specs">
          <li>
            <span>流量额度</span>
            <strong class="jc-mono">{{ plan.trafficGb !== null ? `${plan.trafficGb} GB` : '待核实' }} / {{ plan.trafficPeriod }}</strong>
          </li>
          <li>
            <span>名义单价</span>
            <strong class="jc-mono">{{ plan.pricePerGbCny != null ? `¥${plan.pricePerGbCny}/GB` : '待核实' }}</strong>
          </li>
          <li v-if="plan.deviceLimit">
            <span>设备数</span>
            <strong>{{ plan.deviceLimit }}</strong>
          </li>
          <li v-if="plan.discountNote || plan.lineRestriction">
            <span>说明</span>
            <small>{{ [plan.discountNote, plan.lineRestriction].filter(Boolean).join('；') }}</small>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jc-plan-cards-wrap {
  margin: 18px 0;
}
.jc-plan-cards-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 10px;
}
.jc-plan-sub {
  font-size: 12px;
  color: var(--vp-c-text-3);
}
.jc-plan-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(215px, 1fr));
  gap: 12px;
}
.jc-plan-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px;
}
.jc-plan-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
}
.jc-plan-cycle {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
.jc-plan-name {
  margin: 0 !important;
  font-size: 15px;
  font-weight: 700;
}
.jc-plan-price {
  font-size: 20px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}
.jc-plan-eq {
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}
.jc-plan-specs {
  list-style: none;
  padding: 0;
  margin: 6px 0 0;
  border-top: 1px dashed var(--vp-c-divider);
  padding-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 12.5px;
}
.jc-plan-specs li {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  color: var(--vp-c-text-2);
}
.jc-plan-specs small {
  text-align: right;
  color: var(--vp-c-text-3);
  line-height: 1.35;
}
</style>
