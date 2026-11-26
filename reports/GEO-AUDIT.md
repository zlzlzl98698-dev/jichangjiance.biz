# 生成式引擎优化审计报告 (GEO-AUDIT)

- **Answer-First 表达规范**：所有专题首页、教程、故障手册与 31 家品牌评测首段均先给出直接结论，再展开数据依据与限制条件。
- **实体关系图谱**：已输出结构化 `reports/ENTITY-MAP.json`，共计 31 个品牌实体、23 个客户端实体、25 条测试记录、686 条实体语义边。
- **静态表格伴随输出**：所有 SVG 柱状图与服务可用性矩阵组件（`LatencyChart`、`ServiceAvailabilityMatrix`、`PricingTable`）均同步输出语义化 `<table>` 供 AI 爬虫直接解析。
- **克制 Schema 输出**：静态输出 `Organization`、`WebSite`、`TechArticle`/`Dataset`/`ItemList`，`FAQPage` 仅在页面 frontmatter 与正文均包含真实问答时生成，绝不伪造 `AggregateRating`。
