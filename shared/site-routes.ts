export const staticPagePaths = [
  '/',
  '/about/',
  '/contact/',
  '/cases/',
  '/insights/',
  '/services/website/',
  '/services/miniprogram/',
  '/services/app/',
  '/services/software/',
  '/services/ai-solutions/',
  '/services/seo/'
]

export const caseSlugs = [
  'demo-manufacturer-website',
  'demo-booking-miniprogram',
  'demo-member-admin',
  'demo-ai-knowledge-base'
]

export const insightSlugs = [
  'linfen-website-building-guide',
  'website-seo-basics',
  'custom-software-delivery',
  'enterprise-ai-adoption',
  'sme-digitalization-checklist'
]

export function allIndexablePaths() {
  return [
    ...staticPagePaths,
    ...caseSlugs.map((slug) => `/cases/${slug}/`),
    ...insightSlugs.map((slug) => `/insights/${slug}/`)
  ]
}
