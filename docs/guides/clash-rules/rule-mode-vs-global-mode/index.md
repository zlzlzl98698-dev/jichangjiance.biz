---
title: Clash 规则模式（Rule）与全局模式（Global）区别 (2026) - 何时切换哪一种
description: 详尽解释桌面与手机客户端顶部的 Rule（规则）、Global（全局）与 Direct（直连）三大模式如何控制数据包走向，说明长期误开 Global 模式引发的三大副作用，以及为什么「Global 选成 Direct」会导致全面翻车。
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
category: 使用教程
tags:
  - Clash规则模式
  - Rule与Global区别
  - Clash分流设置
  - 流量省流
pillar: /guides/
parentTopic: /guides/clash-rules/
primaryKeyword: Clash规则模式与全局模式区别
searchIntent: How-to
relatedSlugs:
  - /clients/clash-verge-rev/import-subscription-and-tun/
  - /troubleshooting/node-timeout/connected-but-no-internet/
  - /vpn/vpn-vs-proxy/enterprise-vpn-coexistence/
relatedBrands:
  - guangsuyun
  - yifan
draft: false
faq:
  - q: 日常使用 Clash Verge Rev、FlClash、Mihomo 或 Stash，顶部应该一直放在「规则（Rule）」还是「全局（Global）」？
    a: 99% 的日常办公与家庭娱乐时间都应当牢牢锁在 「规则（Rule）」 模式下！在该模式下，您的淘宝、微信、抖音、百度网盘以及公司内网均直接通过本土宽带极速直连（完全不绕路海外节点，也不浪费机场套餐流量），只有需要出海的 Google、GitHub、ChatGPT 或 YouTube 会匹配流向代理节点。
  - q: 长期开着「全局模式（Global）」不换下来会带来什么实际麻烦？
    a: 会同时引发三大副作用：1）访问国内 App、微信语音、淘宝或网银被迫先飞往香港/新加坡/美国绕一圈回来，延迟暴增且高发异地登录冻结风控；2）国内下载更新系统补丁、百度网盘或看国产视频也在实打实扣除你购买的海外代理流量配额，甚至可能遭遇 2x 倍率白扣；3）一旦您在全局模式下用同一个节点访问高敏账号，容易失去 AI/流媒体专属地域细粒度分流优势。
  - q: 为什么有时候切到了「Global 全局模式」反而什么网页（连百度带 Google）全都彻底打不开了？
    a: 这是极其经典的新手「Global 坑」：打开代理面板切去 Global 分组后，很多人根本没去点开最上方那个名为 `GLOBAL` 的特殊策略组！默认状态下不少配置把 `GLOBAL` 的选中点放在了 `DIRECT`（直连） 或者某条早已超时的废节点上，导致您一点全局模式，全网瞬间瘫痪。切全局前务必进 `GLOBAL` 策略组手动选定一条健康通畅的绿色节点。
  - q: 在什么极少数特定场景下，才真正需要临时手动切去 Global 模式测试一下？
    a: 仅用于临时诊断「小众冷门境外科研网站/新上线 AI 域名是否被分流遗漏」。比如遇到某个极其罕见的新建学术网站怀疑没有收进现有 Rule-Set 黑名单而被误放行国内直连导致加载失败时，可临时切到 Global（并挑好绿色可用节点）验证一下；确认走通后即可切回 Rule 并手动把该域名加入个人覆写代理列表，一劳永逸。
---

# Clash 规则模式（Rule）与全局模式（Global）区别：什么时候该切换哪一种？

**核心结论（Answer-First）**：在 [Clash Verge Rev](/clients/clash-verge-rev/import-subscription-and-tun/)、FlClash、Clash Nyanpasu、Stash 以及各类内置 [Mihomo](/clients/mihomo/) 核心的桌面和手机软件里，**顶部工作模式必须永久首选保留在 `Rule（规则模式）`**（对应 Shadowrocket 里的 `Config 配置` 模式）。只有当怀疑某个刚上线的小众境外网站因为规则列表太旧被误分去了国内直连时，才临时用一下 **`Global（全局模式）`** 做 10 秒钟对照测试——切完测试验证后应立刻切回规则模式，严禁长期日常挂着全局刷国内应用或看国内视频。

