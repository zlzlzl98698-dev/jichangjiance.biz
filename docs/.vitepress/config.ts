import { defineConfig } from 'vitepress';
import fs from 'node:fs';
import path from 'node:path';
import { BRANDS } from '../../data/brands';
import { TERTIARY_ARTICLES, BRAND_COMPARISONS } from '../../data/articles/catalog';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://jichangjiance.biz').replace(/\/+$/, '');
const SITE_NAME = process.env.VITE_SITE_NAME || '机场检测';

const algoliaAppId = process.env.VITE_ALGOLIA_APP_ID?.trim();
const algoliaApiKey = process.env.VITE_ALGOLIA_API_KEY?.trim();
const algoliaIndexName = process.env.VITE_ALGOLIA_INDEX_NAME?.trim();
const hasAlgolia = Boolean(algoliaAppId && algoliaApiKey && algoliaIndexName);

const gscVerification = process.env.VITE_GSC_VERIFICATION?.trim();
const bingVerification = process.env.VITE_BING_VERIFICATION?.trim();
const shenmaVerification = process.env.VITE_SHENMA_VERIFICATION?.trim();
const baiduVerification = process.env.VITE_BAIDU_VERIFICATION?.trim();

const headTags: Array<[string, Record<string, string>]> = [
  ['link', { rel: 'icon', type: 'image/png', sizes: '64x64', href: '/favicon-avatar.png' }],
  ['link', { rel: 'icon', type: 'image/webp', href: '/images/site-avatar.webp' }],
  ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
  ['link', { rel: 'alternate', type: 'application/rss+xml', title: `${SITE_NAME} RSS Feed`, href: '/feed.xml' }],
  ['meta', { property: 'og:type', content: 'website' }],
  ['meta', { property: 'og:locale', content: 'zh_CN' }],
  ['meta', { property: 'og:site_name', content: SITE_NAME }],
  ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
];

