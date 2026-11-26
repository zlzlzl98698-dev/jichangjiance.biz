<script setup lang="ts">
import { computed, ref } from 'vue';

const props = withDefaults(
  defineProps<{
    mode?: 'latency' | 'analyzer' | 'all';
  }>(),
  {
    mode: 'all'
  }
);

interface SampleResult {
  index: number;
  target: string;
  httpRttMs: number | null;
  status: string;
  timestamp: string;
}

const authorizedTargets = [
  { label: '本站静态端点 (/favicon.svg · 同源连接参考)', url: '/favicon.svg' },
  { label: '本站robots端点 (/robots.txt · 小文本响应参考)', url: '/robots.txt' },
  { label: '本站测速清单 (/images/speedtests/speedtest-manifest.json · ~5KB)', url: '/images/speedtests/speedtest-manifest.json' }
];

const selectedTarget = ref(authorizedTargets[0].url);
const sampleCount = ref(5);
const running = ref(false);
const results = ref<SampleResult[]>([]);

const rawInput = ref(
`香港,22,529
台湾,41,114
新加坡,46,387
日本,57,135
美国,143,18`
);

const parsedSummary = computed(() => {
  const lines = rawInput.value
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const rows: Array<{ region: string; latencyMs: number; speedMbps: number }> = [];
  for (const line of lines) {
    const parts = line.split(/[,\t，]+/).map((p) => p.trim());
    if (parts.length >= 3) {
      const lat = Number(parts[1].replace(/ms/i, ''));
      const spd = Number(parts[2].replace(/mbps/i, ''));
      if (!Number.isNaN(lat) && !Number.isNaN(spd)) {
        rows.push({ region: parts[0], latencyMs: lat, speedMbps: spd });
      }
    }
  }
  if (!rows.length) return null;
  const lats = [...rows].map((r) => r.latencyMs).sort((a, b) => a - b);
  const spds = [...rows].map((r) => r.speedMbps).sort((a, b) => a - b);
  const medianLat = lats[Math.floor(lats.length / 2)];
  const avgLat = Number((lats.reduce((a, b) => a + b, 0) / lats.length).toFixed(1));
  const avgSpd = Number((spds.reduce((a, b) => a + b, 0) / spds.length).toFixed(1));
  const maxSpd = Math.max(...spds);
  return { rows, medianLat, avgLat, avgSpd, maxSpd };
});

const httpStats = computed(() => {
  const valid = results.value.map((r) => r.httpRttMs).filter((v): v is number => v !== null);
  if (!valid.length) return null;
  const sorted = [...valid].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[sorted.length - 1];
  const avg = Number((valid.reduce((a, b) => a + b, 0) / valid.length).toFixed(1));
  const p50 = sorted[Math.floor(sorted.length / 2)];
  const jitter = Number(
    (valid.reduce((acc, v) => acc + Math.abs(v - avg), 0) / valid.length).toFixed(1)
  );
  return { min, max, avg, p50, jitter, count: valid.length };
});

async function runHttpTiming() {
  if (running.value) return;
  running.value = true;
  results.value = [];
  const count = Math.min(Math.max(sampleCount.value, 1), 10);

  for (let i = 1; i <= count; i++) {
    const start = performance.now();
    try {
      const sep = selectedTarget.value.includes('?') ? '&' : '?';
      const resp = await fetch(`${selectedTarget.value}${sep}_t=${Date.now()}_${i}`, {
        cache: 'no-store'
      });
      await resp.arrayBuffer();
      const elapsed = Number((performance.now() - start).toFixed(1));
      results.value.push({
        index: i,
        target: selectedTarget.value,
        httpRttMs: elapsed,
        status: `HTTP ${resp.status}`,
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false })
      });
    } catch {
      results.value.push({
        index: i,
        target: selectedTarget.value,
        httpRttMs: null,
        status: '请求失败/超时',
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false })
      });
    }
  }
  running.value = false;
}

