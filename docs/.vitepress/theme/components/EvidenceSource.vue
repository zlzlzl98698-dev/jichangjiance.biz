<script setup lang="ts">
import { computed } from 'vue';
import { BRAND_BY_SLUG } from '../../../../data/brands';

const props = defineProps<{
  slug: string;
}>();

const brand = computed(() => BRAND_BY_SLUG[props.slug]);
</script>

<template>
  <div v-if="brand" class="jc-evidence-box">
    <h4>信息来源、数据冲突审计与更新时间</h4>
    <p class="jc-ev-dates">
      核实日期：<strong class="jc-mono">{{ brand.verifiedAt }}</strong> ·
      最近更新：<strong class="jc-mono">{{ brand.updatedAt }}</strong> ·
      数据状态：<code class="jc-mono">{{ brand.dataStatus }}</code>
    </p>

    <div v-if="brand.conflicts.length" class="jc-conflict-box">
      <strong>资料冲突留存记录（未静默覆盖）：</strong>
      <div v-for="(c, idx) in brand.conflicts" :key="idx" class="jc-conflict-item">
        <div>字段：<strong>{{ c.field }}</strong></div>
        <ul>
          <li v-for="(v, j) in c.values" :key="j">
            <code>{{ v.value }}</code>（来源：{{ v.source }}）
          </li>
        </ul>
        <div class="jc-conflict-note">处理说明：{{ c.resolutionNote }}</div>
      </div>
    </div>

    <div>
      <strong>原始参考来源：</strong>
      <ul>
        <li v-for="(s, i) in brand.evidenceSources" :key="i">
          <span class="jc-mono">[{{ s.sourceType }}]</span> {{ s.title }} — {{ s.reference }}
          <span v-if="s.date">（{{ s.date }}）</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.jc-evidence-box {
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
  padding: 16px;
  margin: 18px 0;
  font-size: 13.5px;
}
.jc-evidence-box h4 {
  margin-top: 0;
  margin-bottom: 8px;
}
.jc-ev-dates {
  margin: 0 0 12px;
  color: var(--vp-c-text-2);
}
.jc-conflict-box {
  padding: 12px;
  border-radius: 6px;
  background: rgba(245, 158, 11, 0.08);
  border: 1px solid rgba(245, 158, 11, 0.35);
  margin-bottom: 12px;
}
.jc-conflict-item {
  margin-top: 8px;
}
.jc-conflict-note {
  font-size: 12.5px;
  color: var(--vp-c-text-2);
}
</style>
