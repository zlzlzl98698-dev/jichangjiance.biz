<script setup lang="ts">
defineProps<{
  title?: string;
  links: Array<{ title: string; href?: string; path?: string; tag?: string; desc?: string }>;
}>();
</script>

<template>
  <section class="jc-related-docs">
    <h3>{{ title || '相关检测文档与延伸阅读' }}</h3>
    <div class="jc-related-grid">
      <a
        v-for="item in links"
        :key="item.href || item.path || item.title"
        :href="item.href || item.path || '/'"
        class="jc-card jc-related-item"
      >
        <div class="jc-related-head">
          <strong>{{ item.title }}</strong>
          <span v-if="item.tag" class="jc-related-tag">{{ item.tag }}</span>
        </div>
        <span v-if="item.desc" class="jc-related-desc">{{ item.desc }}</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.jc-related-docs {
  margin: 28px 0 12px;
}
.jc-related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}
.jc-related-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-decoration: none !important;
  padding: 14px;
}
.jc-related-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}
.jc-related-item strong {
  color: var(--vp-c-brand-1);
  font-size: 14.5px;
  line-height: 1.4;
}
.jc-related-tag {
  flex-shrink: 0;
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 999px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}
.jc-related-desc {
  font-size: 12.5px;
  color: var(--vp-c-text-2);
}
</style>