function downloadLocalReport() {
  const payload = {
    generatedBy: '机场检测 jichangjiance.biz 本地静态诊断工具',
    generatedAt: new Date().toISOString(),
    httpTimingWarning: 'HTTP 响应时间包含网络传输、连接建立与服务端处理，并非原生 ICMP Ping',
    httpSamples: results.value,
    httpSummary: httpStats.value,
    parsedLocalRows: parsedSummary.value
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `jichangjiance-local-report-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
</script>

<template>
  <div class="jc-observatory-panel jc-lab-tool">
    <div class="jc-observatory-header">
      <div>
        <h4>浏览器本地静态检测与数据解析工具</h4>
        <span style="font-size:12px;color:#94a3b8;">
          安全边界：仅探测授权的静态站点端点，不建立公共任意目标扫描代理，不上传订阅链接、凭证或节点密码
        </span>
      </div>
      <span class="jc-watermark">机场检测 / jichangjiance.biz</span>
    </div>

    <div v-if="mode !== 'analyzer'" class="jc-lab-block">
      <h5>1. 授权端点 HTTP 响应耗时采样（非原生 ICMP Ping）</h5>
      <p class="jc-lab-note">
        口径说明：浏览器 Fetch 测量的是完整 HTTP 请求耗时（含 TCP/TLS 握手与服务端响应），数值通常高于系统原生 ICMP Ping，可用于对比本地出口在连续采样下的波动（抖动趋势）。
      </p>
      <div class="jc-lab-controls">
        <select v-model="selectedTarget">
          <option v-for="t in authorizedTargets" :key="t.url" :value="t.url">{{ t.label }}</option>
        </select>
        <label style="display:flex;align-items:center;gap:6px;font-size:13px;">
          采样次数：
          <input v-model.number="sampleCount" type="number" min="1" max="10" style="width:64px;" />
        </label>
        <button type="button" class="jc-btn-primary" :disabled="running" @click="runHttpTiming">
          {{ running ? '正在连续采样...' : '开始授权 HTTP 耗时采样' }}
        </button>
      </div>

      <div v-if="httpStats" class="jc-lab-stats jc-mono">
        <span>成功次数：{{ httpStats.count }}</span>
        <span>最小：{{ httpStats.min }} ms</span>
        <span>中位 P50：{{ httpStats.p50 }} ms</span>
        <span>均值：{{ httpStats.avg }} ms</span>
        <span>最大：{{ httpStats.max }} ms</span>
        <span>平均偏差抖动：{{ httpStats.jitter }} ms</span>
      </div>

      <div v-if="results.length" class="jc-table-scroll" style="margin-top:10px;">
        <table class="jc-lab-table">
          <thead>
            <tr>
              <th>#</th>
              <th>授权端点</th>
              <th>状态</th>
              <th>HTTP 耗时 (ms)</th>
              <th>本地时间</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in results" :key="r.index">
              <td class="jc-mono">{{ r.index }}</td>
              <td class="jc-mono">{{ r.target }}</td>
              <td>{{ r.status }}</td>
              <td class="jc-mono">{{ r.httpRttMs !== null ? `${r.httpRttMs} ms` : '失败' }}</td>
              <td class="jc-mono">{{ r.timestamp }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="mode !== 'latency'" class="jc-lab-block" style="margin-top:18px;">
      <h5>2. 本地测试记录整理与均值/中位数核算器（纯离线浏览器运算）</h5>
      <p class="jc-lab-note">
        可将您在 Clash / v2rayN / Speedtest 测得的「地区,延迟ms,下载Mbps」贴入下方（仅在当前浏览器内存中计算，不会发送至任何服务器），快速核算中位数与均值并导出 JSON 档案。
      </p>
      <textarea v-model="rawInput" rows="5" class="jc-lab-textarea jc-mono" aria-label="本地测速数据输入"></textarea>
      <div v-if="parsedSummary" class="jc-lab-stats jc-mono" style="margin-top:10px;">
        <span>有效样本：{{ parsedSummary.rows.length }} 条</span>
        <span>延迟均值：{{ parsedSummary.avgLat }} ms</span>
        <span>延迟中位数：{{ parsedSummary.medianLat }} ms</span>
        <span>下载均值：{{ parsedSummary.avgSpd }} Mbps</span>
        <span>峰值下载：{{ parsedSummary.maxSpd }} Mbps</span>
      </div>
      <div style="margin-top:10px;">
        <button type="button" class="jc-btn-secondary" @click="downloadLocalReport">
          导出本地检测记录 (.json)
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jc-lab-block h5 {
  margin: 0 0 6px;
  color: #f8fafc;
  font-size: 15px;
}
.jc-lab-note {
  font-size: 12.5px;
  color: #94a3b8;
  margin: 0 0 10px;
}
.jc-lab-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.jc-lab-controls select,
.jc-lab-controls input {
  padding: 7px 10px;
  border-radius: 6px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #f8fafc;
  font-size: 13px;
}
.jc-lab-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  padding: 10px 12px;
  margin-top: 12px;
  background: rgba(37, 99, 235, 0.14);
  border: 1px solid rgba(59, 130, 246, 0.35);
  border-radius: 8px;
  font-size: 12.5px;
  color: #e0f2fe;
}
.jc-lab-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12.5px;
  color: #e2e8f0;
}
.jc-lab-table th,
.jc-lab-table td {
  border: 1px solid #1e293b;
  padding: 6px 9px;
}
.jc-lab-table th {
  background: #0f172a;
}
.jc-lab-textarea {
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #f8fafc;
  font-size: 13px;
}
</style>
