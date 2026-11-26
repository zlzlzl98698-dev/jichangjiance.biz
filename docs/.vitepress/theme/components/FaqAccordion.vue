<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';

interface FaqItem {
  q: string;
  a: string;
}

const props = defineProps<{
  title?: string;
  items?: FaqItem[];
  defaultOpen?: boolean;
}>();

const { frontmatter } = useData();

const faqs = computed<FaqItem[]>(() => {
  if (props.items && props.items.length > 0) return props.items;
  const fmFaq = frontmatter.value?.faq;
  return Array.isArray(fmFaq) ? fmFaq.filter((x) => x && x.q && x.a) : [];
});
</script>

<template>
  <section v-if="faqs.length" class="jc-faq-section" aria-label="常见问题解答">
    <h2>{{ title || '常见问题解答（FAQ）' }}</h2>
    <div class="jc-faq-list">
      <details
        v-for="(item, idx) in faqs"
        :key="idx"
        class="jc-faq-item"
        :open="props.defaultOpen !== false"
      >
        <summary class="jc-faq-q">{{ idx + 1 }}. {{ item.q }}</summary>
        <div class="jc-faq-a">
          <p>{{ item.a }}</p>
        </div>
      </details>
    </div>
  </section>
</template>

<style scoped>
.jc-faq-section {
  margin: 28px 0 18px;
}
.jc-faq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.jc-faq-item {
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
  padding: 12px 16px;
}
.jc-faq-q {
  cursor: pointer;
  font-weight: 600;
  font-size: 15px;
  color: var(--vp-c-text-1);
  line-height: 1.5;
}
.jc-faq-a {
  margin-top: 8px;
  font-size: 14px;
  color: var(--vp-c-text-2);
  line-height: 1.7;
}
.jc-faq-a p {
  margin: 0;
}
</style>
