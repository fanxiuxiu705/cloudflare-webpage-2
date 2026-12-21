# AGENTS.md — 企业官网开发规范

> 本文件是本项目的 AI Coding Agent 开发规范和技术约束。
> 所有 AI Agent 在编写、修改、重构代码前，必须先阅读本文件，并遵循其中的约定。
>
> 项目定位：序光数字（SEQUENCE DIGITAL）官方网站，面向中国大陆企业客户。
> 核心目标：SEO 友好、国内可访问、加载速度快、低成本、易维护、可扩展。

---

# 1. 项目目标

开发序光数字官方网站，主要用于：

- 建立专业的数字技术品牌（企业数字化建设与 AI 应用服务工作室）。
- 展示网站建设、小程序、APP、软件定制、AI 应用落地和 SEO 服务。
- 展示案例（无真实项目时仅使用明确标注的演示作品）。
- 发布可运营的资讯文章，获取长期自然搜索流量。
- 提供咨询表单和联系入口，提升转化。
- 通过临汾及全国相关关键词获取搜索流量。
- 为后续后台管理和内容扩展预留能力。

## 1.1 核心原则

开发过程中必须遵循以下优先级：

1. SEO 和搜索引擎可抓取性。
2. 中国大陆用户访问体验。
3. 页面加载性能。
4. 代码质量和可维护性。
5. 安全性。
6. 开发效率。
7. 成本控制。

不能为了追求技术复杂度而引入不必要的依赖和基础设施。

## 1.2 技术选型

| 类别     | 技术                                             | 说明                                          |
| -------- | ------------------------------------------------ | --------------------------------------------- |
| Web 框架 | Nuxt 4                                           | Vue 全栈框架                                  |
| 开发语言 | TypeScript                                       | 严格类型检查                                  |
| UI       | Vue 3                                            | Composition API                               |
| CSS      | Tailwind CSS                                     | 原子化 CSS                                    |
| 服务端   | Nitro                                            | 少量 API 和服务端逻辑                         |
| 数据校验 | 共享 Schema（可演进到 Zod）                      | 服务端必须独立校验                            |
| 部署     | Cloudflare Pages（2026-12 定稿，暂不用 Workers） | 第一阶段静态优先，表单 API 走 Pages Functions |
| 代码管理 | GitHub                                           | Git 版本管理                                  |
| 包管理器 | pnpm（仓库含 pnpm-lock.yaml）                    | 与现有锁文件保持一致                          |

未经项目负责人同意，不得随意替换核心技术栈。PRD 中出现的 Next.js 仅为外部建议，本仓库保持 Nuxt 4。

## 1.3 本项目业务约定（序光数字 PRD V2.0）

品牌名称：序光数字（暂定）。英文：SEQUENCE DIGITAL。口号：让技术落地，让创意产生价值。

服务区域：山西临汾及全国。

首页内容模块严格为 9 个（Header / Footer 不计入，模块组件位于 `app/components/home/`）：

1. 品牌首屏（HomeHero，深色）
2. 热门方案（HomeHot，2026-12 新增，参考 hitcom.cn 版式：三大分类平铺、12 张方案卡片含报价）
3. 核心服务（HomeServices）
4. 精选案例（HomeCases）
5. AI应用落地（HomeAI）
6. 我们的优势（HomeAdvantages）
7. 行业解决方案（HomeIndustries）
8. 资讯与知识（HomeInsights，首页仅展示最新 3 篇）
9. 联系与转化（HomeContact）

不得擅自增加首页模块，不得把全部业务正文堆在首页，不得虚构团队规模、客户数量、资质、从业年限、模型能力、私有化或数据安全能力。

文案和可运营内容放在 `app/content/` 的 JSON 中，页面负责组合与 SEO，不把整站文案散写在多个组件里。

第一期独立页面：

```text
/
/services/website/
/services/miniprogram/
/services/app/
/services/software/
/services/ai-solutions/
/services/seo/
/cases/
/insights/
/about/
/contact/
```

旧占位路径 `/products/`、`/solutions/`、`/news/` 必须 301 到对应新地址。

---

# 2. 架构设计原则

## 2.1 静态优先

