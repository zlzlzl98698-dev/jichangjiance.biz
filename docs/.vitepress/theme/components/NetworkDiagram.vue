<script setup lang="ts">
import { computed } from 'vue';
import { BRAND_BY_SLUG } from '../../../../data/brands';

const props = defineProps<{
  slug?: string;
  title?: string;
}>();

const brand = computed(() => (props.slug ? BRAND_BY_SLUG[props.slug] : undefined));
const accent = computed(() => brand.value?.accentColor || '#38bdf8');
const lineLabel = computed(() => brand.value?.lineTypes[0] || 'IEPL / IPLC 专线或 BGP 中转隧道');
const protoLabel = computed(() => brand.value?.protocols[0] || 'VLESS / Trojan / Shadowsocks');
</script>

<template>
  <div class="jc-observatory-panel">
    <div class="jc-observatory-header">
      <div>
        <h4>{{ title || (brand ? `${brand.name} · 概念网络链路观测示意` : '代理传输路径概念拓扑示意') }}</h4>
        <span style="font-size:12px;color:#94a3b8;">
          概念声明：未经内部路由 Traceroute 审计的拓扑仅作技术概念示意，不代表品牌真实内部物理结构
        </span>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <span class="jc-badge jc-badge--vendor"><span class="jc-badge-dot"></span>Conceptual Diagram</span>
        <span class="jc-watermark">机场检测 / jichangjiance.biz</span>
      </div>
    </div>

    <div class="jc-diagram-wrap">
      <svg viewBox="0 0 880 180" class="jc-topology-svg" role="img" aria-label="概念网络链路拓扑图">
        <defs>
          <marker id="jc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" :fill="accent" />
          </marker>
        </defs>

        <!-- 节点框 1 -->
        <rect x="14" y="42" width="150" height="84" rx="10" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
        <text x="89" y="72" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">用户终端设备</text>
        <text x="89" y="94" text-anchor="middle" fill="#94a3b8" font-size="11">PC / 手机 / OpenWrt</text>
        <text x="89" y="112" text-anchor="middle" fill="#60a5fa" font-size="10.5">{{ protoLabel.slice(0, 18) }}</text>

        <!-- 连线 1 -->
        <line x1="164" y1="84" x2="232" y2="84" stroke="#64748b" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#jc-arrow)" />
        <text x="198" y="72" text-anchor="middle" fill="#94a3b8" font-size="10">本地公网</text>

        <!-- 节点框 2 -->
        <rect x="238" y="42" width="166" height="84" rx="10" fill="#0f172a" :stroke="accent" stroke-width="1.8" />
        <text x="321" y="72" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">境内入口 / BGP 接入</text>
        <text x="321" y="94" text-anchor="middle" fill="#94a3b8" font-size="11">三网调度 / 加密转发</text>
        <text x="321" y="112" text-anchor="middle" fill="#cbd5e1" font-size="10.5">入口承载区（资料概念）</text>

        <!-- 专线粗实线 2 -->
        <line x1="404" y1="84" x2="504" y2="84" :stroke="accent" stroke-width="4" marker-end="url(#jc-arrow)" />
        <text x="454" y="68" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="600">跨境传输段</text>
        <text x="454" y="106" text-anchor="middle" fill="#94a3b8" font-size="10">{{ lineLabel.slice(0, 14) }}</text>

        <!-- 节点框 3 -->
        <rect x="510" y="42" width="164" height="84" rx="10" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
        <text x="592" y="72" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">海外落地出口</text>
        <text x="592" y="94" text-anchor="middle" fill="#94a3b8" font-size="11">HK / JP / SG / TW / US</text>
        <text x="592" y="112" text-anchor="middle" fill="#4ade80" font-size="10.5">出口 IP 地区属性决定解锁</text>

        <!-- 连线 3 -->
        <line x1="674" y1="84" x2="722" y2="84" stroke="#64748b" stroke-width="2" marker-end="url(#jc-arrow)" />

        <!-- 节点框 4 -->
        <rect x="728" y="42" width="138" height="84" rx="10" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
        <text x="797" y="72" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">目标海外服务</text>
        <text x="797" y="94" text-anchor="middle" fill="#94a3b8" font-size="11">AI / 流媒体 / 常规Web</text>
        <text x="797" y="112" text-anchor="middle" fill="#cbd5e1" font-size="10.5">受风控与 IP 质量约束</text>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.jc-diagram-wrap {
  overflow-x: auto;
}
.jc-topology-svg {
  width: 100%;
  min-width: 680px;
  height: auto;
  display: block;
}
</style>
