# Cloudflare Pages 静态生成部署

本项目使用 Nuxt SSG 生成静态 HTML，输出目录为 `.output/public`。`nuxt.config.ts` 会预渲染首页、服务详情、案例、资讯、关于、联系以及 `sitemap.xml`、`robots.txt`，并继续从页面链接中发现可预渲染路由。

## Cloudflare Pages 配置

在 Cloudflare 控制台进入 **Workers & Pages → Create → Pages → Connect to Git**，选择本仓库，并设置：

- 生产分支：`main`
- 根目录：仓库根目录
- 构建命令：`pnpm run generate`
- 构建输出目录：`.output/public`
- Node.js 版本：22 或更高
- 环境变量：`NUXT_PUBLIC_SITE_URL=https://你的正式域名`

需要咨询表单在生产环境可用时，不能只上传静态 HTML。应改为可运行 Nitro 的 Cloudflare 部署方式，并配置服务端环境变量 `CONTACT_WEBHOOK_URL`。

连接 GitHub 后，推送到 `main` 会触发生产构建；其他分支可用于预览部署。首次部署后，可在 Pages 项目中绑定自定义域名。

`wrangler.jsonc` 中的 `pages_build_output_dir` 表明这是 Pages 静态站点输出目录。Git 集成的构建和自动部署仍需在 Cloudflare 控制台连接仓库并完成上述设置。

## 本地验证

```bash
pnpm install --frozen-lockfile
pnpm run generate
```

检查 `.output/public` 中是否生成 `index.html` 以及 `about`、`services`、`cases`、`insights`、`contact` 等页面。

新增案例或文章 slug 时，必须把对应路径加入 `shared/site-routes.ts`，否则可能不会进入预渲染产物。