本项目是企业内容展示网站，不是复杂 Web SaaS 应用。

默认采用 SSG（Static Site Generation）。

以下页面原则上使用静态生成：

- 首页
- 服务详情
- 案例列表与案例详情
- 资讯列表与文章详情
- 关于我们
- 联系我们
- sitemap.xml
- robots.txt

只有确实需要运行时数据的页面或接口才考虑 SSR。

## 2.2 API 设计

API 使用 Nuxt Nitro Server API。

目录：

`server/api/`

示例：

- `server/api/contact.post.ts`

约束：

- 不得把 API Key 暴露在浏览器端。
- 所有敏感配置必须通过服务端环境变量或 Cloudflare Secrets 注入。
- 所有外部输入必须进行服务端校验。
- 不得信任客户端提交的数据。
- 必须处理异常情况。
- API 不得返回内部异常堆栈。
- 联系表单必须有反垃圾和频率限制措施。
- API 返回结构应保持统一。

不需要数据库的业务，不得为了架构完整性而引入数据库。

## 2.3 基础设施原则

第一阶段：

- 使用 Cloudflare Pages（2026-12 定稿，暂停 Workers 方案）。
- 使用 pages.dev 免费子域名。
- 静态图片放在项目公共资源目录。
- 不使用 VPS。
- 不使用独立 Node.js 服务。
- 不引入 Redis。
- 不引入不必要的数据库。
- 暂不引入 R2，除非图片资源规模确实需要。

第二阶段：

当网站有正式域名、备案和国内访问要求时，再评估国内云厂商及 CDN。

注意：Cloudflare 普通免费服务不能保证中国大陆访问速度和稳定性。不得在项目文档或对外宣传中承诺未经验证的国内访问 SLA。

---

# 3. 项目目录规范

推荐结构：

```text
.
├── app/
│   ├── assets/
│   │   └── css/
│   │       └── main.css
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── business/
│   │   └── seo/
│   ├── composables/
│   ├── layouts/
│   ├── middleware/
│   ├── pages/
│   │   ├── index.vue
│   │   ├── about/
│   │   ├── services/
│   │   ├── cases/
│   │   ├── insights/
│   │   └── contact.vue
│   ├── plugins/
│   └── utils/
│
├── app/content/
│   ├── pages/
│   ├── cases.json
│   └── insights.json
│
├── public/
│   ├── images/
│   ├── icons/
│   ├── favicon.ico
│   ├── robots.txt
│   └── og/
│
├── server/
│   ├── api/
│   ├── middleware/
│   └── utils/
│
├── shared/
│   ├── types/
│   └── schemas/
│
├── scripts/
│
├── tests/
│
├── nuxt.config.ts
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
└── AGENTS.md
```

实际目录可以根据业务调整，但必须保持职责清晰。

## 3.1 目录职责

### app/components

存放可复用 Vue 组件。

按业务分类，不要将所有组件放入同一个目录。

### app/composables

存放可复用的组合式逻辑。

例如：

- useSeo
- useSiteConfig
- useContactForm

### app/utils

存放纯函数和通用工具。

不得把业务组件或页面逻辑放在这里。

### app/pages

存放路由页面。

页面组件负责页面组合和数据组织，不承担大量通用业务逻辑。

### content

存放可静态化的服务、案例、资讯等内容。

### server/api

存放 Nitro API。

### shared

存放前后端共享的类型和 Schema。

---

# 4. Nuxt 开发规范

## 4.1 Vue 编码规范

统一使用：

- Vue 3 Composition API。
- `<script setup lang="ts">`。
- TypeScript。
- 组合式 API。
- 单文件组件。

推荐：

```vue
<script setup lang="ts">
const title = '企业官网'

const description = '企业产品与解决方案介绍'
</script>

<template>
  <main>
    <h1>{{ title }}</h1>
    <p>{{ description }}</p>
  </main>
</template>
```

禁止：

- 新代码使用 Options API。
- 无必要地使用 `any`。
- 在组件中重复实现相同业务逻辑。
- 在模板中编写复杂计算。
- 滥用全局状态。
- 为简单静态内容引入复杂状态管理。

## 4.2 TypeScript

必须优先定义明确类型。

推荐：

