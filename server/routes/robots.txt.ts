export default defineEventHandler((event) => {
  // 域名优先级：环境变量配置 > 当前请求域名（自动适配 pages.dev 或正式域名）
  const configured = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')
  const requestOrigin = getRequestURL(event).origin.replace(/\/$/, '')
  const siteUrl = configured || requestOrigin
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600')

  const aiCrawlers = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'PerplexityBot',
    'ByteSpider',
    'Baiduspider',
    'Googlebot',
    'bingbot'
  ]

  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /api/', '']
  for (const agent of aiCrawlers) {
    lines.push(`User-agent: ${agent}`, 'Allow: /', '')
  }
  lines.push(`Sitemap: ${siteUrl}/sitemap.xml`)
  return `${lines.join('\n')}\n`
})
