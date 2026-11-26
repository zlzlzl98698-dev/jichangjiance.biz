<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vitepress';

const route = useRoute();
const openIndex = ref<number | null>(null);

interface NavSubItem {
  text: string;
  link: string;
}

interface NavGroup {
  title: string;
  items: NavSubItem[];
}

interface TopPillar {
  text: string;
  link: string;
  match: RegExp;
  groups: NavGroup[];
}

const pillars: TopPillar[] = [
  {
    text: '机场推荐',
    link: '/recommend/',
    match: /^\/recommend\//,
    groups: [
      {
        title: '推荐专题入口',
        items: [
          { text: '机场推荐总览', link: '/recommend/' },
          { text: '机场性能排行与分组', link: '/recommend/ranking/' },
          { text: '靠谱与稳定机场', link: '/recommend/stable-airports/' }
        ]
      },
      {
        title: '场景与速度筛选',
        items: [
          { text: '高速与低延迟机场', link: '/recommend/high-speed/' },
          { text: '老牌与高性价比机场', link: '/recommend/veteran-airports/' },
          { text: '新手机场与备用机场', link: '/recommend/beginner-friendly/' }
        ]
      }
    ]
  },
  {
    text: '价格套餐',
    link: '/pricing/',
    match: /^\/pricing\//,
    groups: [
      {
        title: '价格与计费',
        items: [
          { text: '价格与套餐对比总览', link: '/pricing/' },
          { text: '便宜机场与入门对比', link: '/pricing/cheap-airports/' },
          { text: '一元与一分机场解析', link: '/pricing/one-yuan-airports/' }
        ]
      },
      {
        title: '周期与成本核算',
        items: [
          { text: '月付 vs 年付对比', link: '/pricing/monthly-vs-annual/' },
          { text: '不限时流量包专题', link: '/pricing/unlimited-traffic/' },
          { text: '每 GB 成本与倍率', link: '/pricing/cost-per-gb/' }
        ]
      }
    ]
  },
  {
    text: '机场品牌',
    link: '/brands/',
    match: /^\/brands\//,
    groups: [
      {
        title: '品牌数据库',
        items: [
          { text: '31 家机场品牌库', link: '/brands/' },
          { text: '首要主推：光速云评测', link: '/brands/guangsuyun/' },
          { text: '横向对比工作台', link: '/lab/reports/' }
        ]
      },
      {
        title: '重点品牌档案',
        items: [
          { text: '暮光加速评测', link: '/brands/muguang/' },
          { text: '飞猫云评测', link: '/brands/feimao/' },
          { text: '微风网络评测', link: '/brands/weifeng/' },
          { text: '无忧链接评测', link: '/brands/wuyou/' },
          { text: 'Firefly 评测', link: '/brands/firefly/' }
        ]
      }
    ]
  },
  {
    text: 'VPN加速',
    link: '/vpn/',
    match: /^\/vpn\//,
    groups: [
      {
        title: 'VPN 与代理',
        items: [
          { text: 'VPN 与加速器首页', link: '/vpn/' },
          { text: 'VPN 推荐与软件评测', link: '/vpn/vpn-reviews/' },
          { text: 'VPN 与网络代理区别', link: '/vpn/vpn-vs-proxy/' }
        ]
      },
      {
        title: '安全与加速',
        items: [
          { text: '免费 VPN 风险分析', link: '/vpn/free-vpn/' },
          { text: '手机/安卓/Windows VPN', link: '/vpn/mobile-desktop-vpn/' },
          { text: '游戏加速器性能对比', link: '/vpn/game-accelerators/' }
        ]
      }
    ]
  },
  {
    text: '客户端',
    link: '/clients/',
    match: /^\/clients\//,
    groups: [
      {
        title: '六大平台',
        items: [
          { text: '客户端总库', link: '/clients/' },
          { text: 'Windows / macOS', link: '/clients/windows/' },
          { text: 'Android / iOS', link: '/clients/android/' },
          { text: 'Linux / OpenWrt', link: '/clients/openwrt/' }
        ]
      },
      {
        title: '核心软件',
        items: [
          { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev/' },
          { text: 'Mihomo / sing-box', link: '/clients/mihomo/' },
          { text: 'v2rayN / Shadowrocket', link: '/clients/shadowrocket/' }
        ]
      }
    ]
  },
  {
    text: 'AI流媒体',
    link: '/services/',
    match: /^\/services\//,
    groups: [
      {
        title: 'AI 服务兼容性',
        items: [
          { text: 'AI 与流媒体检测中心', link: '/services/' },
          { text: 'ChatGPT 机场检测', link: '/services/chatgpt/' },
          { text: 'Claude / Gemini 检测', link: '/services/claude/' },
          { text: 'AI 访问异常诊断', link: '/services/ai-testing/' }
        ]
      },
      {
        title: '流媒体与 IP 解锁',
        items: [
          { text: 'Netflix 解锁检测', link: '/services/netflix/' },
          { text: 'YouTube 加速与送中', link: '/services/youtube/' },
          { text: 'Disney+ / TikTok 矩阵', link: '/services/streaming-matrix/' }
        ]
      }
    ]
  },
  {
    text: '线路节点',
    link: '/network/',
    match: /^\/network\//,
    groups: [
      {
        title: '线路与测试',
        items: [
          { text: '线路与节点专题首页', link: '/network/' },
          { text: 'IEPL vs IPLC 专线区别', link: '/network/iepl-vs-iplc/' },
          { text: 'BGP 中转与直连', link: '/network/transit-vs-direct/' },
          { text: '晚高峰性能检测专题', link: '/network/peak-hours/' }
        ]
      },
      {
        title: '地区与实验室',
        items: [
          { text: '香港节点延迟对比', link: '/network/hong-kong/' },
          { text: '日本与新加坡节点', link: '/network/japan-singapore/' },
          { text: '进入检测实验室 (/lab/)', link: '/lab/' }
        ]
      }
    ]
  },
  {
    text: '使用教程',
    link: '/guides/',
    match: /^\/guides\//,
    groups: [
      {
        title: '配置基础',
        items: [
          { text: '使用教程文档中心', link: '/guides/' },
          { text: '机场订阅导入教程', link: '/guides/subscription-import/' },
          { text: 'Clash 分流与 TUN 模式', link: '/guides/clash-rules/' }
        ]
      },
      {
        title: '自测方法',
        items: [
          { text: '测速工具使用教程', link: '/guides/network-testing-tools/' },
          { text: 'DNS 与 IP 查询', link: '/guides/dns-and-ip-check/' },
          { text: '诊断报告解读', link: '/guides/report-reading/' }
        ]
      }
    ]
  },
  {
    text: '故障排查',
    link: '/troubleshooting/',
    match: /^\/troubleshooting\//,
    groups: [
      {
        title: '连接与解析',
        items: [
          { text: '故障排查首页', link: '/troubleshooting/' },
          { text: '节点与全部超时排查', link: '/troubleshooting/node-timeout/' },
          { text: '订阅失败与 DNS 错误', link: '/troubleshooting/subscription-failed/' }
        ]
      },
      {
        title: '性能与客户端',
        items: [
          { text: '速度慢与高延迟排查', link: '/troubleshooting/slow-speed-high-latency/' },
          { text: '丢包断连与 TUN 故障', link: '/troubleshooting/packet-loss-disconnect/' },
          { text: 'AI 与流媒体不可用', link: '/troubleshooting/service-blocked/' }
        ]
      }
    ]
  },
  {
    text: '风险替代',
    link: '/risk/',
    match: /^\/risk\//,
    groups: [
      {
        title: '风险核查',
        items: [
          { text: '风险与替代首页', link: '/risk/' },
          { text: '跑路判定与证据边界', link: '/risk/exit-scam/' },
          { text: '避坑与免费机场风险', link: '/risk/avoid-pitfalls/' }
        ]
      },
      {
        title: '消费与迁移',
        items: [
          { text: '年付不限时与退款', link: '/risk/annual-and-unlimited-risks/' },
          { text: '订阅安全与客户端防伪', link: '/risk/subscription-security/' },
          { text: '替代方案与迁移', link: '/risk/alternatives/' }
        ]
      }
    ]
  }
];
</script>

<template>
  <nav class="jc-desktop-nav" aria-label="十大核心专题主导航">
    <div
      v-for="(pillar, idx) in pillars"
      :key="pillar.link"
      class="jc-nav-item"
      :class="{ active: pillar.match.test(route.path), open: openIndex === idx }"
      @mouseenter="openIndex = idx"
      @mouseleave="openIndex = null"
    >
      <div class="jc-nav-trigger">
        <a :href="pillar.link" class="jc-nav-link">{{ pillar.text }}</a>
        <button
          type="button"
          class="jc-nav-caret"
          :aria-label="`展开 ${pillar.text} 子菜单`"
          :aria-expanded="openIndex === idx"
          @click="openIndex = openIndex === idx ? null : idx"
        >
          ▾
        </button>
      </div>

      <div v-show="openIndex === idx" class="jc-nav-dropdown">
        <div v-for="grp in pillar.groups" :key="grp.title" class="jc-nav-group">
          <div class="jc-nav-group-title">{{ grp.title }}</div>
          <a
            v-for="sub in grp.items"
            :key="sub.link"
            :href="sub.link"
            class="jc-nav-sublink"
            @click="openIndex = null"
          >
            {{ sub.text }}
          </a>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.jc-desktop-nav {
  display: none;
  align-items: center;
  gap: 2px;
  margin-right: 12px;
}

@media (min-width: 960px) {
  .jc-desktop-nav {
    display: flex;
  }
}

.jc-nav-item {
  position: relative;
}

.jc-nav-trigger {
  display: inline-flex;
  align-items: center;
  height: var(--vp-nav-height);
  padding: 0 5px;
}

@media (min-width: 1280px) {
  .jc-nav-trigger {
    padding: 0 7px;
  }
}

.jc-nav-link {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.15s;
}

.jc-nav-item.active .jc-nav-link,
.jc-nav-link:hover {
  color: var(--vp-c-brand-1);
}

.jc-nav-caret {
  background: none;
  border: none;
  padding: 0 2px;
  font-size: 10px;
  color: var(--vp-c-text-3);
  cursor: pointer;
  line-height: 1;
}

.jc-nav-dropdown {
  position: absolute;
  top: calc(var(--vp-nav-height) - 8px);
  left: 0;
  min-width: 230px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.14);
  z-index: 60;
}

.jc-nav-group + .jc-nav-group {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--vp-c-divider);
}

.jc-nav-group-title {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--vp-c-text-3);
  padding: 0 8px 4px;
}

.jc-nav-sublink {
  display: block;
  padding: 5px 8px;
  border-radius: 6px;
  font-size: 13px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  white-space: nowrap;
}

.jc-nav-sublink:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
}
</style>
