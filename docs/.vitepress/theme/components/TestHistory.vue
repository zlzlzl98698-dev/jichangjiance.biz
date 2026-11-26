<script setup lang="ts">
import { computed } from 'vue';
import { BRAND_BY_SLUG } from '../../../../data/brands';
import { TEST_RECORDS } from '../../../../data/tests/tests';

const props = defineProps<{
  slug?: string;
}>();

const brand = computed(() => (props.slug ? BRAND_BY_SLUG[props.slug] : undefined));
const records = computed(() =>
  props.slug ? TEST_RECORDS.filter((t) => t.brandId === props.slug) : TEST_RECORDS
);
</script>

<template>
  <div class="jc-history-box">
    <h4>{{ brand ? `${brand.name} · 历史检测与归档时间线` : '实验室全库历史测试记录时间线' }}</h4>
    <ul v-if="records.length" class="jc-timeline">
      <li v-for="t in records" :key="t.testId">
        <span class="jc-mono jc-tl-date">{{ t.testDate }} {{ t.testTime }}</span>
        <strong>{{ t.brandName }}</strong> · {{ t.testTool }} ({{ t.connectionType }})
        <span class="jc-badge" :class="`jc-badge--${t.dataStatus === 'not-tested' ? 'not-tested' : t.dataStatus}`">
          {{ t.dataStatus }}
        </span>
        <p class="jc-tl-desc">{{ t.serviceStatus }}</p>
      </li>
    </ul>
    <p v-else class="jc-tl-empty">
      暂无历史测试图片或脚本归档记录（标记为 Not Tested），后续采样后将补充至此时间线。
    </p>
  </div>
</template>

<style scoped>
.jc-history-box {
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  padding: 16px;
  margin: 16px 0;
  background: var(--vp-c-bg);
}
.jc-history-box h4 {
  margin-top: 0;
}
.jc-timeline {
  list-style: none;
  padding-left: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.jc-timeline li {
  border-left: 2px solid var(--vp-c-brand-1);
  padding-left: 12px;
}
.jc-tl-date {
  font-size: 12px;
  color: var(--vp-c-text-3);
  margin-right: 8px;
}
.jc-tl-desc {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.jc-tl-empty {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-3);
}
</style>