```ts
export interface Product {
  id: string
  name: string
  slug: string
  description: string
  image: string
}
```

避免：

```ts
const product: any = {}
```

如果第三方库类型不完整，应优先补充类型定义，而不是大范围使用 `any`。

## 4.3 组件规范

组件应遵循单一职责原则。

组件命名使用 PascalCase。

例如：

- SiteHeader.vue
- SiteFooter.vue
- ProductCard.vue
- NewsCard.vue
- ContactForm.vue

组件必须：

- 具有明确职责。
- 避免过多 Props。
- 合理拆分复杂业务逻辑。
- 不重复实现公共 UI。
- 保持可测试性。

不要为了组件化而把简单的几行静态 HTML 拆分成大量组件。

---

# 5. SEO 开发规范

SEO 是本项目的核心需求，所有页面开发必须考虑搜索引擎。

## 5.1 页面渲染

重要内容页面必须支持预渲染或服务端输出 HTML。

禁止将整个官网实现为纯 SPA。

禁止依赖客户端 JavaScript 才能显示核心业务内容。

搜索引擎访问页面时，必须能够直接获取：

- 页面标题。
- 页面描述。
- 页面 H1。
- 核心正文。
- 主要导航链接。
- 产品和服务信息。

## 5.2 Metadata

每个页面必须配置独立的：

- title
- description
- canonical
- Open Graph 信息

使用 Nuxt 的 `useSeoMeta()` 和 `useHead()`。

示例：

```ts
useSeoMeta({
  title: '企业名称 - 企业产品和解决方案',
  description: '企业产品、技术能力及行业解决方案介绍。',
  ogTitle: '企业名称',
  ogDescription: '企业产品与服务介绍',
  ogType: 'website'
})
```

要求：

- 不允许所有页面使用同一个 title。
- 不允许所有页面使用同一个 description。
- 不允许 canonical 指向错误域名。
- 不允许测试域名进入正式环境 SEO 配置。
- 页面内容发生变化时，必须检查 Metadata 是否同步更新。

正式域名必须通过统一站点配置管理，禁止在多个组件内硬编码。

## 5.3 URL 规范

URL 必须：

- 简短。
- 稳定。
- 语义明确。
- 尽量使用小写英文 slug。
- 不包含无意义参数。
- 避免重复 URL。

推荐：

```text
/
/about/
/services/website/
/services/ai-solutions/
/cases/
/cases/demo-manufacturer-website/
/insights/
/insights/website-seo-basics/
/contact/
```

不要随意修改已经被搜索引擎收录的 URL。

确实需要修改时，必须制定 301 重定向方案。

## 5.4 Sitemap

必须生成动态或构建时 Sitemap。

Sitemap 只允许包含：

- 正式页面。
- 可访问页面。
- 允许索引的页面。
- canonical 正确的页面。

禁止包含：

- 404 页面。
- 测试页面。
- 后台页面。
- noindex 页面。
- 重复 URL。

新增重要页面时必须考虑 Sitemap 是否自动收录。

lastmod 维护规则：

- sitemap 的 lastmod 日期来自 `shared/page-lastmod.ts` 的手工配置，禁止改回"取当前日期"的自动生成。
- 某个页面内容大幅修改后，把该页面在 `pages` 中的日期改为修改当天（YYYY-MM-DD）；小幅文字调整可不改。
- 新增页面时，必须在 `page-lastmod.ts` 的 `pages` 中登记路径与日期，未登记的页面回退到 `default` 日期。

## 5.5 Robots

必须配置 robots.txt。

不得无意中屏蔽：

- 首页。
- 服务页面。
- 案例页面。
- 资讯页面。
- CSS 和必要的 JS 资源。

正式环境和测试环境必须区别对待。

测试环境应防止被搜索引擎索引。

## 5.6 结构化数据

根据页面类型添加 JSON-LD。

适用类型：

- Organization
- WebSite
- BreadcrumbList
- Article
- Product（仅在确实符合产品结构化数据规范时使用）

禁止：

- 虚构评分。
- 虚构评论。
- 虚构价格。
- 虚构公司资质。
- 虚构联系方式。

结构化数据必须与页面真实可见内容一致。

