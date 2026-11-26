<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { useData, useRoute } from 'vitepress';
import { computed, onMounted, onUnmounted, ref, watchEffect } from 'vue';
import DesktopNavMenu from './components/DesktopNavMenu.vue';
import AutoBacklinkIndex from './components/AutoBacklinkIndex.vue';

const { Layout } = DefaultTheme;
const { frontmatter, page, title } = useData();
const route = useRoute();

const readingProgress = ref(0);

function updateScrollProgress() {
  if (typeof window === 'undefined') return;
  const docEl = document.documentElement;
  const scrollTop = window.scrollY || docEl.scrollTop;
  const height = docEl.scrollHeight - docEl.clientHeight;
  readingProgress.value = height > 0 ? Math.min(100, Math.round((scrollTop / height) * 100)) : 0;
}

onMounted(() => {
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollProgress);
});

const sectionLabels: Record<string, string> = {
  recommend: '机场推荐',
  pricing: '价格与套餐',
  brands: '机场品牌库',
  vpn: 'VPN 与加速器',
  clients: '客户端软件',
  services: 'AI 与流媒体',
  network: '线路与节点',
  guides: '使用教程',
  troubleshooting: '故障排查',
  risk: '风险与替代',
  reviews: '品牌深度评测',
  compare: '品牌横向对比',
  lab: '检测中心',
  about: '关于本站'
};

const breadcrumbs = computed(() => {
  const clean = route.path.replace(/^\/+|\/+$/g, '');
  if (!clean) return [{ label: '首页', href: '/' }];
  const parts = clean.split('/');
  const list = [{ label: '首页', href: '/' }];
  let acc = '';
  for (let i = 0; i < parts.length; i++) {
    acc += `/${parts[i]}`;
    const isLast = i === parts.length - 1;
    const seg = parts[i];
    const label = isLast
      ? frontmatter.value.title || title.value || sectionLabels[seg] || seg
      : sectionLabels[seg] || seg;
    list.push({ label, href: `${acc}/` });
  }
  return list;
});

const layoutClass = computed(() => {
  const style = frontmatter.value.layoutStyle;
  if (style === 'report') return 'jc-layout-report';
  if (style === 'commercial') return 'jc-layout-commercial';
  return '';
});

const isDocPage = computed(() => route.path !== '/' && frontmatter.value.layout !== 'home');

// 注入真实页面对应的 JSON-LD（不在无 FAQ/HowTo/Dataset 的页面强行输出）
const jsonLdScript = computed(() => {
  const siteUrl = 'https://jichangjiance.biz';
  const currentUrl = `${siteUrl}${route.path.endsWith('/') ? route.path : `${route.path}/`}`;
  const graph: Array<Record<string, any>> = [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: '机场检测',
      url: siteUrl,
      logo: `${siteUrl}/images/site-avatar.webp`
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: '机场检测',
      inLanguage: 'zh-CN',
      publisher: { '@id': `${siteUrl}/#organization` }
    }
  ];

  if (breadcrumbs.value.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.value.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.label,
        item: `${siteUrl}${b.href}`
      }))
    });
  }

  if (isDocPage.value) {
    const schemaType = frontmatter.value.schemaType || 'TechArticle';
    graph.push({
      '@type': schemaType,
      headline: frontmatter.value.title || page.value.title,
      description: frontmatter.value.description || '',
      datePublished: frontmatter.value.pubDate || '2026-11-25',
      dateModified: frontmatter.value.updatedDate || '2026-11-25',
      inLanguage: 'zh-CN',
      mainEntityOfPage: currentUrl,
      author: { '@type': 'Organization', name: '机场检测实验室' },
      publisher: { '@id': `${siteUrl}/#organization` }
    });
  }

  if (Array.isArray(frontmatter.value.faq) && frontmatter.value.faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: frontmatter.value.faq.map((q: { q: string; a: string }) => ({
        '@type': 'Question',
        name: q.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: q.a
        }
      }))
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
});

// SSG 阶段也通过 head 注入或客户端同步更新 JSON-LD
watchEffect(() => {
  if (typeof document === 'undefined') return;
  let el = document.getElementById('jc-jsonld-dynamic');
  if (!el) {
    el = document.createElement('script');
    el.id = 'jc-jsonld-dynamic';
    el.setAttribute('type', 'application/ld+json');
    document.head.appendChild(el);
  }
  el.textContent = jsonLdScript.value;
});
</script>

<template>
  <div :class="layoutClass">
    <div v-if="isDocPage" class="jc-reading-progress" :style="{ width: `${readingProgress}%` }" aria-hidden="true"></div>
    <Layout>
      <template #nav-bar-content-before>
        <DesktopNavMenu />
      </template>

      <template #doc-before>
        <div v-if="isDocPage" class="jc-doc-top-meta">
          <nav class="jc-breadcrumbs" aria-label="面包屑导航">
            <template v-for="(item, idx) in breadcrumbs" :key="item.href">
              <span v-if="idx > 0" aria-hidden="true">/</span>
              <a v-if="idx < breadcrumbs.length - 1" :href="item.href">{{ item.label }}</a>
              <span v-else aria-current="page">{{ item.label }}</span>
            </template>
          </nav>

          <div v-if="frontmatter.pubDate || frontmatter.updatedDate || frontmatter.dataStatus" class="jc-doc-meta-bar">
            <span v-if="frontmatter.category">专题：<strong>{{ frontmatter.category }}</strong></span>
            <span v-if="frontmatter.pubDate">发布：<code class="jc-mono">{{ frontmatter.pubDate }}</code></span>
            <span v-if="frontmatter.updatedDate">更新：<code class="jc-mono">{{ frontmatter.updatedDate }}</code></span>
            <span v-if="frontmatter.verifiedAt">核实：<code class="jc-mono">{{ frontmatter.verifiedAt }}</code></span>
            <span v-if="frontmatter.dataStatus" class="jc-badge" :class="`jc-badge--${frontmatter.dataStatus === 'not-tested' ? 'not-tested' : frontmatter.dataStatus}`">
              {{ frontmatter.dataStatus }}
            </span>
          </div>
        </div>
      </template>

      <template #aside-outline-after>
        <div v-if="isDocPage" class="jc-aside-lab-box">
          <div class="jc-aside-title">阅读进度 & 实验入口</div>
          <div class="jc-aside-progress jc-mono">已阅读 {{ readingProgress }}%</div>
          <div class="jc-aside-links">
            <a href="/lab/">进入检测中心</a>
            <a href="/brands/">31 家品牌商业库</a>
            <a href="/reviews/">31 家深度评测集</a>
            <a href="/compare/">品牌 1v1 横向对比</a>
            <a href="/reviews/guangsuyun/">光速云万字评测</a>
          </div>
        </div>
      </template>

      <template #doc-footer-before>
        <AutoBacklinkIndex v-if="isDocPage" />
      </template>
    </Layout>
  </div>
</template>

<style scoped>
.jc-aside-lab-box {
  margin-top: 20px;
  padding: 12px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  font-size: 12.5px;
}
.jc-aside-title {
  font-weight: 600;
  margin-bottom: 4px;
}
.jc-aside-progress {
  color: var(--vp-c-brand-1);
  margin-bottom: 8px;
}
.jc-aside-links {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.jc-aside-links a {
  color: var(--vp-c-text-2);
  text-decoration: none;
}
.jc-aside-links a:hover {
  color: var(--vp-c-brand-1);
}
</style>