---

## 一、三大模式（Rule vs Global vs Direct）底层数据包流向拆解

理解这三项按钮的区别，本质上是搞懂代理核心收到浏览器发来的域名请求后，**到底参考哪一张路由表做决定**：

| 客户端顶部模式 | 内核如何处理收到的所有网络请求 | 国内网站（微信/网银/百度/B站）走向 | 境外网站 / AI / 流媒体走向 | 日常适用建议 |
|---|---|---|---|---|
| **`Rule`（规则模式）** | **逐条按配置文件 `rules:` 从上到下精确匹配**：匹配企业内网/国内规则走直连，匹配海外/代理规则集按类别分给对应策略组 | **本地宽带直连（`DIRECT`，0 绕路，0 扣代理流量）** | 按精细策略组走（例如普通海外走香港，OpenAI 走新加坡/日本） | **99% 日常永久默认锁定** |
| **`Global`（全局模式）** | **彻底无视 `rules:` 清单里的国内直连与 AI 细分规则**，把全机所有未排出的请求无条件一股脑扔进顶层的 `GLOBAL` 策略组（局域网等底层白名单除外） | 被迫飞往你选在 `GLOBAL` 里的海外节点绕一圈（极慢、触发风控且狂耗代理流量！） | 全统一走 `GLOBAL` 组所选那唯一 1 条节点（失去地区分流能力） | **仅作 1 分钟漏规则排查临时诊断用** |
| **`Direct`（直连模式）** | 跳过所有远程节点隧道，几乎全部连接直接交由本地当前物理网卡发出 | 本地宽带直连 | 直接从本地网卡尝试访问（大多数海外站直接无法连接或超时） | 仅做排查本地无代理基线状态、或暂时完全停用代理时启用 |

---

## 二、长期错开 Global（全局模式）的三大隐性损失

很多用户觉得「开全局最省事，保证什么外网都能出去」，却在不知不觉中付出了极高代价：

1. **包月流量配额莫名腰斩见底**  
   当你在 Global 下看几集国产 4K 电视剧、或者 Windows 自动拉取系统补丁、网盘同步云备份文件时，几十 GB 的海量国内流量全部经由机场海外节点兜转进出——如果此时挂着带倍率的专线节点，一晚上就能把百 G 月付包刷掉一半（详情见 [流量倍率损耗算账](/pricing/cost-per-gb/traffic-multiplier-math/)）。
2. **微信、网银与国内办公应用频繁异常**  
   打开国内电商或银行 App 突然发现自己定位在新加坡机房、页面加载速度慢如蜗牛、二维码老刷不出、甚至触动金融级异地安全拦截强退登录——这全都是全局模式把本土请求绕道海外产生的后果。
3. **彻底摧毁精心配置的「香港看剧 + 新加坡跑 AI」双线策略**  
   就算您的机场 YAML 专门做了一组极佳的 `ChatGPT -> 新加坡`、`Proxy -> 香港` 分流配置，一旦把顶部从 `Rule` 拨成了 `Global`，所有 AI 规则组立刻失去调度权，请求全跟着 `GLOBAL` 去了香港并报错提示地区不受支持！

---

## 三、新手踩坑实录：为什么我选了 Global 还是打不开任何网站？

这是客服后台每周都会收到的高频迷之工单，原因全在一处操作盲区：
- **误区现场**：在软件顶部把模式点成 `Global` 后，页面却停留在上一次浏览的组、**没注意代理列表最顶端多出来一个专门叫 `GLOBAL` 的策略组**。
- **故障真相**：许多机场或第三方默认模板在生成配置文件时，把 `GLOBAL` 策略组排在最前列的选项默认写成了 **`DIRECT`（直连）** 或 **`REJECT`（拦截）**、甚至一个无法连通的过期说明节点！你只把总开关切成了 Global，却没有展开那个大写的 **`GLOBAL` 策略组** 把里面的节点亲手选成真正绿色通畅的「香港/新加坡实测节点」，导致全机彻底锁死或假连接（参见 [节点连上但打不开网页六步排查](/troubleshooting/node-timeout/connected-but-no-internet/)）。

