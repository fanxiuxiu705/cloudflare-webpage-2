import tailwindcss from '@tailwindcss/vite'
import { allIndexablePaths } from './shared/site-routes'

function toPrerenderPath(path: string) {
  if (path === '/') {
    return '/'
  }
  return path.replace(/\/$/, '')
}

export default defineNuxtConfig({
  compatibilityDate: '2026-12-06',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  components: [{ path: '~/components', pathPrefix: false }],
  vite: {
    plugins: [tailwindcss()]
  },
  // EdgeOne Pages 承载 Nuxt SSR 与 server/api 路由。
  // 不指定 Cloudflare 专用 preset，交由 EdgeOne 的 Nuxt 构建适配处理。
  nitro: {
    prerender: {
      // sitemap.xml / robots.txt / llms.txt 不预渲染：运行时按请求域名动态生成，
      // 自动适配 pages.dev 或正式域名
      routes: [...allIndexablePaths().map(toPrerenderPath)],
      crawlLinks: true
    }
  },
  routeRules: {
    '/products': { redirect: { to: '/services/website', statusCode: 301 } },
    '/products/**': { redirect: { to: '/services/website', statusCode: 301 } },
    '/solutions': { redirect: { to: '/services/website', statusCode: 301 } },
    '/solutions/**': { redirect: { to: '/services/website', statusCode: 301 } },
    '/news': { redirect: { to: '/insights', statusCode: 301 } },
    '/news/**': { redirect: { to: '/insights', statusCode: 301 } }
  },
  runtimeConfig: {
    contactWebhookUrl: process.env.CONTACT_WEBHOOK_URL || '',
    contactWebhookSecret: process.env.CONTACT_WEBHOOK_SECRET || '',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || ''
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      meta: [
        { name: 'theme-color', content: '#0284C7' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  }
})
