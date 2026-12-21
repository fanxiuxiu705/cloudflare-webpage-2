import { allIndexablePaths } from '../../shared/site-routes'
import { pageLastmod } from '../../shared/page-lastmod'

export default defineEventHandler((event) => {
  // 域名优先级：环境变量配置 > 当前请求域名（自动适配 pages.dev 或正式域名）
  const configured = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')
  const requestOrigin = getRequestURL(event).origin.replace(/\/$/, '')
  const siteUrl = configured || requestOrigin
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600')

  const body = allIndexablePaths()
    .map((path) => {
      const loc = `${siteUrl}${path === '/' ? '/' : path}`
      // lastmod 依据 shared/page-lastmod.ts 的手工配置，页面内容大改后更新对应日期
      const lastmod = pageLastmod.pages[path] ?? pageLastmod.default
      return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
})
