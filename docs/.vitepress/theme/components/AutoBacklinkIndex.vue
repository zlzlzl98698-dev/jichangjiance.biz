<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vitepress';
import { TERTIARY_ARTICLES, BRAND_COMPARISONS } from '../../../../data/articles/catalog';
import { BRAND_BY_SLUG, BRANDS } from '../../../../data/brands';

const route = useRoute();

const currentPath = computed(() => {
  const clean = route.path.replace(/index\.html$/, '').replace(/\.html$/, '');
  if (!clean || clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
});

const publishedArticles = computed(() =>
  TERTIARY_ARTICLES.filter((a) => a.contentStatus === 'published')
);

const isBrandCommercial = computed(() => currentPath.value.startsWith('/brands/') && currentPath.value !== '/brands/');
const isBrandReview = computed(() => currentPath.value.startsWith('/reviews/') && currentPath.value !== '/reviews/');
const isComparison = computed(() => currentPath.value.startsWith('/compare/') && currentPath.value !== '/compare/');

const currentBrandSlug = computed(() => {
  if (isBrandCommercial.value) return currentPath.value.replace(/^\/brands\/|\/$/g, '');
  if (isBrandReview.value) return currentPath.value.replace(/^\/reviews\/|\/$/g, '');
  return '';
});

const currentArticle = computed(() =>
  publishedArticles.value.find((a) => a.targetUrl === currentPath.value)
);

const currentComparison = computed(() =>
  BRAND_COMPARISONS.find((c) => c.url === currentPath.value)
);

const childTertiaryForHub = computed(() => {
  const p = currentPath.value;
  return publishedArticles.value.filter(
    (a) => a.parentTopic === p || (a.parentPillar === p && a.parentTopic !== p)
  );
});

const comparisonsForBrand = computed(() => {
  const slug = currentBrandSlug.value;
  if (!slug) return [];
  return BRAND_COMPARISONS.filter((c) => c.brandA === slug || c.brandB === slug);
});

const articlesForBrand = computed(() => {
  const slug = currentBrandSlug.value;
  if (!slug) return [];
  return publishedArticles.value.filter((a) => a.relatedBrands.includes(slug)).slice(0, 4);
});

const relatedPeerReviews = computed(() => {
  const slug = currentBrandSlug.value;
  const brand = slug ? BRAND_BY_SLUG[slug] : undefined;
  if (!brand) return [];
  return brand.relatedBrands
    .map((s) => BRAND_BY_SLUG[s])
    .filter(Boolean)
    .slice(0, 3);
});

const hasContent = computed(() => {
  if (currentPath.value === '/' || currentPath.value === '/404/') return false;
  return (
    childTertiaryForHub.value.length > 0 ||
    Boolean(currentArticle.value) ||
    Boolean(currentComparison.value) ||
    Boolean(currentBrandSlug.value && BRAND_BY_SLUG[currentBrandSlug.value]) ||
    currentPath.value === '/brands/' ||
    currentPath.value === '/recommend/'
  );
});
</script>

<template>
  <section v-if="hasContent" class="jc-auto-backlink" aria-label="站内专题与全链路索引">
    <!-- 二级 / 一级专题自动展示已发布的下属三级长尾文章 -->
    <div v-if="childTertiaryForHub.length > 0" class="jc-backlink-block">
      <h4>本专题延伸长尾深度文章（已上线 {{ childTertiaryForHub.length }} 篇）</h4>
      <div class="jc-backlink-grid">
        <a v-for="art in childTertiaryForHub" :key="art.targetUrl" :href="art.targetUrl" class="jc-card jc-backlink-card">
          <span class="jc-tag">{{ art.contentType }} · {{ art.searchIntent }}</span>
          <strong>{{ art.articleTitle }}</strong>
          <small>主关键词：{{ art.primaryKeyword }}</small>
        </a>
      </div>
    </div>

    <!-- 推荐总览或品牌库展示对比与独立评测矩阵直达 -->
    <div v-if="currentPath === '/brands/' || currentPath === '/recommend/'" class="jc-backlink-block">
      <h4>独立评测矩阵（31 品牌 `/reviews/`）与高价值对比文章</h4>
      <div class="jc-backlink-grid">
        <a href="/reviews/" class="jc-card jc-backlink-card">
          <span class="jc-tag">深度评测索引</span>
          <strong>31 家机场独立深度评测合集 (/reviews/)</strong>
          <small>按各品牌实测、结构差异与风险档案独立评估</small>
        </a>
        <a v-for="cmp in BRAND_COMPARISONS.slice(0, 4)" :key="cmp.url" :href="cmp.url" class="jc-card jc-backlink-card">
          <span class="jc-tag">同口径对比</span>
          <strong>{{ cmp.title }}</strong>
          <small>{{ cmp.comparisonAngle }}</small>
        </a>
      </div>
    </div>

    <!-- 三级长尾文章自动展示：上级归属 + 同集群互链 + 相关品牌评测与商业页 -->
    <div v-if="currentArticle" class="jc-backlink-block">
      <h4>所属知识脉络与下一步决策入口</h4>
      <div class="jc-backlink-grid">
        <a :href="currentArticle.parentTopic" class="jc-card jc-backlink-card">
          <span class="jc-tag">返回上级二级专题</span>
          <strong>查看完整二级专题枢纽</strong>
          <small>所属大类：{{ currentArticle.parentPillar }} · 集群：{{ currentArticle.parentCluster }}</small>
        </a>
        <a
          v-for="relUrl in currentArticle.relatedArticles"
          :key="relUrl"
          :href="relUrl"
          class="jc-card jc-backlink-card"
        >
          <span class="jc-tag">关联三级文章</span>
          <strong>{{ publishedArticles.find((p) => p.targetUrl === relUrl)?.articleTitle || relUrl }}</strong>
          <small>同意图延伸排查或对比</small>
        </a>
        <template v-for="slug in currentArticle.relatedBrands.slice(0, 3)" :key="slug">
          <a v-if="BRAND_BY_SLUG[slug]" :href="`/reviews/${slug}/`" class="jc-card jc-backlink-card">
            <span class="jc-tag">关联品牌深度评测</span>
            <strong>{{ BRAND_BY_SLUG[slug].name }} 独立评测</strong>
            <small>查看实测证据、优缺点及适用限制 → 可转商业入口</small>
          </a>
        </template>
      </div>
    </div>

    <!-- 品牌商业详情页 (/brands/<slug>/) 自动连接：深度评测页 + 对比 + 关联长尾 -->
    <div v-if="isBrandCommercial && BRAND_BY_SLUG[currentBrandSlug]" class="jc-backlink-block">
      <h4>了解完套餐价格后，继续阅读独立评测与对比</h4>
      <div class="jc-backlink-grid">
        <a :href="`/reviews/${currentBrandSlug}/`" class="jc-card jc-backlink-card jc-backlink-highlight">
          <span class="jc-tag">独立深度评测</span>
          <strong>{{ BRAND_BY_SLUG[currentBrandSlug].name }} 深度评测档案（实测、冲突与优缺点）</strong>
          <small>客观分析线路真伪、历史快照与适用/不适用人群</small>
        </a>
        <a v-for="cmp in comparisonsForBrand" :key="cmp.url" :href="cmp.url" class="jc-card jc-backlink-card">
          <span class="jc-tag">品牌横向对比</span>
          <strong>{{ cmp.title }}</strong>
          <small>{{ cmp.comparisonAngle }}</small>
        </a>
        <a v-for="art in articlesForBrand.slice(0, 2)" :key="art.targetUrl" :href="art.targetUrl" class="jc-card jc-backlink-card">
          <span class="jc-tag">相关长尾阅读</span>
          <strong>{{ art.articleTitle }}</strong>
          <small>{{ art.contentType }}</small>
        </a>
      </div>
    </div>

    <!-- 品牌独立评测页 (/reviews/<slug>/) 自动连接：商业套餐详情页 + 对比 + 相似评测 -->
    <div v-if="isBrandReview && BRAND_BY_SLUG[currentBrandSlug]" class="jc-backlink-block">
      <h4>完成评测评估后，直达套餐价目、对比与关联品牌</h4>
      <div class="jc-backlink-grid">
        <a :href="`/brands/${currentBrandSlug}/`" class="jc-card jc-backlink-card jc-backlink-highlight">
          <span class="jc-tag">商业详情与注册入口</span>
          <strong>{{ BRAND_BY_SLUG[currentBrandSlug].name }} 套餐价格、优惠码与官方入口</strong>
          <small>查看完整月付/年付价目、限制说明及官方跳转</small>
        </a>
        <a v-for="cmp in comparisonsForBrand" :key="cmp.url" :href="cmp.url" class="jc-card jc-backlink-card">
          <span class="jc-tag">品牌横向对比</span>
          <strong>{{ cmp.title }}</strong>
          <small>{{ cmp.comparisonAngle }}</small>
        </a>
        <a v-for="peer in relatedPeerReviews" :key="peer.slug" :href="`/reviews/${peer.slug}/`" class="jc-card jc-backlink-card">
          <span class="jc-tag">同类品牌评测</span>
          <strong>{{ peer.name }} 深度评测</strong>
          <small>{{ peer.positioning }}</small>
        </a>
      </div>
    </div>

    <!-- 品牌对比页 (/compare/<a-vs-b>/) 自动连接双品牌评测 + 商业详情 + 其他对比 -->
    <div v-if="currentComparison" class="jc-backlink-block">
      <h4>双品牌完整评测与套餐注册详情直达</h4>
      <div class="jc-backlink-grid">
        <a v-if="BRAND_BY_SLUG[currentComparison.brandA]" :href="`/reviews/${currentComparison.brandA}/`" class="jc-card jc-backlink-card">
          <span class="jc-tag">深度评测 A</span>
          <strong>{{ BRAND_BY_SLUG[currentComparison.brandA].name }} 独立评测</strong>
          <small>查看节点架构、实测与风险边界</small>
        </a>
        <a v-if="BRAND_BY_SLUG[currentComparison.brandA]" :href="`/brands/${currentComparison.brandA}/`" class="jc-card jc-backlink-card jc-backlink-highlight">
          <span class="jc-tag">套餐与注册 A</span>
          <strong>{{ BRAND_BY_SLUG[currentComparison.brandA].name }} 价格与官方入口</strong>
          <small>优惠码与套餐详情卡片</small>
        </a>
        <a v-if="BRAND_BY_SLUG[currentComparison.brandB]" :href="`/reviews/${currentComparison.brandB}/`" class="jc-card jc-backlink-card">
          <span class="jc-tag">深度评测 B</span>
          <strong>{{ BRAND_BY_SLUG[currentComparison.brandB].name }} 独立评测</strong>
          <small>查看节点架构、实测与风险边界</small>
        </a>
        <a v-if="BRAND_BY_SLUG[currentComparison.brandB]" :href="`/brands/${currentComparison.brandB}/`" class="jc-card jc-backlink-card jc-backlink-highlight">
          <span class="jc-tag">套餐与注册 B</span>
          <strong>{{ BRAND_BY_SLUG[currentComparison.brandB].name }} 价格与官方入口</strong>
          <small>优惠码与套餐详情卡片</small>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.jc-auto-backlink {
  margin: 28px 0 10px;
  padding-top: 20px;
  border-top: 1px solid var(--vp-c-divider);
}
.jc-backlink-block + .jc-backlink-block {
  margin-top: 20px;
}
.jc-backlink-block h4 {
  margin: 0 0 12px;
  font-size: 15px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.jc-backlink-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
}
.jc-backlink-card {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 12px 14px;
  text-decoration: none !important;
}
.jc-backlink-highlight {
  border-left: 3px solid var(--vp-c-brand-1);
}
.jc-tag {
  font-size: 11.5px;
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.jc-backlink-card strong {
  font-size: 13.5px;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}
.jc-backlink-card small {
  font-size: 12px;
  line-height: 1.45;
  color: var(--vp-c-text-3);
}
</style>
