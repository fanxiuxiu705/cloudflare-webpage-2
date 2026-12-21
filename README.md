# 序光数字官网

序光数字（SEQUENCE DIGITAL）官方网站。技术栈为 Nuxt 4 + TypeScript + Tailwind CSS，静态优先，部署目标为 Cloudflare Pages / Workers。

文案与可运营内容在 `app/content/`。首页严格为 8 个内容模块，Header 与 Footer 为全站公共组件。

## 本地开发

```bash
pnpm install
pnpm run dev
```

其他脚本：`build`、`generate`、`preview`、`typecheck`、`lint`。

## 环境变量

复制 `.env.example` 为 `.env`（不要提交 `.env`）：

- `NUXT_PUBLIC_SITE_URL`：正式 HTTPS 域名，用于 canonical 与 sitemap。
- `CONTACT_WEBHOOK_URL`：咨询表单通知地址。未配置时，生产环境会提示通道不可用；开发环境只在服务端日志中记录。

纯静态 `pnpm run generate` 不会提供 `/api/contact`。表单要在线上真正提交，需要可运行的 Nitro（Pages Function / Worker）。

## 发布前注意

1. 替换电话、微信二维码等仍为“待补充”的资料。
2. 演示案例必须保持“演示作品”标注，不要改成虚假客户案例。
3. 设置正式 `NUXT_PUBLIC_SITE_URL` 后检查 Title、Description、canonical、sitemap 和 robots。
4. Cloudflare 普通免费服务不能保证中国大陆访问速度或稳定性。
