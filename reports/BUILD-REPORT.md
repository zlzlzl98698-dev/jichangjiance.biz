# 构建与验收记录 (BUILD-REPORT)

- 构建框架：VitePress 1.6.x + Vue 3.5 + TypeScript 5.7
- 验收流水线：`npm run verify`（串联 `typecheck` + `audit:brands` + `audit:keywords` + `build` + `audit:links`）
- 输出目录：`docs/.vitepress/dist`（纯静态文件，可直接上传至 Apache 虚拟主机根目录）