## 5.7 HTML 语义

页面必须使用语义化 HTML。

推荐：

- header
- nav
- main
- section
- article
- aside
- footer

每个主要页面应具有清晰的 H1。

标题层级应合理，不得为了视觉效果滥用 H 标签。

重要导航必须使用真实 `<a href>` 链接。

## 5.8 GEO（生成式引擎优化）

面向 AI 搜索引擎（豆包、Kimi、元宝、ChatGPT 搜索等）的优化已配置，改动时不得破坏：

- `server/routes/llms.txt.ts`：AI 引擎站点摘要，构建时预渲染为 `/llms.txt`；链接在配置 `NUXT_PUBLIC_SITE_URL` 后自动变为绝对地址。
- `server/routes/robots.txt.ts`：显式放行 GPTBot、OAI-SearchBot、ClaudeBot、PerplexityBot、ByteSpider（豆包）、Baiduspider 等 AI / 搜索爬虫。
- 结构化数据：app.vue 全局 Organization（含真实电话 +8618721647041、服务区域）、首页 ProfessionalService + WebSite、资讯 Article、联系页 FAQPage（内容必须与页面可见 FAQ 一致）、各页 BreadcrumbList。
- 新增 GEO 相关文件或爬虫规则时，保持「内容与页面可见文字一致、不虚构」的原则。

---

# 6. 性能规范

性能是重要指标，但不能以牺牲 SEO 和可访问性为代价。

## 6.1 图片

图片优先使用：

- AVIF
- WebP

图片规范：

- 避免上传超大原图。
- 根据实际展示尺寸提供图片。
- 为图片填写有意义的 alt。
- 非首屏图片使用懒加载。
- 首屏关键图片避免不合理的延迟加载。
- 尽量避免 CLS 布局偏移。
- 图片必须明确宽高或使用稳定的容器比例。

小规模图片优先放在 `public/images/`。

图片数量增加后，再评估对象存储。

## 6.2 JavaScript

要求：

- 不引入不必要的客户端 JavaScript。
- 能静态生成的内容不要动态请求。
- 避免大型依赖。
- 第三方 SDK 按需加载。
- 不滥用全局状态。
- 不为了简单交互引入大型状态管理方案。

## 6.3 Core Web Vitals

重点关注：

- LCP
- INP
- CLS

开发时优先保证移动端体验。

目标参考：

- LCP 不超过 2.5 秒。
- INP 不超过 200ms。
- CLS 不超过 0.1。

这些是体验目标，不是对所有网络环境的保证。

---

# 7. API 和安全规范

## 7.1 API 输入校验

所有 API 必须验证输入。

推荐使用 Zod。

示例：

```ts
import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  message: z.string().min(10).max(2000)
})
```

服务端必须独立验证，不能依赖前端校验。

## 7.2 联系表单

联系表单字段以 PRD 为准：联系人、联系电话、企业名称、项目类型、需求描述。

至少需要：

- 联系人与电话校验。
- 企业名称与项目类型校验。
- 需求描述长度限制。
- 请求频率限制。
- 蜜罐等反垃圾措施。
- 服务端异常处理。
- 成功和失败状态提示。
- 可靠通知（`CONTACT_WEBHOOK_URL`）或明确提示通道未配置。

表单投递优先级（`server/api/contact.post.ts`）：

1. 配置了 `CONTACT_WEBHOOK_URL` → 转发 webhook。
2. 未配置 webhook 但绑定了 KV 命名空间 `LEADS_KV` → 写入 KV 持久保存（key 形如 `lead:<时间戳>:<随机串>`）。
3. 本地开发环境 → 仅打印日志。
4. 生产环境两者皆无 → 返回 503 并引导用户改用电话 / 微信，禁止静默丢弃需求。

Pages Functions 文件系统只读且临时，禁止实现"写文件保存需求"的逻辑，持久化只能用 KV / D1 / webhook。

纯静态 `nuxt generate` 不会部署 `/api/contact`。需要表单真正可用时，必须部署可运行 Nitro 的 Pages Function / Worker，不能只上传静态 HTML。

不得直接将表单提交内容无校验地转发给第三方服务。

## 7.3 环境变量

