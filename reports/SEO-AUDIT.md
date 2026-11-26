# 技术 SEO 审计报告 (SEO-AUDIT)

- **唯一主域名**：`https://jichangjiance.biz`（Apache `.htaccess` 强制 HTTPS 与非 www 301 重定向）
- **HTML 静态化**：全部正文、价格表、对比表与评测均静态输出至 HTML，不依赖客户端接口请求渲染核心文本。
- **Head 与 Canonical**：通过 VitePress `transformPageData` 为每页生成唯一 `title`、`description`、自引用 `canonical`、`og:url` 与 `robots` 标签（`404` 与 `draft` 自动输出 `noindex, nofollow`）。
- **Sitemap & RSS & Robots**：自动生成 `/sitemap.xml`（已剔除 404/draft）、`/feed.xml` 与 `/robots.txt`（允许 Googlebot、bingbot、Baiduspider、yisouspider）。
- **搜索系统**：已配置 Algolia DocSearch 环境变量开关（`.env.example`），未取得密钥前无缝回退 VitePress Local Search 中文索引。
- **Apache 404 防护**：严格配置 `ErrorDocument 404 /404.html`，未使用将不存在路径返回 200 的 SPA 通配重写规则。
