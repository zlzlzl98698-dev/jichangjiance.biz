# 测试方法与指标标准报告 (TEST-METHODOLOGY)

对应线上文档：`https://jichangjiance.biz/lab/methodology/`

1. **单位区分**：`Mbps` 与 `MB/s`（$1\ \text{MB/s} = 8\ \text{Mbps}$）严格分开标注，不擅自对未标明进制的旧图做模糊换算。
2. **延迟分级**：ICMP Ping、TCP RTT、TLS RTT 与 HTTPS Ping 不可混淆；浏览器静态采样仅测量包含握手与服务端处理的 HTTP 耗时，绝不伪称为原生 ICMP Ping。
3. **跨条件禁排红线**：不同后端带宽（5Gbps vs 9Gbps）、不同并发线程（1 vs 6 vs 32）、不同时段（00:21 凌晨 vs 21:40 晚高峰）、不同协议（SS vs VLESS）不可强行生成全网单一分数排行榜。
4. **缺失处理**：缺实测品牌严格展示 `Not Tested`（未测试），不用 0 分或最低值替代。