敏感配置只能存在服务端。

禁止：

- 将 API Key 写在源码中。
- 将 Secret 提交到 Git。
- 在客户端暴露邮件服务 Token。
- 在日志中输出敏感信息。

提供 `.env.example`，但只能包含变量名称和示例占位值。

## 7.4 安全响应

根据实际部署能力配置：

- Content-Security-Policy
- X-Content-Type-Options
- Referrer-Policy
- Strict-Transport-Security

CSP 应按真实资源来源配置，不能简单使用可能破坏应用的策略。

---

# 8. Cloudflare 部署规范

## 8.1 部署目标

第一阶段使用 Cloudflare Pages（2026-12 定稿）。

免费子域名：

`项目名.pages.dev`

未来可绑定公司正式域名。

部署要点：

- Nitro 构建使用 `cloudflare_pages` preset（部署时通过 `NITRO_PRESET=cloudflare_pages` 或部署配置指定，不要在 `nuxt.config.ts` 中硬编码，以免影响本地默认构建）。
- `/api/contact` 由 Pages Functions 承载（Nitro 构建产物已包含），纯静态 `nuxt generate` 不含 API，不得用于正式部署。
- 环境变量 `CONTACT_WEBHOOK_URL`、`NUXT_PUBLIC_SITE_URL` 在 Pages 项目设置中配置。

## 8.2 部署原则

- 使用 Cloudflare 官方支持的 Nuxt/Nitro 部署方案。
- 锁定经过验证的 Nuxt、Nitro 和 Wrangler 版本。
- 不盲目升级依赖。
- 不在构建过程中访问必须依赖用户身份的外部服务。
- 构建产物必须经过本地验证。
- 部署前执行类型检查和构建检查。

## 8.3 静态生成

优先使用 Nuxt prerender。

对于动态路由，必须确保构建过程知道需要生成哪些 URL。

例如：

- 服务详情。
- 案例详情。
- 资讯详情。

不能假设所有动态路由都会自动被预渲染。

每次新增内容时，必须验证对应页面是否进入最终构建产物。

## 8.4 国内访问

Cloudflare 普通免费服务不能保证中国大陆网络访问速度和稳定性。

正式上线前必须测试：

- 电信。
- 联通。
- 移动。
- 不同省份。
- 百度爬虫抓取。

如果正式业务要求大陆访问稳定，应评估大陆合规托管和 CDN。

---

# 9. 内容管理规范

企业官网内容必须真实、准确。

禁止 AI Agent 自行编造：

- 企业成立时间。
- 注册资本。
- 企业资质。
- 客户名单。
- 合作伙伴。
- 产品性能数据。
- 产品认证。
- 联系方式。
- 企业获奖记录。

缺少真实资料时：

1. 使用明确的待填写占位内容。
2. 向项目负责人提出需要补充的信息。
3. 不得把虚构内容当成真实信息提交。

案例和资讯内容应具有清晰的数据结构。新增 slug 时同步 `shared/site-routes.ts`。

内容变更时，应检查：

- 页面标题。
- 页面描述。
- 图片 alt。
- Sitemap。
- 结构化数据。
- 内部链接。

---

# 10. 代码质量与测试

每次完成开发任务后，应尽可能执行：

```bash
pnpm run typecheck
pnpm run lint
pnpm run build
```

如果项目没有配置对应脚本，应先检查 package.json，不得假设命令已经存在。

## 10.1 测试要求

重要页面应覆盖：

- 正常访问。
- 页面刷新。
- 深层路由访问。
- 移动端布局。
- SEO Metadata。
- 页面 404。
- 图片加载。
- 表单提交。
- API 异常情况。

重要 API 应覆盖：

- 正常请求。
- 缺少参数。
- 参数格式错误。
- 超长输入。
- 非法输入。
- 频率限制。

## 10.2 代码修改原则

AI Agent 在修改代码时：

1. 先阅读相关代码。
2. 理解现有架构。
3. 尽量局部修改。
4. 不随意重构无关模块。
5. 不随意删除已有功能。
6. 不随意增加依赖。
7. 不引入未经验证的部署配置。
8. 不修改无关文件。
9. 发现潜在问题时先说明。
10. 修改完成后执行适当验证。

