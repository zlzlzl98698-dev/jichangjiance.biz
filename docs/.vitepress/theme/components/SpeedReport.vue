<script setup lang="ts">
import { computed } from 'vue';
import { TEST_RECORDS } from '../../../../data/tests/tests';

const props = defineProps<{
  brandId?: string;
  testId?: string;
}>();

const matchedTests = computed(() => {
  if (props.testId) return TEST_RECORDS.filter((t) => t.testId === props.testId);
  if (props.brandId) return TEST_RECORDS.filter((t) => t.brandId === props.brandId);
  return TEST_RECORDS;
});

function toWebpDisplayUrl(origUrl: string | null): string | undefined {
  if (!origUrl) return undefined;
  return origUrl
    .replace('/images/speedtests/', '/images/webp/speedtests/')
    .replace('/images/guangsu-miaoko/', '/images/webp/guangsu-miaoko/')
    .replace(/\.(png|jpg|jpeg)$/i, '.webp');
}
</script>

<template>
  <div class="jc-speed-reports">
    <div v-if="matchedTests.length === 0" class="jc-observatory-panel">
      <div class="jc-observatory-header">
        <h4>原始测速截图与测试记录</h4>
        <span class="jc-badge jc-badge--not-tested"><span class="jc-badge-dot"></span>Not Tested</span>
      </div>
      <p style="margin:0;color:#94a3b8;font-size:13.5px;">
        当前资料库尚未收录该品牌的独立测速截图或脚本测试记录，已列入后续补测队列。
      </p>
    </div>

    <!-- 静态 GEO/SEO 可索引结构化汇总表（不依赖图片识别即可被爬虫完整读取） -->
    <div v-if="matchedTests.length > 0" class="jc-observatory-panel">
      <div class="jc-observatory-header">
        <div>
          <h4>测试记录结构化参数摘要表（{{ matchedTests.length }} 份归档）</h4>
          <span style="font-size:12px;color:#94a3b8;">
            将测试时间、工具、后端、协议与核心异常观察直接输出为静态 HTML 表格，避免关键事实仅锁在图片中
          </span>
        </div>
        <span class="jc-watermark">机场检测 / jichangjiance.biz</span>
      </div>

      <div class="jc-table-scroll">
        <table class="jc-dark-table">
          <thead>
            <tr>
              <th>品牌 / 批次</th>
              <th>测试时间 (CST)</th>
              <th>协议</th>
              <th>后端与工具</th>
              <th>采样与关键观察（含异常值保留）</th>
              <th>数据状态</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="t in matchedTests" :key="`tbl-${t.testId}`">
              <td><strong>{{ t.brandName }}</strong></td>
              <td class="jc-mono">{{ t.testDate }} {{ t.testTime }}</td>
              <td class="jc-mono">{{ t.connectionType }}</td>
              <td>{{ t.networkProvider }} · {{ t.clientName }}</td>
              <td>{{ t.serviceStatus }}</td>
              <td>{{ t.dataStatus }} ({{ t.reviewStatus }})</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-for="t in matchedTests" :key="t.testId" class="jc-observatory-panel">
      <div class="jc-observatory-header">
        <div>
          <h4>{{ t.brandName }} · {{ t.testTool }}</h4>
          <span class="jc-mono" style="font-size:12px;color:#94a3b8;">
            测试时间：{{ t.testDate }} {{ t.testTime }} ({{ t.timezone }}) · 协议：{{ t.connectionType }}
          </span>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <span class="jc-badge" :class="`jc-badge--${t.dataStatus === 'not-tested' ? 'not-tested' : t.dataStatus}`">
            <span class="jc-badge-dot"></span>
            {{ t.dataStatus === 'measured' ? 'Measured Data' : 'Historical Data' }}
          </span>
          <span class="jc-badge jc-badge--partial">审核状态：{{ t.reviewStatus }}</span>
          <span class="jc-watermark">机场检测 / jichangjiance.biz</span>
        </div>
      </div>

      <div class="jc-test-meta-grid">
        <div><span>测试节点范围：</span><strong>{{ t.nodeAlias }}</strong></div>
        <div><span>测试后端/环境：</span><strong>{{ t.networkProvider }}</strong></div>
        <div><span>测试工具版本：</span><strong class="jc-mono">{{ t.clientName }} {{ t.clientVersion }}</strong></div>
        <div><span>记录摘要：</span><strong>{{ t.serviceStatus }}</strong></div>
      </div>

      <div v-if="t.evidenceImage" class="jc-evidence-img-wrap">
        <picture>
          <source :srcset="toWebpDisplayUrl(t.evidenceImage)" type="image/webp" />
          <img
            :src="t.evidenceImage"
            :alt="t.evidenceAlt || `${t.brandName} ${t.testDate} 节点测速截图`"
            loading="lazy"
            class="jc-evidence-img"
          />
        </picture>
        <p class="jc-evidence-caption">
          图注：测试时间 {{ t.testDate }} {{ t.testTime }}（{{ t.timezone }}）。本图记录当次测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路，不代表长期表现或所有用户体验。来源：{{ t.sourceReference }} ·
          <a :href="t.evidenceImage" target="_blank" rel="noopener" style="color:#60a5fa;">查看原始只读高清原图 ↗</a>
        </p>
      </div>

      <div class="jc-test-notes">
        <div v-if="t.highlights.length">
          <strong>观察要点：</strong>
          <ul>
            <li v-for="(h, i) in t.highlights" :key="i">{{ h }}</li>
          </ul>
        </div>
        <div v-if="t.limitations.length" class="jc-limitations">
          <strong>数据局限与边界：</strong>
          <ul>
            <li v-for="(l, i) in t.limitations" :key="i">{{ l }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jc-test-meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
  font-size: 13px;
  margin-bottom: 14px;
  padding: 12px;
  background: rgba(15, 23, 42, 0.72);
  border-radius: 8px;
}
.jc-test-meta-grid span { color: #94a3b8; }
.jc-test-meta-grid strong { color: #f8fafc; font-weight: 500; }
.jc-evidence-img-wrap {
  margin: 14px 0;
  text-align: center;
}
.jc-evidence-img {
  max-width: 100%;
  max-height: 680px;
  width: auto;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #0f172a;
}
.jc-evidence-caption {
  font-size: 12px;
  color: #94a3b8;
  margin: 8px 0 0;
  text-align: left;
  line-height: 1.55;
}
.jc-test-notes {
  font-size: 13px;
  color: #cbd5e1;
}
.jc-test-notes ul {
  margin: 6px 0 10px;
  padding-left: 18px;
}
.jc-limitations {
  color: #fcd34d;
}
</style>
