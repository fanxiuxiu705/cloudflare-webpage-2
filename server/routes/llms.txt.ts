export default defineEventHandler((event) => {
  // 域名优先级：环境变量配置 > 当前请求域名（自动适配 pages.dev 或正式域名）
  const configured = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')
  const requestOrigin = getRequestURL(event).origin.replace(/\/$/, '')
  const siteUrl = configured || requestOrigin
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600')

  const link = (path: string, label: string) => {
    const href = siteUrl ? `${siteUrl}${path === '/' ? '/' : path}` : path
    return `- [${label}](${href})`
  }

  const lines = [
    '# 序光数字（SEQUENCE DIGITAL）',
    '',
    '> 序光数字是面向企业数字化建设与 AI 应用落地的技术服务工作室，提供网站建设、小程序与公众号开发、APP 与软件定制、AI 应用落地、SEO 与数字化运营服务。服务区域为山西临汾及全国。联系电话 187-2164-7041，支持全国远程交付。',
    '',
    '## 主要页面',
    '',
    link('/', '首页（含热门方案与报价）'),
    link('/services/website/', '网站建设服务'),
    link('/services/miniprogram/', '小程序与公众号开发'),
    link('/services/app/', 'APP 与软件开发'),
    link('/services/software/', '软件定制'),
    link('/services/ai-solutions/', 'AI 应用落地'),
    link('/services/seo/', 'SEO 与数字化运营'),
    link('/cases/', '案例展示'),
    link('/insights/', '资讯与知识'),
    link('/about/', '关于我们'),
    link('/contact/', '联系我们（电话、微信二维码、项目需求表单）'),
    '',
    '## 服务范围',
    '',
    '- 企业官网 / 营销型网站 / 手机移动端 / 场景 H5',
    '- 微信小程序 / 公众号 / 分销商城 / 预约与跑腿类平台',
    '- APP 与企业软件定制开发',
    '- 企业 AI 应用落地（知识库、智能客服等场景）',
    '- SEO 优化与数字化运营',
    '',
    '## 联系方式',
    '',
    '- 电话：187-2164-7041',
    '- 服务区域：山西临汾及全国',
    '- 合作流程：电话或表单沟通需求 → 方案与报价评估 → 确认后开发交付',
    ''
  ]

  return `${lines.join('\n')}\n`
})
