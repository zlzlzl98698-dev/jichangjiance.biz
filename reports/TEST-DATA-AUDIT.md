# 测试数据与证据截图审计报告 (TEST-DATA-AUDIT)

生成时间：2026-11-25  
核心批次：`speedtest-2026-08-11-cst`（SHA-256: `22BBBCDF4AE9F2D82DADAD9EFCBB55DBFEE6681720B0032EB31BB92C66F0D9D4`）

## 一、原始测试资料分布

- 入库测试记录总数：**25** 条
- 2026-08-11 测速资料包：原始 PNG 16 张（1122×1402 px，保持只读原图，不修改数值与时间戳）
- 2026-07-18 无忧链接晚高峰 MiaoKo 双图（速度 + 御三家流媒体）
- 光速云目录留存 5 张 MiaoKo 图（电信/移动/联通三网对照 + 70 节点 VLESS/AnyTLS 解锁与单线程测速，头部域名掩码归档）
- 2026-07-20/21 灵动云 60 测速 / 60 解锁文字摘要
- 2026-10-19 15 品牌非晚高峰五地区历史汇总表

## 二、特殊审计发现（异常与索引差异）

1. **外部未入列品牌图片**：快狸（未列入当前 31 品牌商业清单） — `/images/speedtests/快狸-节点测速实测.png`（2026-08-11T19:52:22+08:00）。保留于 `/lab/reports/` 审计归档，不虚构套餐页。
2. **微风图片索引差异**：压缩包内存在 `微风-节点测速实测.png`，但 `speedtest-manifest.json` 的 16 条目索引列出了快狸而未单独列出微风，已手工核实建档。
3. **可信云日期置信度**：`可信云-节点测速实测.png` 底部完整年份日期未清晰显示，按批次暂记 2026-08-11，保持 `review-required`。
4. **原始异常值保留**：光速云 `HK|香港|02 0B`、无忧链接 `新加坡SIN-02 17.59KB/s` 与 `HKG-01 YT送中`、灵动云 `美国01整节点失败` 等均完整保留。

## 三、测试记录清单

| Test ID | 品牌 | 时间 (CST) | 协议 | 工具 | 状态 | 证据文件 |
|---|---|---|---|---|---|---|
| `test-gsy-20260811-mai` | 光速云 | 2026-08-11 14:32:56 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/光速云-节点测速实测.png |
| `test-gsy-20261019-hist` | 光速云 | 2026-10-19 非晚高峰（未注明具体时刻） | 未在同表注明 | 待核实 | historical / review-required | 纯文本摘要 |
| `test-gsy-miaoko-ct-telecom` | 光速云（目录留存：光速云测试图解锁图） | 待核实（文件时间戳 2026-08-19） 12:13:01（文件归档时间） | Shadowsocks | MiaoKo | historical / review-required | /images/guangsu-miaoko/photo_2026-08-19_12-13-01.jpg |
| `test-gsy-miaoko-gx-mobile` | 光速云（目录留存：光速云测试图解锁图） | 待核实（文件时间戳 2026-08-19） 12:13:50（文件归档时间） | Shadowsocks | MiaoKo | historical / review-required | /images/guangsu-miaoko/photo_2026-08-19_12-13-50.jpg |
| `test-gsy-miaoko-hb-unicom` | 光速云（目录留存：光速云测试图解锁图） | 待核实（文件时间戳 2026-08-19） 12:13:58（文件归档时间） | Shadowsocks | MiaoKo | historical / review-required | /images/guangsu-miaoko/photo_2026-08-19_12-13-58.jpg |
| `test-gsy-miaoko-zh-media` | 光速云（目录留存：光速云测试图解锁图） | 待核实（文件时间戳 2026-08-19） 12:18:40（文件归档时间） | VLESS & AnyTLS | MiaoKo | historical / review-required | /images/guangsu-miaoko/photo_2026-08-19_12-18-40.jpg |
| `test-gsy-miaoko-zh-speed` | 光速云（目录留存：光速云测试图解锁图） | 待核实（文件时间戳 2026-08-19） 12:20:10（文件归档时间） | VLESS | MiaoKo | historical / review-required | /images/guangsu-miaoko/photo_2026-08-19_12-20-10.jpg |
| `test-feimao-20260811-mai` | 飞猫云 | 2026-08-11 08:52:30 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/飞猫云-节点测速实测.png |
| `test-weifeng-20260811-mai` | 微风网络 | 2026-08-11 未在 manifest 注明具体秒级时间（需读图核验） | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/微风-节点测速实测.png |
| `test-xingdaomeng-20260811-mai` | 星岛梦 | 2026-08-11 01:48:13 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/星岛梦-节点测速实测.png |
| `test-ermao-20260811-mai` | 二猫云 | 2026-08-11 10:45:27 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/二猫云-节点测速实测.png |
| `test-wuyou-20260718-speed` | 无忧链接 | 2026-07-18 21:40:48 | VLESS | MiaoKo | measured / review-required | /images/speedtests/无忧链接.jpg |
| `test-wuyou-20260718-media` | 无忧链接 | 2026-07-18 21:47:23 | VLESS | MiaoKo | measured / review-required | /images/speedtests/无忧链接2.jpg |
| `test-weitu-20260811-mai` | 唯兔云 | 2026-08-11 13:55:08 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/唯兔云-节点测速实测.png |
| `test-yuzhou-20260811-miaosu` | 宇宙云 | 2026-08-11 21:04:24 | VLESS | MiaoSu | measured / review-required | /images/speedtests/宇宙云-节点测速实测.png |
| `test-u1s1-20260811-mai` | U1S1 | 2026-08-11 22:33:29 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/U1S1-节点测速实测.png |
| `test-lingmao-20260811-mai` | 灵猫网络 | 2026-08-11 18:45:40 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/灵猫网络-节点测速实测.png |
| `test-jilian-20260811-mai` | 极连云 | 2026-08-11 22:46:50 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/极连云-节点测速实测.png |
| `test-guangnian-20260811-mai` | 光年梯 | 2026-08-11 14:38:04 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/光年梯-节点测速实测.png |
| `test-yifan-20260811-mai` | 一翻云 | 2026-08-11 00:21:30 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/一翻云-节点测速实测.png |
| `test-sogo-20260811-mai` | SOGO 云 | 2026-08-11 18:57:59 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/SOGO云-节点测速实测.png |
| `test-kexin-20260811-mai` | 可信云 | 2026-08-11（批次推断，图底未完整显示） 15:32:35 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/可信云-节点测速实测.png |
| `test-sujie-20260811-mai` | 速界 | 2026-08-11 15:39:36 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/速界-节点测速实测.png |
| `test-quanqiu-20260811-mai` | 全球云 | 2026-08-11 15:50:43 | Shadowsocks | MAI-TEST-BOT | measured / review-required | /images/speedtests/全球云-节点测速实测.png |
| `test-lingdong-20260720-text` | 灵动云 | 2026-07-20 / 2026-07-21 未在摘要标注具体时刻 | VLESS（实测标注） | 待核实（疑似 MiaoKo/喵速） | historical / review-required | 纯文本摘要 |
