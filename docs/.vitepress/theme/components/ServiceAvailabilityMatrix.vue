<script setup lang="ts">
import { computed } from 'vue';
import { BRAND_BY_SLUG, BRANDS } from '../../../../data/brands';
import type { ServiceCompatibility } from '../../../../data/types';

const props = defineProps<{
  slug?: string;
  mode?: 'brand' | 'matrix';
}>();

const brand = computed(() => (props.slug ? BRAND_BY_SLUG[props.slug] : undefined));

function statusBadgeClass(status: ServiceCompatibility['status']) {
  if (status === 'measured-supported') return 'jc-badge--measured';
  if (status === 'vendor-supported') return 'jc-badge--vendor';
  if (status === 'partial') return 'jc-badge--partial';
  if (status === 'failed') return 'jc-badge--unavailable';
  return 'jc-badge--not-tested';
}

const matrixBrands = computed(() => BRANDS.slice(0, 15));
const servicesList: ServiceCompatibility['service'][] = [
  'ChatGPT',
  'Claude',
  'Gemini',
  'Netflix',
  'Disney+',
  'YouTube',
  'TikTok',
  'HBO Max',
  'Spotify'
];
</script>

<template>
  <div v-if="mode !== 'matrix' && brand" class="jc-observatory-panel">
    <div class="jc-observatory-header">
      <div>
        <h4>{{ brand.name }} · AI 与流媒体服务可用性矩阵</h4>
        <span style="font-size:12px;color:#94a3b8;">严格区分「已测试支持」「资料标注支持」「部分支持」「实测失败」与「未测试」</span>
      </div>
      <span class="jc-watermark">机场检测 / jichangjiance.biz</span>
    </div>

    <div class="jc-svc-grid">
      <div v-for="item in brand.serviceAvailability" :key="item.service" class="jc-svc-cell">
        <div class="jc-svc-top">
          <strong>{{ item.service }}</strong>
          <span class="jc-badge" :class="statusBadgeClass(item.status)">
            <span class="jc-badge-dot"></span>
            {{ item.label }}
          </span>
        </div>
        <p v-if="item.note" class="jc-svc-note">{{ item.note }}</p>
      </div>
    </div>

    <!-- 同步静态表格输出，便于 AI 与搜索引擎直接提取 -->
    <div class="jc-table-scroll" style="margin-top:14px;">
      <table class="jc-svc-table">
        <thead>
          <tr>
            <th>目标服务</th>
            <th>兼容性分级</th>
            <th>依据与条件说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in brand.serviceAvailability" :key="item.service">
            <td><strong>{{ item.service }}</strong></td>
            <td>{{ item.label }}</td>
            <td>{{ item.note || '依据归档品牌资料标注，建议结合节点出口 IP 实测' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div v-else class="jc-observatory-panel">
    <div class="jc-observatory-header">
      <div>
        <h4>多品牌 AI 与流媒体兼容性对比矩阵（前 15 重点品牌）</h4>
        <span style="font-size:12px;color:#94a3b8;">注：标注「资料标注」者尚未全部通过独立脚本复测；无忧链接与光速云含实测证据</span>
      </div>
      <span class="jc-watermark">机场检测 / jichangjiance.biz</span>
    </div>
    <div class="jc-table-scroll">
      <table class="jc-svc-table">
        <thead>
          <tr>
            <th>品牌</th>
            <th v-for="s in servicesList" :key="s">{{ s }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in matrixBrands" :key="b.brandId">
            <td><a :href="`/brands/${b.slug}/`" style="color:#60a5fa;font-weight:600;">{{ b.name }}</a></td>
            <td v-for="s in servicesList" :key="s">
              <span
                class="jc-badge"
                :class="statusBadgeClass(b.serviceAvailability.find((x) => x.service === s)?.status || 'not-tested')"
              >
                {{ b.serviceAvailability.find((x) => x.service === s)?.label || '未测试' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.jc-svc-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 10px;
}
.jc-svc-cell {
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid #1e293b;
  border-radius: 8px;
  padding: 10px 12px;
}
.jc-svc-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.jc-svc-top strong {
  color: #f8fafc;
  font-size: 14px;
}
.jc-svc-note {
  margin: 6px 0 0;
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.45;
}
.jc-svc-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12.5px;
  color: #e2e8f0;
}
.jc-svc-table th,
.jc-svc-table td {
  border: 1px solid #1e293b;
  padding: 7px 9px;
  text-align: left;
}
.jc-svc-table th {
  background: #0f172a;
}
</style>
