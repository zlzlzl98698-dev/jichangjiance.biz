<script setup lang="ts">
import { computed } from 'vue';
import { BRAND_BY_SLUG } from '../../../../data/brands';

const props = defineProps<{
  slug: string;
}>();

const brand = computed(() => BRAND_BY_SLUG[props.slug]);
const records = computed(() => brand.value?.latencyRecords || []);
const maxSpeed = computed(() => {
  const speeds = records.value.map((r) => r.downloadMbps || 0);
  return Math.max(...speeds, 550);
});
const maxLatency = computed(() => {
  const lats = records.value.map((r) => r.latencyMs || 0);
  return Math.max(...lats, 200);
});
</script>

<template>
  <div v-if="brand" class="jc-observatory-panel">
    <div class="jc-observatory-header">
      <div>
        <h4>{{ brand.name }} · 节点延迟与下载速率基准图</h4>
        <span class="jc-sub-meta">
          {{
            records.length
              ? `记录日期：${records[0].testDate} · 条件：${records[0].condition}`
              : '状态：未提供逐地区可比延迟/下载数据'
          }}
        </span>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="jc-badge" :class="records.length ? 'jc-badge--historical' : 'jc-badge--not-tested'">
          <span class="jc-badge-dot"></span>
          {{ records.length ? 'Historical Data' : 'Not Tested' }}
        </span>
        <span class="jc-watermark">机场检测 / jichangjiance.biz</span>
      </div>
    </div>

    <div v-if="records.length" class="jc-chart-body">
      <div class="jc-svg-bars">
        <div v-for="r in records" :key="r.region" class="jc-bar-row">
          <div class="jc-bar-region">{{ r.region }}</div>
          <div class="jc-bar-tracks">
            <div class="jc-track">
              <div
                class="jc-fill-speed"
                :style="{
                  width: `${Math.max(4, Math.round(((r.downloadMbps || 0) / maxSpeed) * 100))}%`,
                  background: brand.accentColor || '#38bdf8'
                }"
              ></div>
            </div>
            <div class="jc-track jc-track--lat">
              <div
                class="jc-fill-lat"
                :style="{ width: `${Math.max(5, Math.round(((r.latencyMs || 0) / maxLatency) * 100))}%` }"
              ></div>
            </div>
          </div>
          <div class="jc-bar-nums jc-mono">
            <span class="jc-num-speed">{{ r.downloadMbps !== null ? `${r.downloadMbps} Mbps` : '—' }}</span>
            <span class="jc-num-lat">{{ r.latencyMs !== null ? `${r.latencyMs} ms` : '—' }}</span>
          </div>
        </div>
      </div>

      <!-- 同步输出静态可索引 HTML 表格（SEO & GEO/AEO 核心要求） -->
      <div class="jc-table-scroll" style="margin-top:16px;">
        <table class="jc-dark-table">
          <thead>
            <tr>
              <th>节点地区</th>
              <th>延迟 (ms)</th>
              <th>下载速度 (Mbps)</th>
              <th>测试日期</th>
              <th>时段与限制说明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in records" :key="r.region">
              <td>{{ r.region }}</td>
              <td class="jc-mono">{{ r.latencyMs !== null ? `${r.latencyMs} ms` : '—' }}</td>
              <td class="jc-mono">{{ r.downloadMbps !== null ? `${r.downloadMbps} Mbps` : '—' }}</td>
              <td class="jc-mono">{{ r.testDate }}</td>
              <td>{{ r.condition }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-else class="jc-no-data">
      <p>当前资料尚未收录 <strong>{{ brand.name }}</strong> 的五地区标准化延迟与下载速率数值表。</p>
      <p class="jc-no-data-sub">遵循「无数据不制假图」准则，本站不生成模拟测速曲线；若存在 2026-08-11 原始测速图，请查看下方原始截图证据面板。</p>
    </div>
  </div>
</template>

<style scoped>
.jc-sub-meta {
  font-size: 12px;
  color: #94a3b8;
}
.jc-svg-bars {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.jc-bar-row {
  display: grid;
  grid-template-columns: 72px 1fr 150px;
  align-items: center;
  gap: 12px;
}
@media (max-width: 640px) {
  .jc-bar-row {
    grid-template-columns: 56px 1fr;
  }
  .jc-bar-nums {
    grid-column: span 2;
  }
}
.jc-bar-region {
  font-weight: 600;
  font-size: 13.5px;
  color: #f8fafc;
}
.jc-bar-tracks {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.jc-track {
  height: 10px;
  background: #1e293b;
  border-radius: 999px;
  overflow: hidden;
}
.jc-track--lat {
  height: 6px;
}
.jc-fill-speed {
  height: 100%;
  border-radius: 999px;
}
.jc-fill-lat {
  height: 100%;
  background: #f59e0b;
  border-radius: 999px;
}
.jc-bar-nums {
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
}
.jc-num-speed { color: #38bdf8; }
.jc-num-lat { color: #fbbf24; }
.jc-dark-table {
  width: 100%;
  border-collapse: collapse;
  color: #e2e8f0;
  font-size: 13px;
}
.jc-dark-table th,
.jc-dark-table td {
  border: 1px solid #1e293b;
  padding: 8px 10px;
  text-align: left;
}
.jc-dark-table th {
  background: #0f172a;
  color: #cbd5e1;
}
.jc-no-data {
  padding: 18px;
  background: rgba(15, 23, 42, 0.7);
  border: 1px dashed #334155;
  border-radius: 8px;
  color: #cbd5e1;
}
.jc-no-data-sub {
  font-size: 12.5px;
  color: #94a3b8;
  margin-bottom: 0;
}
</style>