如果任务涉及核心架构变化，必须先说明影响和替代方案。

---

# 11. UI 和交互规范

官网整体风格应体现：

- 专业。
- 简洁。
- 可信赖。
- 现代。
- 企业品牌感。
- 良好的移动端体验。

UI 要求：

- 保持统一的间距系统。
- 保持统一的字体规范。
- 保持统一的颜色体系。
- 组件样式可复用。
- 动画克制。
- 不使用过度炫技的交互。
- 重要业务内容优先展示。
- 不牺牲可访问性换取视觉效果。

响应式设计至少覆盖：

- 手机。
- 平板。
- 桌面。

导航、按钮、表单必须支持键盘操作和合理的焦点状态。

---

# 12. 开发流程

每个功能按照以下流程执行：

1. 分析需求。
2. 检查现有代码。
3. 确定页面结构和数据结构。
4. 确定 SEO 方案。
5. 实现组件和页面。
6. 实现必要的 API。
7. 处理移动端适配。
8. 检查安全性。
9. 执行类型检查。
10. 执行构建。
11. 检查最终输出。
12. 汇报修改内容和验证结果。

对于重要页面，开发前应先明确：

- 页面目的。
- 目标用户。
- 核心关键词。
- 页面主要内容。
- 内部链接。
- 页面 Metadata。
- 页面结构化数据需求。

---

# 13. AI Agent 工作规则

AI Agent 必须遵循：

- 不要擅自更换技术栈。
- 不要擅自引入数据库。
- 不要擅自引入大型依赖。
- 不要为了实现简单功能过度设计。
- 不要编造业务信息。
- 不要把敏感信息写入前端。
- 不要忽略 SEO。
- 不要默认所有页面都使用 SSR。
- 不要默认所有页面都使用客户端渲染。
- 不要未经验证就声称部署成功。
- 不要未经测试就声称网站在中国大陆访问稳定。
- 不要在未获得授权的情况下对第三方系统执行安全扫描。

当需求不明确时：

1. 优先沿用现有项目规范。
2. 对非关键细节采用最简单、可维护的实现。
3. 对涉及品牌资料、真实业务数据、安全权限和生产部署的关键问题主动询问。
4. 不要重复询问本文件已经明确的技术决策。

每次任务结束时，简要报告：

- 完成了什么。
- 修改了哪些文件。
- 使用了什么技术方案。
- 执行了哪些验证。
- 尚存哪些问题。
- 是否需要人工配置环境变量或平台设置。

---

# 14. 项目阶段规划

## Phase 1：项目基础

- 创建 Nuxt 4 项目。
- 配置 TypeScript。
- 配置 Tailwind CSS。
- 建立基础目录。
- 建立公共布局。
- 建立 SEO 基础配置。
- 配置 Cloudflare 部署环境。

## Phase 2：官网页面（与 PRD 阶段对齐）

- 首页 9 个内容模块、Header、Footer。
- 六个服务详情页。
- 案例列表/详情（演示作品必须标注）。
- 资讯列表/详情。
- 关于我们、联系我们。

## Phase 3：SEO

- 页面 Metadata。
- Sitemap。
- Robots。
- Canonical。
- JSON-LD。
- Open Graph。
- 内部链接。
- 图片 alt。

## Phase 4：API

- 联系表单。
- 服务端参数验证。
- 反垃圾。
- 频率限制。
- 邮件通知。

## Phase 5：性能和安全

- 图片优化。
- Core Web Vitals。
- 安全响应头。
- API 安全。
- 移动端测试。
- 页面可访问性。

## Phase 6：上线

- Cloudflare Pages 部署。
- 配置免费子域名（pages.dev）。
- 检查 HTTPS。
- 检查所有页面。
- 提交百度搜索资源平台。
- 配置 Google Search Console。
- 监控访问和收录情况。

## Phase 7：正式化

- 购买独立企业域名。
- 根据部署区域和业务情况完成备案及合规确认。
- 评估国内 CDN。
- 迁移正式域名。
- 设置旧域名重定向。
- 更新 Sitemap 和 Canonical。

---

# 15. 最终技术决策

本项目默认采用：

