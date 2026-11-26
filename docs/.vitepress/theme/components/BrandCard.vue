<script setup lang="ts">
import { computed } from 'vue';
import type { BrandEntity } from '../../../../data/types';
import { getLowestMonthlyEquivalent, getLowestMonthlyPayPrice } from '../../../../data/brands';

const props = defineProps<{
  brand: BrandEntity;
}>();

const statusMap: Record<string, { label: string; cls: string }> = {
  measured: { label: 'Measured Data · 有实测图', cls: 'jc-badge--measured' },
  historical: { label: 'Historical Data · 历史记录', cls: 'jc-badge--historical' },
  partial: { label: 'Partial · 资料部分缺失', cls: 'jc-badge--partial' },
  'not-tested': { label: 'Not Tested · 尚无实测', cls: 'jc-badge--not-tested' },
  vendor: { label: 'Vendor Data · 品牌资料', cls: 'jc-badge--vendor' },
  unverified: { label: 'Unverified · 待核实', cls: 'jc-badge--not-tested' }
};

const badge = computed(() => statusMap[props.brand.dataStatus] || statusMap.unverified);
const lowestEq = computed(() => getLowestMonthlyEquivalent(props.brand));
const lowestMonthly = computed(() => getLowestMonthlyPayPrice(props.brand));
</script>

<template>
  <article class="jc-card jc-brand-card" :style="{ '--brand-accent': brand.accentColor }">
    <div class="jc-brand-card-top">
      <div class="jc-brand-identity">
        <img
          :src="brand.logo"
          :alt="`${brand.name} 品牌标志`"
          width="44"
          height="44"
          loading="lazy"
          class="jc-brand-logo"
        />
        <div>
          <div class="jc-brand-name-row">
            <a :href="`/brands/${brand.slug}/`" class="jc-brand-name">{{ brand.name }}</a>
            <span v-if="brand.isPrimaryPromotion" class="jc-promo-tag">首要推广合作</span>
            <span v-else-if="brand.isTailPlacement" class="jc-tail-tag">历史档案位</span>
          </div>
          <div class="jc-brand-sub">
            <span>{{ brand.foundedYear ? `${brand.foundedYear}年记录` : '年份待核实' }}</span>
            <span>·</span>
            <span>{{ brand.lineTypes[0] || '线路待核实' }}</span>
          </div>
        </div>
      </div>
      <span class="jc-badge" :class="badge.cls">
        <span class="jc-badge-dot"></span>
        {{ badge.label }}
      </span>
    </div>

    <p class="jc-brand-pos">{{ brand.positioning }}</p>

    <div class="jc-brand-metrics">
      <div class="jc-metric">
        <span class="jc-metric-label">月付门槛</span>
        <span class="jc-metric-val jc-mono">{{ lowestMonthly !== null ? `¥${lowestMonthly}/月起` : '待补月付表' }}</span>
      </div>
      <div class="jc-metric">
        <span class="jc-metric-label">折算最低月均</span>
        <span class="jc-metric-val jc-mono">{{ lowestEq !== null ? `¥${lowestEq}/月` : '待核实' }}</span>
      </div>
      <div class="jc-metric">
        <span class="jc-metric-label">客户端模式</span>
        <span class="jc-metric-val">
          {{
            brand.thirdPartyClientSupport === 'supported'
              ? '支持第三方订阅'
              : brand.thirdPartyClientSupport === 'not-supported'
                ? '仅专属客户端'
                : '待核实'
          }}
        </span>
      </div>
      <div class="jc-metric">
        <span class="jc-metric-label">协议</span>
        <span class="jc-metric-val jc-mono">{{ brand.protocols.slice(0, 2).join(' / ') }}</span>
      </div>
    </div>

    <div class="jc-brand-card-actions">
      <a :href="`/reviews/${brand.slug}/`" class="jc-btn-secondary">深度评测</a>
      <a :href="`/brands/${brand.slug}/`" class="jc-btn-secondary">套餐详情</a>
      <a
        :href="brand.affiliateUrl"
        target="_blank"
        rel="nofollow sponsored noopener"
        class="jc-btn-primary"
      >
        官方入口 ↗
      </a>
    </div>
  </article>
</template>

<style scoped>
.jc-brand-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-top: 3px solid var(--brand-accent, var(--vp-c-brand-1));
}
.jc-brand-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  flex-wrap: wrap;
}
.jc-brand-identity {
  display: flex;
  align-items: center;
  gap: 10px;
}
.jc-brand-logo {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid var(--vp-c-border);
  background: #0f172a;
}
.jc-brand-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.jc-brand-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  text-decoration: none;
}
.jc-brand-name:hover {
  color: var(--vp-c-brand-1);
}
.jc-promo-tag {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(37, 99, 235, 0.14);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.jc-tail-tag {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-3);
}
.jc-brand-sub {
  font-size: 12px;
  color: var(--vp-c-text-3);
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}
.jc-brand-pos {
  margin: 0;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
  line-height: 1.55;
}
.jc-brand-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  padding: 10px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}
.jc-metric {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.jc-metric-label {
  font-size: 11.5px;
  color: var(--vp-c-text-3);
}
.jc-metric-val {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.jc-brand-card-actions {
  display: flex;
  gap: 8px;
  margin-top: auto;
}
.jc-brand-card-actions a {
  flex: 1;
  font-size: 13px;
  padding: 7px 10px;
}
</style>
