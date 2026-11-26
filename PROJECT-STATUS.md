# 机场检测 (jichangjiance.biz) 项目状态总览

- **当前阶段**：全站建设与数据审计已完成，进入生产构建与上线前验收阶段。
- **已落地模块**：
  - 10 大一级导航专题及全部二级文档页
  - 独立 `/lab/` 检测实验室（11 个页面 + 授权端点 HTTP 耗时采样 + 纯本地测速计算器）
  - 31 家去重品牌数据库与独立深度评测页（光速云为首要合作品牌，保留全量冲突与测速图）
  - 6 大平台 + 15 款独立客户端/内核文档
  - 完整结构化数据（`data/`）、自动化审计脚本（`scripts/`）、报告体系（`reports/` 含 `VERIFICATION-CHECKLIST.md`）与 Apache `.htaccess`
- **人工待办事项（部署前由管理员核实）**：
  1. 填写真实 `.env` 中的站长平台验证码（GSC / Bing / 神马 / 百度）及正式 Algolia DocSearch 凭证（如已申请）。
  2. 上传 `docs/.vitepress/dist/` 全部静态文件至 Apache 服务器并开启 `mod_rewrite`、`mod_expires`、`mod_deflate`。
  3. 对标记为 `review-required` 的原始截图及缺失测速品牌执行后续人工补测更新。
