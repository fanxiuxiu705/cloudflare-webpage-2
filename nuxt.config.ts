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
  // Cloudflare Pages 部署：在 Pages 构建环境中设置 NITRO_PRESET=cloudflare-pages（注意是连字符，
  // Nitro 2.14 下传 cloudflare_pages 会被静默回退为 node-server）。本地未设置时保持 node-server。
  nitro: {
    preset: process.env.NITRO_PRESET || 'cloudflare_module',
    cloudflare: {
      deployConfig: true,
      nodeCompat: true
    },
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
