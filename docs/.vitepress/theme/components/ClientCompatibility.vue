<script setup lang="ts">
import { computed, ref } from 'vue';
import { CLIENTS } from '../../../../data/clients/clients';
import { BRAND_BY_SLUG } from '../../../../data/brands';

const props = defineProps<{
  slug?: string;
  platformFilter?: 'Windows' | 'macOS' | 'Android' | 'iOS' | 'Linux' | 'OpenWrt';
}>();

const selectedPlatform = ref<string>(props.platformFilter || 'all');
const brand = computed(() => (props.slug ? BRAND_BY_SLUG[props.slug] : undefined));

const visibleClients = computed(() => {
  return CLIENTS.filter((c) => {
    if (selectedPlatform.value !== 'all' && !c.platforms.includes(selectedPlatform.value as any)) {
      return false;
    }
    return true;
  });
});

function statusLabel(s: string) {
  if (s === 'active') return '活跃维护';
  if (s === 'caution-limited') return '维护受限·警示';
  if (s === 'archive-or-verify') return '需核实维护状态';
  return '官方管理';
}
</script>

<template>
  <div class="jc-client-compat">
    <div v-if="brand" class="jc-brand-client-banner">
      <strong>{{ brand.name }} 客户端模式：</strong>
      <span>
        {{
          brand.thirdPartyClientSupport === 'supported'
            ? '支持 Clash / Shadowrocket 等第三方通用客户端订阅导入'
            : brand.thirdPartyClientSupport === 'not-supported'
              ? '仅限官方专属客户端登录使用（不支持第三方订阅导入）'
              : '资料未完整明确第三方订阅支持状态（下单前请向官方确认）'
        }}
      </span>
      <p class="jc-cc-note">{{ brand.clientModeNote }}</p>
    </div>

    <div v-if="!brand || brand.thirdPartyClientSupport !== 'not-supported'" class="jc-cc-wrap">
      <div class="jc-cc-bar">
        <strong>兼容客户端与项目状态参考（{{ visibleClients.length }} 款）</strong>
        <div v-if="!platformFilter" class="jc-cc-tabs">
          <button
            v-for="p in ['all', 'Windows', 'macOS', 'Android', 'iOS', 'Linux', 'OpenWrt']"
            :key="p"
            type="button"
            :class="{ active: selectedPlatform === p }"
            @click="selectedPlatform = p"
          >
            {{ p === 'all' ? '全平台' : p }}
          </button>
        </div>
      </div>

      <div class="jc-table-scroll">
        <table>
          <thead>
            <tr>
              <th>客户端 / 内核</th>
              <th>分类</th>
              <th>支持平台</th>
              <th>协议与内核</th>
              <th>维护状态核实</th>
              <th>详细文档</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in visibleClients" :key="c.clientId">
              <td><strong>{{ c.name }}</strong></td>
              <td>{{ c.category }}</td>
              <td>{{ c.platforms.join(' / ') }}</td>
              <td class="jc-mono">{{ c.cores.join(', ') }}</td>
              <td>
                <span class="jc-badge" :class="c.maintenanceStatus === 'active' ? 'jc-badge--measured' : 'jc-badge--partial'">
                  {{ statusLabel(c.maintenanceStatus) }}
                </span>
                <div class="jc-cc-sub">{{ c.maintenanceNote }}</div>
              </td>
              <td><a :href="c.docPath">查看说明</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jc-brand-client-banner {
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  margin-bottom: 14px;
}
.jc-cc-note {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.jc-cc-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.jc-cc-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.jc-cc-tabs button {
  padding: 3px 9px;
  border-radius: 5px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  font-size: 12px;
  cursor: pointer;
}
.jc-cc-tabs button.active {
  background: var(--vp-c-brand-1);
  color: #fff;
  border-color: var(--vp-c-brand-1);
}
.jc-cc-sub {
  font-size: 11.5px;
  color: var(--vp-c-text-3);
  margin-top: 3px;
}
</style>
