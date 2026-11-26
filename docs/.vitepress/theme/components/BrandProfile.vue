<script setup lang="ts">
import { computed } from 'vue';
import { BRAND_BY_SLUG, getLowestMonthlyEquivalent, getLowestMonthlyPayPrice } from '../../../../data/brands';

const props = defineProps<{
  slug: string;
}>();

const brand = computed(() => BRAND_BY_SLUG[props.slug]);
const lowestEq = computed(() => (brand.value ? getLowestMonthlyEquivalent(brand.value) : null));
const lowestMonthly = computed(() => (brand.value ? getLowestMonthlyPayPrice(brand.value) : null));
</script>

<template>
  <div v-if="brand" class="jc-observatory-panel jc-profile-panel" :style="{ '--brand-accent': brand.accentColor }">
    <div class="jc-observatory-header">
      <div class="jc-profile-head">
        <img
          :src="brand.logo"
          :alt="`${brand.name} 标志`"
          width="56"
          height="56"
          class="jc-profile-logo"
        />
        <div>
          <div class="jc-profile-title-row">
            <h3>{{ brand.name }} · 检测档案与商业参数总览</h3>
            <span class="jc-badge" :class="`jc-badge--${brand.dataStatus === 'not-tested' ? 'not-tested' : brand.dataStatus}`">
              <span class="jc-badge-dot"></span>
              {{ brand.dataStatus.toUpperCase() }}
            </span>
          </div>
          <p class="jc-profile-aliases">
            别名：<span class="jc-mono">{{ brand.aliases.join(' / ') || brand.slug }}</span>
            · 商业序列：#{{ brand.promotionPriority }}
            · 核实日期：{{ brand.verifiedAt }}
          </p>
        </div>
      </div>
      <div class="jc-watermark">机场检测 / jichangjiance.biz</div>
    </div>

    <div class="jc-profile-grid">
      <div class="jc-profile-cell">
        <span class="jc-cell-k">运营年份</span>
        <span class="jc-cell-v jc-mono">{{ brand.foundedYear ? `${brand.foundedYear} 年` : '待核实' }}</span>
      </div>
      <div class="jc-profile-cell">
        <span class="jc-cell-k">协议类型</span>
        <span class="jc-cell-v jc-mono">{{ brand.protocols.join(' / ') }}</span>
      </div>
      <div class="jc-profile-cell">
        <span class="jc-cell-k">线路定位</span>
        <span class="jc-cell-v">{{ brand.lineTypes.join('；') }}</span>
      </div>
      <div class="jc-profile-cell">
        <span class="jc-cell-k">客户端兼容</span>
        <span class="jc-cell-v">{{ brand.clientModeNote }}</span>
      </div>
      <div class="jc-profile-cell">
        <span class="jc-cell-k">月付起步 / 折算最低</span>
        <span class="jc-cell-v jc-mono">
          {{ lowestMonthly !== null ? `¥${lowestMonthly}/月` : '无独立月付表' }} ·
          {{ lowestEq !== null ? `折算 ¥${lowestEq}/月` : '待核实' }}
        </span>
      </div>
      <div class="jc-profile-cell">
        <span class="jc-cell-k">优惠码</span>
        <span class="jc-cell-v jc-mono">{{ brand.couponCode || '暂无/待核实' }}</span>
      </div>
      <div class="jc-profile-cell">
        <span class="jc-cell-k">设备数与倍率</span>
        <span class="jc-cell-v">{{ brand.deviceLimit }} · {{ brand.trafficMultiplier }}</span>
      </div>
      <div class="jc-profile-cell">
        <span class="jc-cell-k">支付与退款</span>
        <span class="jc-cell-v">{{ brand.paymentMethods.join(' / ') }} · {{ brand.refundPolicy }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jc-profile-panel {
  border-top: 3px solid var(--brand-accent, #2563eb);
}
.jc-profile-head {
  display: flex;
  align-items: center;
  gap: 14px;
}
.jc-profile-logo {
  width: 56px;
  height: 56px;
  border-radius: 10px;
  object-fit: cover;
  border: 1px solid #334155;
  background: #0f172a;
}
.jc-profile-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.jc-profile-title-row h3 {
  margin: 0 !important;
  font-size: 18px;
}
.jc-profile-aliases {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: #94a3b8;
}
.jc-profile-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}
.jc-profile-cell {
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid #1e293b;
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.jc-cell-k {
  font-size: 11.5px;
  color: #94a3b8;
}
.jc-cell-v {
  font-size: 13px;
  color: #f1f5f9;
  line-height: 1.45;
}
</style>