**Nuxt 4 + TypeScript + Tailwind CSS + Nitro + Cloudflare Pages**

核心架构：

**SSG 优先，必要时 SSR，少量 API 使用 Nitro。**

核心目标：

**以尽可能低的成本，建设一个 SEO 友好、性能优秀、安全、适合中国大陆企业客户访问、未来可持续扩展的企业官网。**

所有技术决策都应服务于业务目标，而不是为了使用某项技术而增加项目复杂度。

---

# 16. 已确认的视觉规范（2026-12 定稿，AI 不得擅自更改）

## 16.1 色彩体系

全站为「品牌青蓝 + 深海军蓝」双色系，色值必须使用以下 token / 类名，不得自行发明颜色：

| 用途                                                         | 值                | 实现方式                                                          |
| ------------------------------------------------------------ | ----------------- | ----------------------------------------------------------------- |
| 品牌主色（按钮、价格、强调文字、图标）                       | `#0284C7`         | `--color-brand` token（main.css），类名 `text-brand` / `bg-brand` |
| 深色底（导航、页脚、首屏 Hero、内页 PageHero、首页 AI 区块） | `#0A1122`         | 直接写 `bg-[#0A1122]`                                             |
| 高亮强调色（深色底上的文字、导航激活项、标签深色档）         | sky-300 `#7DD3FC` | Tailwind `text-sky-300` / `border-sky-300`                        |
| 浅底上的强调文字                                             | sky-600 `#0284C7` | Tailwind `text-sky-600`                                           |
| 深色文字                                                     | `#111827`         | `--color-ink`                                                     |
| 辅助灰                                                       | `#64748B`         | `--color-muted`                                                   |
| 浅色背景                                                     | `#F8FAFC`         | `--color-surface`                                                 |
| 默认边框                                                     | `#E2E8F0`         | `--color-line`（border-line）                                     |

已弃用：旧品牌蓝 `#2563EB` 及所有 `blue-*` 类（全仓不得再出现 `blue-` 前缀类名，改动前可用 grep 自查）。

## 16.2 首屏与页面结构

- 全站页面结构为「深色首屏 + 浅色正文 + 深色页脚」：
  - 首页首屏：HomeHero（深色 #0A1122、网格纹理、sky 光晕、渐变副标题文字）。
  - 内页首屏：统一使用 `app/components/common/PageHero.vue`（深色、含英文 eyebrow、面包屑）。
  - 首页 AI 区块：纯色 #0A1122 深底，不加光晕和网格纹理（负责人明确要求过）。
- Header 与 Footer 均为深色（#0A1122），Header 为 sticky 带毛玻璃。
- 首页模块顺序见 1.3，不得增删或调换。

## 16.3 按钮

- 按钮一律使用纯色 `bg-brand`（#0284C7），**禁止渐变按钮**（曾明确要求去掉）。
- 深色底上的次级按钮：透明底 + `border-white/20`，悬停 `border-sky-300/70`。
- 白底上的悬停反馈统一为 `hover:opacity-90` 或品牌色文字变化。

## 16.4 边框规则（负责人多次强调，必须严格遵守）

- 所有边框一律 **1px**，禁止 border-2 及以上。
- 默认（非悬停）状态：保持 `--color-line`（#E2E8F0）或深色底上的 `border-white/10`、`/15`、`/20`。
- 悬停高亮：边框色统一变为 `sky-300`（浅底实色 `hover:border-sky-300`，深底半透明 `hover:border-sky-300/60~70`）。
- 例外：首页热门方案卡片默认边框即 sky-300（负责人明确要求）；服务卡中 AI 卡默认边框 sky-500/60 高亮（负责人明确要求）。
- 不得把默认边框改成 sky-300「一刀切」——负责人明确恢复过默认灰。

## 16.5 标签与徽章

- 服务卡片标签（浅色卡）：`bg-sky-100/80` + `text-sky-700`（对比度优化后的定稿）。
- 服务卡片标签（AI 深色卡）：`bg-sky-400/15` + `text-sky-300`。
- 深色 Hero 上的英文 eyebrow：`border-sky-400/25` + `bg-sky-400/10` + `text-sky-300`。

## 16.6 表单与交互

