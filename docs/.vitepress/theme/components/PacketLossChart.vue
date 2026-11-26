<script setup lang="ts">
import { computed } from 'vue';
import { BRAND_BY_SLUG } from '../../../../data/brands';

const props = defineProps<{
  slug: string;
}>();

const brand = computed(() => BRAND_BY_SLUG[props.slug]);
</script>

<template>
  <div v-if="brand" class="jc-observatory-panel">
    <div class="jc-observatory-header">
      <h4>{{ brand.name }} · 丢包率与网络抖动状态</h4>
      <div style="display:flex;gap:8px;align-items:center;">
        <span class="jc-badge jc-badge--not-tested">
          <span class="jc-badge-dot"></span>
          连续采样待补充
        </span>
        <span class="jc-watermark">机场检测 / jichangjiance.biz</span>
      </div>
    </div>

    <div class="jc-pl-grid">
      <div class="jc-pl-card">
        <div class="jc-pl-label">丢包率记录（Packet Loss）</div>
        <div class="jc-pl-value">{{ brand.packetLossRecords }}</div>
      </div>
      <div class="jc-pl-card">
        <div class="jc-pl-label">网络抖动记录（Jitter）</div>
        <div class="jc-pl-value">{{ brand.jitterRecords }}</div>
      </div>
    </div>

    <p class="jc-pl-rule">
      实验室口径：单次测速截图不包含连续 100+ 跳 ICMP/TCP 丢包曲线，不将「单次无超时」自动等同于「0% 丢包或长期稳定」。
    </p>
  </div>
</template>

<style scoped>
.jc-pl-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
}
.jc-pl-card {
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid #1e293b;
  border-radius: 8px;
  padding: 12px 14px;
}
.jc-pl-label {
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 4px;
}
.jc-pl-value {
  font-size: 13.5px;
  color: #f1f5f9;
  line-height: 1.5;
}
.jc-pl-rule {
  margin: 12px 0 0;
  font-size: 12px;
  color: #94a3b8;
}
</style>