if (gscVerification) {
  headTags.push(['meta', { name: 'google-site-verification', content: gscVerification }]);
}
if (bingVerification) {
  headTags.push(['meta', { name: 'msvalidate.01', content: bingVerification }]);
}
if (shenmaVerification) {
  headTags.push(['meta', { name: 'shenma-site-verification', content: shenmaVerification }]);
}
if (baiduVerification) {
  headTags.push(['meta', { name: 'baidu-site-verification', content: baiduVerification }]);
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: `:title | ${SITE_NAME} - 网络检测实验室与机场评测数据库`,
  description:
    '机场检测（jichangjiance.biz）是集网络检测实验室、节点性能测试数据库、31家机场深度评测与客户端技术文档于一体的中文网络观测平台。',
  cleanUrls: true,
  lastUpdated: true,
  metaChunk: true,
  head: headTags,

  sitemap: {
    hostname: SITE_URL,
    lastmodDateOnly: false,
    transformItems(items) {
      return items.filter(
        (item) =>
          !item.url.includes('404') &&
          !item.url.includes('/draft') &&
          !item.url.includes('/search')
      );
    }
  },

  markdown: {
    lineNumbers: true
  },

  transformPageData(pageData) {
    const relPath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '');
    const normalizedPath = relPath === '' ? '/' : `/${relPath.replace(/^\/+/, '')}${relPath.endsWith('/') ? '' : '/'}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;
    const pageTitle = pageData.frontmatter.title || pageData.title || SITE_NAME;
    const pageDesc =
      pageData.frontmatter.description ||
      '机场检测（jichangjiance.biz）提供节点测速方法、机场品牌实测档案、客户端文档与故障诊断。';

    pageData.frontmatter.head ??= [];
    if (pageData.frontmatter.draft === true) {
      pageData.frontmatter.head.push(['meta', { name: 'robots', content: 'noindex, nofollow' }]);
      return;
    }

    pageData.frontmatter.head.push(
      ['meta', { name: 'robots', content: 'index, follow' }],
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDesc }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:image', content: `${SITE_URL}/images/site-avatar.webp` }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDesc }],
      ['meta', { name: 'twitter:image', content: `${SITE_URL}/images/site-avatar.webp` }]
    );

    if (pageData.frontmatter.pubDate) {
      pageData.frontmatter.head.push([
        'meta',
        { property: 'article:published_time', content: String(pageData.frontmatter.pubDate) }
      ]);
    }
    if (pageData.frontmatter.updatedDate) {
      pageData.frontmatter.head.push([
        'meta',
        { property: 'article:modified_time', content: String(pageData.frontmatter.updatedDate) }
      ]);
    }

    // 静态 SSG 阶段直接输出结构化数据 JSON-LD，确保搜索引擎无需执行 JS 即可读取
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

    const graph: Array<Record<string, any>> = [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/images/site-avatar.webp`
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'zh-CN',
        publisher: { '@id': `${SITE_URL}/#organization` }
      }
    ];

    if (normalizedPath !== '/') {
      const segs = normalizedPath.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
      const breadcrumbItems: Array<Record<string, any>> = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }
      ];
      let accPath = '';
      for (let i = 0; i < segs.length; i++) {
        accPath += `/${segs[i]}`;
        const isLast = i === segs.length - 1;
        const label = isLast
          ? pageTitle
          : sectionLabels[segs[i]] || segs[i];
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: i + 2,
          name: label,
          item: `${SITE_URL}${accPath}/`
        });
      }
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems
      });

      const schemaType = pageData.frontmatter.schemaType || 'TechArticle';
      graph.push({
        '@type': schemaType,
        headline: pageTitle,
        description: pageDesc,
        datePublished: pageData.frontmatter.pubDate || '2026-11-25',
        dateModified: pageData.frontmatter.updatedDate || '2026-11-25',
        inLanguage: 'zh-CN',
        mainEntityOfPage: canonicalUrl,
        author: { '@type': 'Organization', name: '机场检测实验室' },
        publisher: { '@id': `${SITE_URL}/#organization` }
      });

      if (normalizedPath === '/lab/reports/' || normalizedPath === '/lab/') {
        graph.push({
          '@type': 'Dataset',
          name: '机场检测节点性能与历史测试数据集',
          description: '包含 2026-08-11、2026-07-18、2026-10-19 批次的机场节点延迟、速率与流媒体解锁历史记录',
          url: canonicalUrl,
          creator: { '@id': `${SITE_URL}/#organization` },
          temporalCoverage: '2026-07-18/2026-10-19'
        });
      }

      if (normalizedPath === '/brands/') {
        graph.push({
          '@type': 'ItemList',
          name: '机场品牌检测数据库（31家）',
          numberOfItems: BRANDS.length,
          itemListElement: BRANDS.map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: b.name,
            url: `${SITE_URL}/brands/${b.slug}/`
          }))
        });
      }

      if (normalizedPath === '/reviews/') {
        graph.push({
          '@type': 'ItemList',
          name: '31 家机场品牌独立深度评测合集',
          numberOfItems: BRANDS.length,
          itemListElement: BRANDS.map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: `${b.name}深度评测`,
            url: `${SITE_URL}/reviews/${b.slug}/`
          }))
        });
      }
    }

    if (Array.isArray(pageData.frontmatter.faq) && pageData.frontmatter.faq.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: pageData.frontmatter.faq.map((q: { q: string; a: string }) => ({
          '@type': 'Question',
          name: q.q,
          acceptedAnswer: { '@type': 'Answer', text: q.a }
        }))
      });
    }

    pageData.frontmatter.head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    ]);
  },

  async buildEnd(siteConfig) {
    const outDir = siteConfig.outDir;
    const rssItems = BRANDS.slice(0, 15)
      .map(
        (b) => `    <item>
      <title><![CDATA[${b.name} 深度评测与检测档案]]></title>
      <link>${SITE_URL}/reviews/${b.slug}/</link>
      <guid>${SITE_URL}/reviews/${b.slug}/</guid>
      <pubDate>${new Date(b.updatedAt).toUTCString()}</pubDate>
      <description><![CDATA[${b.summary}]]></description>
    </item>`
      )
      .join('\n');

    const rssXml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME}</title>
    <link>${SITE_URL}/</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>机场检测实验室数据更新与品牌评测订阅</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;
    fs.writeFileSync(path.join(outDir, 'feed.xml'), rssXml, 'utf-8');

    // 自动生成符合 GEO/AEO 规范的根目录 /llms.txt 站点结构化导航摘要
    const publishedTertiary = TERTIARY_ARTICLES.filter((a) => a.contentStatus === 'published');
    const llmsTxt = `# ${SITE_NAME} (${SITE_URL})

> 定位：网络性能检测实验室、性能测试数据库、多级技术文档、31 家独立品牌评测与商业决策平台（简体中文）。
> 事实纪律：严格区分 Measured Data（具备时间戳测试原图）、Historical Data（历史快照）、Vendor Data（品牌单方描述）与 Not Tested（待核实），保留原始档案口径冲突与异常点，绝不编造缺失评分。

## 十大核心一级专题导航
- [机场推荐](/recommend/) (${SITE_URL}/recommend/)
- [价格与套餐](/pricing/) (${SITE_URL}/pricing/)
- [机场品牌商业库](/brands/) (${SITE_URL}/brands/)
- [独立品牌深度评测中心](/reviews/) (${SITE_URL}/reviews/)
- [品牌横向对比专栏](/compare/) (${SITE_URL}/compare/)
- [VPN 与加速器](/vpn/) (${SITE_URL}/vpn/)
- [客户端软件](/clients/) (${SITE_URL}/clients/)
- [AI 与流媒体兼容](/services/) (${SITE_URL}/services/)
- [线路与节点](/network/) (${SITE_URL}/network/)
- [使用教程](/guides/) (${SITE_URL}/guides/)
- [故障排查](/troubleshooting/) (${SITE_URL}/troubleshooting/)
- [风险与替代](/risk/) (${SITE_URL}/risk/)
- [检测中心实验室](/lab/) (${SITE_URL}/lab/)

## 31 家去重机场品牌（评测与商业分离路由）
${BRANDS.map((b) => `- ${b.name} (${b.dataStatus}): [深度评测](${SITE_URL}/reviews/${b.slug}/) | [套餐与官方入口](${SITE_URL}/brands/${b.slug}/)`).join('\n')}

## 高价值品牌 1v1 对比文章
${BRAND_COMPARISONS.map((c) => `- [${c.title}](${SITE_URL}${c.url}): ${c.comparisonAngle}`).join('\n')}

## 三级长尾深度文章（已正式上线 ${publishedTertiary.length} 篇）
${publishedTertiary.map((a) => `- [${a.articleTitle}](${SITE_URL}${a.targetUrl}) [${a.contentType}]`).join('\n')}
`;
    fs.writeFileSync(path.join(outDir, 'llms.txt'), llmsTxt, 'utf-8');
  },

  themeConfig: {
    siteTitle: SITE_NAME,
    logo: { src: '/images/site-avatar.webp', alt: '机场检测 Logo' },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇文档',
      next: '下一篇文档'
    },
    lastUpdated: {
      text: '最近更新'
    },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '专题导航',
    darkModeSwitchLabel: '外观主题',
    lightModeSwitchTitle: '切换至浅色模式',
    darkModeSwitchTitle: '切换至深色实验室模式',

    search: hasAlgolia
      ? {
          provider: 'algolia',
          options: {
            appId: algoliaAppId!,
            apiKey: algoliaApiKey!,
            indexName: algoliaIndexName!,
            placeholder: '搜索机场品牌、测速指标、客户端或故障代码...',
            translations: {
              button: { buttonText: '搜索文档与品牌', buttonAriaLabel: '搜索文档与品牌' },
              modal: {
                searchBox: {
                  resetButtonTitle: '清空查询',
                  resetButtonAriaLabel: '清空查询',
                  cancelButtonText: '取消',
                  cancelButtonAriaLabel: '取消'
                },
                noResultsScreen: {
                  noResultsText: '未找到相关检测文档或品牌档案',
                  suggestedQueryText: '可尝试搜索'
                }
              }
            }
          }
        }
      : {
          provider: 'local',
          options: {
            locales: {
              root: {
                translations: {
                  button: { buttonText: '站内搜索', buttonAriaLabel: '站内搜索' },
                  modal: {
                    displayDetails: '显示详细匹配片段',
                    resetButtonTitle: '清空搜索',
                    backButtonTitle: '关闭搜索',
                    noResultsText: '未找到匹配页面，请尝试品牌名、协议或错误症状',
                    footer: {
                      selectText: '选择',
                      navigateText: '切换',
                      closeText: '关闭'
                    }
                  }
                }
              }
            }
          }
        },

    // 十大一级主导航 + 分组二级专题
    nav: [
      {
        text: '机场推荐',
        activeMatch: '^/recommend/',
        items: [
          {
            text: '推荐专题入口',
            items: [
              { text: '机场推荐总览', link: '/recommend/' },
              { text: '机场性能排行与分组', link: '/recommend/ranking/' },
              { text: '靠谱与稳定机场', link: '/recommend/stable-airports/' }
            ]
          },
          {
            text: '按场景与速度筛选',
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
        activeMatch: '^/pricing/',
        items: [
          {
            text: '价格与计费专题',
            items: [
              { text: '价格与套餐对比总览', link: '/pricing/' },
              { text: '便宜机场与入门档对比', link: '/pricing/cheap-airports/' },
              { text: '一元机场与一分机场解析', link: '/pricing/one-yuan-airports/' }
            ]
          },
          {
            text: '周期与成本核算',
            items: [
              { text: '月付机场 vs 年付机场', link: '/pricing/monthly-vs-annual/' },
              { text: '不限时流量包专题', link: '/pricing/unlimited-traffic/' },
              { text: '每 GB 成本与倍率核算', link: '/pricing/cost-per-gb/' }
            ]
          }
        ]
      },
      {
        text: '机场品牌',
        activeMatch: '^/(brands|reviews|compare)/',
        items: [
          {
            text: '品牌、评测与对比体系',
            items: [
              { text: '31 家品牌商业库 (/brands/)', link: '/brands/' },
              { text: '31 家独立深度评测 (/reviews/)', link: '/reviews/' },
              { text: '品牌 1v1 横向对比 (/compare/)', link: '/compare/' },
              { text: '实验室测试工作台 (/lab/reports/)', link: '/lab/reports/' }
            ]
          },
          {
            text: '重点实测与主推入口',
            items: [
              { text: '光速云深度评测（万字）', link: '/reviews/guangsuyun/' },
              { text: '光速云套餐与优惠入口', link: '/brands/guangsuyun/' },
              { text: '无忧链接深度评测', link: '/reviews/wuyou/' },
              { text: '星岛梦深度评测', link: '/reviews/xingdaomeng/' },
              { text: '飞猫云深度评测', link: '/reviews/feimao/' },
              { text: '一翻云深度评测', link: '/reviews/yifan/' }
            ]
          }
        ]
      },
      {
        text: 'VPN加速',
        activeMatch: '^/vpn/',
        items: [
          {
            text: 'VPN 与代理比较',
            items: [
              { text: 'VPN 与加速器专题首页', link: '/vpn/' },
              { text: 'VPN 推荐与软件评测', link: '/vpn/vpn-reviews/' },
              { text: 'VPN 与网络代理区别', link: '/vpn/vpn-vs-proxy/' }
            ]
          },
          {
            text: '平台与安全专题',
            items: [
              { text: '免费 VPN 风险分析', link: '/vpn/free-vpn/' },
              { text: '手机 / 安卓 / Windows VPN', link: '/vpn/mobile-desktop-vpn/' },
              { text: '游戏加速器性能对比', link: '/vpn/game-accelerators/' }
            ]
          }
        ]
      },
      {
        text: '客户端',
        activeMatch: '^/clients/',
        items: [
          {
            text: '六大平台总览',
            items: [
              { text: '代理客户端资料库', link: '/clients/' },
              { text: 'Windows 客户端', link: '/clients/windows/' },
              { text: 'macOS 客户端', link: '/clients/macos/' },
              { text: 'Android 客户端', link: '/clients/android/' },
              { text: 'iOS / iPadOS 客户端', link: '/clients/ios/' },
              { text: 'Linux 客户端', link: '/clients/linux/' },
              { text: 'OpenWrt 软路由', link: '/clients/openwrt/' }
            ]
          },
          {
            text: '核心客户端与内核',
            items: [
              { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev/' },
              { text: 'Mihomo 内核', link: '/clients/mihomo/' },
              { text: 'v2rayN / v2rayNG', link: '/clients/v2rayn/' },
              { text: 'Shadowrocket (小火箭)', link: '/clients/shadowrocket/' },
              { text: 'sing-box & Hiddify', link: '/clients/sing-box/' }
            ]
          }
        ]
      },
      {
        text: 'AI流媒体',
        activeMatch: '^/services/',
        items: [
          {
            text: 'AI 服务兼容性',
            items: [
              { text: 'AI 与流媒体检测中心', link: '/services/' },
              { text: 'ChatGPT 机场检测', link: '/services/chatgpt/' },
              { text: 'Claude 机场检测', link: '/services/claude/' },
              { text: 'Gemini 机场检测', link: '/services/gemini/' },
              { text: 'AI 服务访问异常诊断', link: '/services/ai-testing/' }
            ]
          },
          {
            text: '流媒体与 IP 解锁',
            items: [
              { text: 'Netflix 解锁检测', link: '/services/netflix/' },
              { text: 'YouTube 加速与送中排查', link: '/services/youtube/' },
              { text: 'Disney+ / TikTok / Spotify', link: '/services/streaming-matrix/' }
            ]
          }
        ]
      },
      {
        text: '线路节点',
        activeMatch: '^/network/',
        items: [
          {
            text: '线路架构与检测',
            items: [
              { text: '线路与节点专题首页', link: '/network/' },
              { text: 'IEPL vs IPLC 专线区别', link: '/network/iepl-vs-iplc/' },
              { text: 'BGP 中转与直连线路', link: '/network/transit-vs-direct/' },
              { text: '线路倍率与真实性分析', link: '/network/line-authenticity/' },
              { text: '晚高峰性能检测专题', link: '/network/peak-hours/' }
            ]
          },
          {
            text: '重点地区节点',
            items: [
              { text: '香港节点延迟与速度', link: '/network/hong-kong/' },
              { text: '日本与新加坡节点', link: '/network/japan-singapore/' },
              { text: '台湾与美国节点', link: '/network/taiwan-us/' },
              { text: '进入检测实验室 (/lab/)', link: '/lab/' }
            ]
          }
        ]
      },
      {
        text: '使用教程',
        activeMatch: '^/guides/',
        items: [
          {
            text: '配置与基础',
            items: [
              { text: '使用教程文档中心', link: '/guides/' },
              { text: '机场订阅导入教程', link: '/guides/subscription-import/' },
              { text: 'Clash 分流规则与配置', link: '/guides/clash-rules/' },
              { text: 'TUN 模式与系统代理', link: '/guides/tun-mode/' }
            ]
          },
          {
            text: '测速与诊断方法',
            items: [
              { text: 'Speedtest / Ping / 丢包教程', link: '/guides/network-testing-tools/' },
              { text: 'DNS 检查与 IP 信息查询', link: '/guides/dns-and-ip-check/' },
              { text: '网络诊断报告解读与记录', link: '/guides/report-reading/' }
            ]
          }
        ]
      },
      {
        text: '故障排查',
        activeMatch: '^/troubleshooting/',
        items: [
          {
            text: '连接与超时故障',
            items: [
              { text: '故障排查知识库首页', link: '/troubleshooting/' },
              { text: '节点超时与全部超时排查', link: '/troubleshooting/node-timeout/' },
              { text: '订阅更新失败与无法连接', link: '/troubleshooting/subscription-failed/' },
              { text: 'DNS 错误与域名解析异常', link: '/troubleshooting/dns-errors/' }
            ]
          },
          {
            text: '性能与客户端异常',
            items: [
              { text: '下载速度慢与延迟过高', link: '/troubleshooting/slow-speed-high-latency/' },
              { text: '频繁断开与丢包严重', link: '/troubleshooting/packet-loss-disconnect/' },
              { text: '客户端无法启动与 TUN 故障', link: '/troubleshooting/client-and-tun-errors/' },
              { text: 'AI 与流媒体不可用排查', link: '/troubleshooting/service-blocked/' }
            ]
          }
        ]
      },
      {
        text: '风险替代',
        activeMatch: '^/risk/',
        items: [
          {
            text: '安全与运营风险',
            items: [
              { text: '风险与替代专题首页', link: '/risk/' },
              { text: '机场跑路判断与证据边界', link: '/risk/exit-scam/' },
              { text: '机场避坑与线路虚标识别', link: '/risk/avoid-pitfalls/' },
              { text: '免费机场与隐私风险', link: '/risk/free-airport-risks/' }
            ]
          },
          {
            text: '消费决策保护',
            items: [
              { text: '年付、不限时与退款风险', link: '/risk/annual-and-unlimited-risks/' },
              { text: '订阅安全与客户端防伪', link: '/risk/subscription-security/' },
              { text: '品牌替代方案选择', link: '/risk/alternatives/' }
            ]
          }
        ]
      }
    ],

    sidebar: {
      '/recommend/': [
        {
          text: '机场推荐专题',
          items: [
            { text: '机场推荐总览', link: '/recommend/' },
            { text: '机场排行与分组说明', link: '/recommend/ranking/' },
            { text: '靠谱与稳定机场', link: '/recommend/stable-airports/' },
            { text: '高速与低延迟机场', link: '/recommend/high-speed/' },
            { text: '老牌与高性价比机场', link: '/recommend/veteran-airports/' },
            { text: '新手机场与备用机场', link: '/recommend/beginner-friendly/' }
          ]
        },
        {
          text: '三级选型与对比精选',
          items: [
            { text: '机场推荐核心指标拆解', link: '/recommend/ranking/airport-selection-metrics/' },
            { text: '多设备主备双冗余配置', link: '/recommend/beginner-friendly/dual-redundancy-profile/' },
            { text: '品牌横向对比专栏 (/compare/)', link: '/compare/' }
          ]
        }
      ],
      '/pricing/': [
        {
          text: '价格与套餐对比',
          items: [
            { text: '价格专题首页', link: '/pricing/' },
            { text: '便宜机场对比', link: '/pricing/cheap-airports/' },
            { text: '一元机场与一分机场真相', link: '/pricing/one-yuan-airports/' },
            { text: '月付机场 vs 年付机场', link: '/pricing/monthly-vs-annual/' },
            { text: '不限时流量包汇总', link: '/pricing/unlimited-traffic/' },
            { text: '每 GB 成本与流量倍率', link: '/pricing/cost-per-gb/' }
          ]
        },
        {
          text: '三级费用与算账文章',
          items: [
            { text: '20 元以内月付机场怎么选', link: '/pricing/cheap-airports/under-20-monthly-airports/' },
            { text: '10 元左右机场轻量年付实算', link: '/pricing/cheap-airports/10-yuan-budget-guide/' },
            { text: '一元/一分机场适合长期主力吗', link: '/pricing/one-yuan-airports/long-term-usability-audit/' },
            { text: '机场优惠码用不了常见原因', link: '/pricing/monthly-vs-annual/coupon-restrictions-explained/' },
            { text: '流量倍率与 100GB/300GB 算法', link: '/pricing/cost-per-gb/traffic-multiplier-math/' }
          ]
        }
      ],
      '/brands/': [
        {
          text: '品牌数据库总览',
          items: [
            { text: '31 家机场品牌库', link: '/brands/' },
            { text: '横向检测对比表', link: '/lab/reports/' }
          ]
        },
        {
          text: '首要主推与梯队档案',
          items: BRANDS.slice(0, 11).map((b) => ({
            text: `${b.promotionPriority}. ${b.name}`,
            link: `/brands/${b.slug}/`
          }))
        },
        {
          text: '其他收录品牌（按实测与专题）',
          collapsed: false,
          items: BRANDS.slice(11).map((b) => ({
            text: `${b.promotionPriority}. ${b.name}`,
            link: `/brands/${b.slug}/`
          }))
        }
      ],
      '/vpn/': [
        {
          text: 'VPN 与加速器专题',
          items: [
            { text: 'VPN 与加速器首页', link: '/vpn/' },
            { text: 'VPN 推荐与软件评测', link: '/vpn/vpn-reviews/' },
            { text: 'VPN 与网络代理区别', link: '/vpn/vpn-vs-proxy/' },
            { text: '免费 VPN 安全性分析', link: '/vpn/free-vpn/' },
            { text: '手机 / 安卓 / Windows VPN', link: '/vpn/mobile-desktop-vpn/' },
            { text: '游戏加速器性能对比', link: '/vpn/game-accelerators/' }
          ]
        },
        {
          text: '三级共存与实战解析',
          items: [
            { text: '公司 VPN 与 TUN 冲突共存', link: '/vpn/vpn-vs-proxy/enterprise-vpn-coexistence/' },
            { text: '手机代理熄屏自动断开排查', link: '/vpn/mobile-desktop-vpn/mobile-auto-disconnect-fix/' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '按操作系统分类',
          items: [
            { text: '客户端软件总库', link: '/clients/' },
            { text: 'Windows 客户端', link: '/clients/windows/' },
            { text: 'macOS 苹果电脑客户端', link: '/clients/macos/' },
            { text: 'Android 安卓客户端', link: '/clients/android/' },
            { text: 'iOS / iPadOS 客户端', link: '/clients/ios/' },
            { text: 'Linux 客户端', link: '/clients/linux/' },
            { text: 'OpenWrt 软路由插件', link: '/clients/openwrt/' }
          ]
        },
        {
          text: '重点客户端与内核档案',
          items: [
            { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev/' },
            { text: 'Mihomo 内核 (Clash.Meta)', link: '/clients/mihomo/' },
            { text: 'v2rayN / v2rayNG', link: '/clients/v2rayn/' },
            { text: 'Shadowrocket (小火箭)', link: '/clients/shadowrocket/' },
            { text: 'sing-box (SFA/SFI/SFM)', link: '/clients/sing-box/' },
            { text: 'FlClash / Karing / Clash Mi', link: '/clients/flclash/' },
            { text: 'Hiddify / Clash Nyanpasu', link: '/clients/hiddify/' },
            { text: 'Stash / Surge / Quantumult X', link: '/clients/stash/' },
            { text: 'OpenClash / PassWall2 / Nikki', link: '/clients/openclash/' },
            { text: 'NekoBox 状态与安全警示', link: '/clients/nekobox/' }
          ]
        },
        {
          text: '三级装机与订阅教程',
          items: [
            { text: 'Clash Verge 导入订阅与 TUN', link: '/clients/clash-verge-rev/import-subscription-and-tun/' },
            { text: 'v2rayN 订阅导入与多核切换', link: '/clients/v2rayn/import-and-core-setup/' },
            { text: 'Shadowrocket 添加订阅教程', link: '/clients/shadowrocket/iphone-setup-and-timeout/' },
            { text: '自研专属客户端 vs 第三方订阅', link: '/clients/windows/dedicated-app-vs-third-party-clients/' },
            { text: 'FlClash vs Clash Verge Rev 对比', link: '/clients/flclash/flclash-vs-clash-verge-rev/' },
            { text: 'Mihomo 与原版 Clash 演进史', link: '/clients/mihomo/mihomo-and-clash-history/' }
          ]
        }
      ],
      '/services/': [
        {
          text: 'AI 与流媒体兼容性',
          items: [
            { text: '服务可用性总览', link: '/services/' },
            { text: 'ChatGPT 机场检测', link: '/services/chatgpt/' },
            { text: 'Claude 机场检测', link: '/services/claude/' },
            { text: 'Gemini 机场检测', link: '/services/gemini/' },
            { text: 'AI 访问异常诊断', link: '/services/ai-testing/' },
            { text: 'Netflix 解锁检测', link: '/services/netflix/' },
            { text: 'YouTube 加速与送中排查', link: '/services/youtube/' },
            { text: 'Disney+ / TikTok / HBO / Spotify', link: '/services/streaming-matrix/' }
          ]
        },
        {
          text: '三级解锁排查文章',
          items: [
            { text: 'ChatGPT 地区不支持排查', link: '/services/chatgpt/region-not-supported-fix/' },
            { text: 'Claude 连接失败与防封排查', link: '/services/claude/connection-failed-and-anti-ban/' },
            { text: 'Gemini 报错 Something went wrong', link: '/services/gemini/something-went-wrong-fix/' },
            { text: 'Netflix 自制剧与全解锁区别', link: '/services/netflix/originals-vs-full-unlock/' }
          ]
        }
      ],
      '/network/': [
        {
          text: '线路架构与性能研究',
          items: [
            { text: '线路与节点总览', link: '/network/' },
            { text: 'IEPL vs IPLC 专线区别', link: '/network/iepl-vs-iplc/' },
            { text: 'BGP 中转与直连线路', link: '/network/transit-vs-direct/' },
            { text: '线路真实性与倍率解读', link: '/network/line-authenticity/' },
            { text: '晚高峰性能检测专题', link: '/network/peak-hours/' },
            { text: '香港节点延迟与速度', link: '/network/hong-kong/' },
            { text: '日本与新加坡节点', link: '/network/japan-singapore/' },
            { text: '台湾与美国节点', link: '/network/taiwan-us/' }
          ]
        },
        {
          text: '三级网络机制精解',
          items: [
            { text: '三网运营商为什么延迟差 60ms', link: '/network/peak-hours/isp-routing-latency-gap/' },
            { text: '香港节点 vs 日本节点选型对比', link: '/network/hong-kong/hk-vs-jp-routing-guide/' },
            { text: '原生 IP 区别与伪专线识别', link: '/network/line-authenticity/native-ip-vs-dedicated-line/' }
          ]
        }
      ],
      '/guides/': [
        {
          text: '使用教程与检测方法',
          items: [
            { text: '教程文档中心', link: '/guides/' },
            { text: '机场订阅导入教程', link: '/guides/subscription-import/' },
            { text: 'Clash 分流规则知识', link: '/guides/clash-rules/' },
            { text: 'TUN 模式原理与配置', link: '/guides/tun-mode/' },
            { text: '网络测速工具使用教程', link: '/guides/network-testing-tools/' },
            { text: 'DNS 检查与 IP 信息查询', link: '/guides/dns-and-ip-check/' },
            { text: '诊断报告解读与记录方法', link: '/guides/report-reading/' }
          ]
        },
        {
          text: '三级实战教程',
          items: [
            { text: 'Rule 规则模式 vs Global 全局', link: '/guides/clash-rules/rule-mode-vs-global-mode/' }
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: '故障诊断标准手册',
          items: [
            { text: '故障排查中心', link: '/troubleshooting/' },
            { text: '节点超时与全部节点超时', link: '/troubleshooting/node-timeout/' },
            { text: '订阅失败与无法连接', link: '/troubleshooting/subscription-failed/' },
            { text: 'DNS 错误与解析污染', link: '/troubleshooting/dns-errors/' },
            { text: '下载速度慢与延迟过高', link: '/troubleshooting/slow-speed-high-latency/' },
            { text: '频繁断开与丢包严重', link: '/troubleshooting/packet-loss-disconnect/' },
            { text: '客户端无法启动与 TUN 故障', link: '/troubleshooting/client-and-tun-errors/' },
            { text: 'AI 与流媒体不可用排查', link: '/troubleshooting/service-blocked/' }
          ]
        },
        {
          text: '三级高频排障卡片',
          items: [
            { text: '节点绿灯连上但打不开网页', link: '/troubleshooting/node-timeout/connected-but-no-internet/' },
            { text: '订阅返回 200 但节点列表为空', link: '/troubleshooting/subscription-failed/empty-response-200-ok/' }
          ]
        }
      ],
      '/risk/': [
        {
          text: '风险识别与替代',
          items: [
            { text: '风险与替代首页', link: '/risk/' },
            { text: '机场跑路判定标准', link: '/risk/exit-scam/' },
            { text: '机场避坑与线路虚标', link: '/risk/avoid-pitfalls/' },
            { text: '免费机场风险解析', link: '/risk/free-airport-risks/' },
            { text: '年付/不限时与退款纠纷', link: '/risk/annual-and-unlimited-risks/' },
            { text: '订阅安全与客户端下载安全', link: '/risk/subscription-security/' },
            { text: '机场替代方案与迁移', link: '/risk/alternatives/' }
          ]
        },
        {
          text: '三级风控实操',
          items: [
            { text: '核实官网真伪与区分维护/停服', link: '/risk/exit-scam/verify-official-domain-and-status/' }
          ]
        }
      ],
      '/reviews/': [
        {
          text: '31 家品牌独立深度评测',
          items: [
            { text: '评测中心总览', link: '/reviews/' },
            { text: '31 家商业套餐库 (/brands/)', link: '/brands/' },
            { text: '品牌横向对比 (/compare/)', link: '/compare/' }
          ]
        },
        {
          text: '高证据与主打品牌评测',
          items: BRANDS.slice(0, 11).map((b) => ({
            text: `${b.promotionPriority}. ${b.name} 评测`,
            link: `/reviews/${b.slug}/`
          }))
        },
        {
          text: '其余收录品牌评测',
          collapsed: false,
          items: BRANDS.slice(11).map((b) => ({
            text: `${b.promotionPriority}. ${b.name} 评测`,
            link: `/reviews/${b.slug}/`
          }))
        }
      ],
      '/compare/': [
        {
          text: '品牌横向对比专栏',
          items: [
            { text: '对比专栏总览', link: '/compare/' },
            { text: '光速云 vs 飞猫云', link: '/compare/guangsuyun-vs-feimao/' },
            { text: '光速云 vs 二猫云', link: '/compare/guangsuyun-vs-ermao/' },
            { text: '光速云 vs 星岛梦', link: '/compare/guangsuyun-vs-xingdaomeng/' },
            { text: '飞猫云 vs 星岛梦', link: '/compare/feimao-vs-xingdaomeng/' },
            { text: '无忧链接 vs 飞猫云', link: '/compare/wuyou-vs-feimao/' },
            { text: '一翻云 vs 唯兔云', link: '/compare/yifan-vs-weitu/' }
          ]
        },
        {
          text: '相关总库入口',
          items: [
            { text: '31 家深度评测 (/reviews/)', link: '/reviews/' },
            { text: '31 家商业库 (/brands/)', link: '/brands/' }
          ]
        }
      ],
      '/lab/': [
        {
          text: '机场检测实验室 (/lab/)',
          items: [
            { text: '检测中心首页', link: '/lab/' },
            { text: '网络测速 (Speedtest)', link: '/lab/speedtest/' },
            { text: '网络延迟检测 (Latency)', link: '/lab/latency/' },
            { text: '丢包率检测 (Packet Loss)', link: '/lab/packet-loss/' },
            { text: '网络抖动分析 (Jitter)', link: '/lab/jitter/' },
            { text: 'IP 质量检测', link: '/lab/ip-quality/' },
            { text: 'DNS 泄漏与解析检测', link: '/lab/dns/' },
            { text: '线路真实性验证', link: '/lab/line-verification/' },
            { text: '服务可用性检测', link: '/lab/availability/' },
            { text: '历史测试报告与横向对比', link: '/lab/reports/' },
            { text: '测试方法与指标标准', link: '/lab/methodology/' }
          ]
        }
      ],
      '/about/': [
        {
          text: '站点规范与透明披露',
          items: [
            { text: '关于机场检测实验室', link: '/about/' },
            { text: '商业利益与推广披露', link: '/about/disclosure/' },
            { text: '隐私政策与数据安全', link: '/about/privacy/' },
            { text: '数据更正与申诉机制', link: '/about/corrections/' }
          ]
        }
      ]
    },

    footer: {
      message:
        '机场检测 (jichangjiance.biz) · 网络检测实验室 · 区分 Measured Data 与 Vendor Data，仅提供授权测试说明与客观数据归档',
      copyright:
        '<a href="/about/">关于本站</a> · <a href="/lab/methodology/">检测方法</a> · <a href="/about/disclosure/">商业披露</a> · <a href="/about/privacy/">隐私政策</a> · <a href="/about/corrections/">更正机制</a> · <a href="/sitemap.xml">网站地图</a>'
    }
  }
});
