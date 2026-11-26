<script setup lang="ts">
import { computed } from 'vue';
import { BRAND_BY_SLUG } from '../../../../data/brands';

const props = defineProps<{
  slug: string;
}>();

const brand = computed(() => BRAND_BY_SLUG[props.slug]);
</script>

<template>
  <div v-if="brand" class="jc-meta-card">
    <div class="jc-meta-card-head">
      <strong>测试环境与口径声明</strong>
      <span class="jc-badge" :class="`jc-badge--${brand.dataStatus === 'not-tested' ? 'not-tested' : brand.dataStatus}`">
        {{ brand.dataStatus }}
      </span>
    </div>
    <p><strong>已知测试环境：</strong>{{ brand.testEnvironment }}</p>
    <p><strong>已核实节点覆盖：</strong>{{ brand.nodeRegions.join('、') }}</p>
    <p v-if="brand.missingFields.length">
      <strong>当前待补充字段：</strong>{{ brand.missingFields.join('；') }}
    </p>
  </div>
</template>

<style scoped>
.jc-meta-card {
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
  padding: 14px 16px;
  margin: 16px 0;
  font-size: 13.5px;
}
.jc-meta-card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.jc-meta-card p {
  margin: 5px 0;
  color: var(--vp-c-text-2);
}
</style>
