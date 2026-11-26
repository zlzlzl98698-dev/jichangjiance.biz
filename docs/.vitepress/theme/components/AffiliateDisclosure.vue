<script setup lang="ts">
import { computed } from 'vue';
import { AFFILIATE_LINKS, AFFILIATE_DISCLOSURE } from '../../../../data/links';

const props = withDefaults(
  defineProps<{
    brandSlug?: string;
    compact?: boolean;
    buttonLabel?: string;
  }>(),
  {
    compact: false,
    buttonLabel: '前往官网注册'
  }
);

const entry = computed(() => (props.brandSlug ? AFFILIATE_LINKS[props.brandSlug] : undefined));
</script>

<template>
  <div class="jc-aff-box" :class="{ 'jc-aff-box--compact': compact }">
    <div v-if="entry" class="jc-aff-main">
      <div class="jc-aff-info">
        <div class="jc-aff-title">
          <strong>{{ entry.brandName }} 官方注册入口</strong>
          <span v-if="entry.couponCode" class="jc-coupon-pill">
            优惠码：<code class="jc-mono">{{ entry.couponCode }}</code>
          </span>
        </div>
        <p class="jc-aff-meta">
          <span v-if="entry.couponDiscount">{{ entry.couponDiscount }}</span>
          <span v-if="entry.couponRestrictions"> · 限制：{{ entry.couponRestrictions }}</span>
        </p>
        <p v-if="entry.urlFormatWarning" class="jc-aff-warning">
          链接提示：{{ entry.urlFormatWarning }}
        </p>
      </div>
      <div class="jc-aff-action">
        <a
          :href="entry.affiliateUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="jc-btn-primary"
        >
          {{ buttonLabel }} ↗
        </a>
      </div>
    </div>
    <div class="jc-aff-disclosure">
      {{ entry?.disclosureText || AFFILIATE_DISCLOSURE }}
      <span v-if="entry"> · 核实日期：{{ entry.verifiedAt }}</span>
    </div>
  </div>
</template>

<style scoped>
.jc-aff-box {
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  border-left: 4px solid var(--vp-c-brand-1);
  border-radius: 8px;
  padding: 16px 18px;
  margin: 18px 0;
}
.jc-aff-box--compact {
  padding: 12px 14px;
}
.jc-aff-main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 10px;
}
.jc-aff-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 15px;
}
.jc-coupon-pill {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 12.5px;
}
.jc-aff-meta {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.jc-aff-warning {
  margin: 6px 0 0;
  font-size: 12.5px;
  color: #b45309;
}
.dark .jc-aff-warning {
  color: #fbbf24;
}
.jc-aff-disclosure {
  font-size: 12.5px;
  color: var(--vp-c-text-3);
  border-top: 1px dashed var(--vp-c-divider);
  padding-top: 8px;
}
</style>