- 输入框禁止 outline：全局 `:focus-visible` 规则在 main.css 中已排除 `input/textarea/select`，输入框聚焦反馈使用 `ring-brand/30 focus:ring-2`，不得改回 outline。
- 桌面端「服务项目」下拉为状态驱动（`dropdownOpen`）：点击任何二级项或路由跳转后必须关闭（有 router 兜底监听），不得改回纯 CSS hover。
- 移动端菜单点击链接后收起（`open = false`）。

## 16.7 图标与品牌元素

- favicon：`public/favicon.svg`，纯色 #0284C7 方块 + 白色「序」字；`theme-color` 同为 #0284C7。
- 品牌「序」字方块（导航 Logo、页脚、Hero 中央）：纯色 `bg-brand`，禁止渐变。

---

# 17. 已确认的真实业务信息（负责人提供，可直接使用）

以下信息为负责人 2026-12 确认的真实资料，写入内容时直接使用，不必再次询问：

- 联系电话：`18721647041`，展示格式 `187-2164-7041`（`tel:` 链接用原始号码，展示用带连字符格式；字段在 `app/content/contact.json` 的 `phone` / `phoneDisplay`）。
- 微信二维码图片：`public/images/wechat-qr.jpg`；展示规则为**只展示二维码图片本身**，不加说明文字。
- 导航右侧 CTA：文案「联系电话 187-2164-7041」，链接为 `tel:18721647041`（配置在 `app/content/components/SiteHeader.json`）。
- 服务区域：山西临汾及全国。

首页热门方案报价（参考 hitcom.cn 对标，负责人认可后填入 `index.json` 的 `hot.tabs[].items[].price`；未经确认不得改动价格数字）。

仍属空白、必须保持占位并主动向负责人索要的信息（禁止编造）：

- ICP 备案号（页脚 `SiteFooter.json` 的 `copyrightPrefix`）。
- 真实案例（`cases.json` 中 4 条均为 demo，需负责人提供：项目名称、类型、行业、摘要、背景、方案、功能点、截图）。
- 部署环境变量：`NUXT_PUBLIC_SITE_URL`、`CONTACT_WEBHOOK_URL`。

首页 Title：`临汾网站建设_软件开发与AI应用落地_序光数字`
首页 Description 与 H1 以 `app/content/pages/index.json` 为准，不得把 Title 当成 H1 复制错位。

当前 CMS：JSON 文件即可增删案例和文章。后台管理属于后续阶段，未实现前不要引入数据库或第三方 CMS。

---

# 18. 已踩过的坑（修改代码前先看）

1. **组件自动导入命名**：`nuxt.config.ts` 已设置 `components: [{ pathPrefix: false }]`，组件按文件名注册（如 `SiteHeader.vue` → `<SiteHeader>`、`home/HomeContact.vue` → `<HomeContact>`、`business/ContactForm.vue` → `<ContactForm>`）。曾因写成 `LayoutSiteHeader`、`BusinessContactForm` 导致组件静默不渲染，改前先核对实际文件名。
2. **全局 CSS 必须分层**：`main.css` 中未分层的规则会覆盖 Tailwind 工具类（曾导致 `a { color: inherit }` 让按钮文字隐形）。新增全局样式必须放进 `@layer base`。
3. **Tailwind 默认边框色**：未显式指定颜色的 `border-t` 等会使用 currentColor，必须显式给 `border-line` 或具体色值。
4. **pnpm + Node 22.19**：构建时会打印 Node 版本不受支持的警告（要求 ^22.21.0），属已知环境噪音，不是本次改动引入的错误；`pnpm.ps1` 的 NativeCommandError 包装同理，看真实退出码和输出判断成败。
5. **验证命令**：`pnpm run typecheck` → `pnpm run lint` → `pnpm run build`（64 路由预渲染），UI 改动后尽量再用浏览器逐页核对深浅对比、移动端溢出。

---

文档版本：1.2  
项目类型：序光数字官方网站  
目标市场：中国大陆（临汾及全国）  
默认渲染策略：SSR 优先  
默认部署目标：Cloudflare Pages（Pages Functions 承载 API）  
视觉规范定稿时间：2026-12