---

## 四、实操检验：怎么一分钟看出「规则模式」真的在按规则生效？

切回 `Rule`（规则模式）后，怎么亲眼验证系统确实乖乖在「国内直连、海外代理」？在 [Clash Verge Rev](/clients/clash-verge-rev/import-subscription-and-tun/) 等软件的左侧边栏即可一目了然：

1. 点击左侧菜单栏的 **`连接（Connections）`**（或者在 Web 面板查看活动连接列表）。
2. 在浏览器分别新开两个网页：一个国内站（如国内高校/主流电商首页）和一个海外目标站（如 `github.com` / `openai.com`）。
3. 观察 `Connections` 实时列表最后一栏的 **规则命中链（Rule & Chain）**：
   - 国内站点行应清晰展示命中 **`MATCH` / `GEOIP,CN` / `GEOSITE,CN` → `DIRECT`**；
   - 海外目标站点行应清晰展示命中 **`RULE-SET / DOMAIN-SUFFIX` → 你勾选的代理组及具体节点名**（如 `Proxy → HK 05`）。
4. **若发现某个理应走代理的境外小众站依然显示进了 `DIRECT`**：确认原因正是本地规则库暂未收录该冷门域名，这时先临时切 Global 测试通畅，然后在 Verge 的全局覆写 Rules 里首行插入一条 `- DOMAIN-SUFFIX,你的冷门域名.com,Proxy`（注意在 Clash 规则是从上往下优先匹配的，自定义放最前面才不会被后方的漏网 `MATCH,DIRECT` 提前吞掉！），随后永久切回 `Rule` 享受全自动分流。

---

## 五、常见问题（FAQ）

### 1. 日常使用 Clash Verge Rev 或 FlClash，顶部到底放哪一栏最合理？
永远锁死 **`Rule`（规则模式）**！它是现代加密代理与传统单隧道 VPN（全走海外）拉开巨大流畅体验差距的核心所在。

### 2. 为什么我用 Rule 模式能上百度微信，唯独有一个刚上线的海外工具打不开？
这很可能是该工具使用的新域名还没被您的旧本地 GeoSite 数据库收录进去，被兜底规则放进了直连。可先按上述步骤临时切进 Global 选好节点验证 10 秒看能不能进，能进就补一条规则进去切回 Rule。

### 3. 开启 TUN 模式以后，`Rule` 与 `Global` 还同样起作用吗？
**完全起作用，两者不是互斥关系！** `TUN 模式` 负责解决「把电脑终端 Git / Docker 等原本无视系统代理的程序包拦截拉进客户端引擎」这一输入环节；而拉进来之后该发给直连网卡还是节点隧道，依然是由顶部的 **`Rule` / `Global` 分流核心** 来做判断！

### 4. 在苹果手机 Shadowrocket 里哪个词对应 Clash 的 `Rule` 与 `Global`？
对应关系非常直观：小火箭首页的 **「配置（Config）」= Clash `Rule`**；小火箭的 **「代理（Proxy）」= Clash `Global`**；**「直连（Direct）」= `Direct`**。因此苹果小火箭同样平时死锁在「配置（Config）」。

---

**关联课程与故障接驳**
- 返回教程索引：[Clash 分流规则配置二级专题](/guides/clash-rules/)
- 装机一步步来：[Clash Verge Rev 订阅导入与 TUN 开启教程](/clients/clash-verge-rev/import-subscription-and-tun/)
- 办公网络必看：[公司内网 VPN 与 TUN 冲突共存设置](/vpn/vpn-vs-proxy/enterprise-vpn-coexistence/)
- 连接失灵排查：[节点连接成功但打不开网页怎么办](/troubleshooting/node-timeout/connected-but-no-internet/)
