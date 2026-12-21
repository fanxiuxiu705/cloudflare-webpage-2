export interface PageSeoInput {
  title: string
  description: string
  path: string
  ogTitle?: string
  ogDescription?: string
}

function normalizePath(path: string) {
  if (path === '/') {
    return '/'
  }
  return path.endsWith('/') ? path : `${path}/`
}

export function absoluteUrl(path: string) {
  const config = useRuntimeConfig()
  const base = String(config.public.siteUrl || '').replace(/\/$/, '')
  if (!base) {
    return undefined
  }
  return `${base}${normalizePath(path)}`
}

export function usePageSeo(input: PageSeoInput) {
  const url = absoluteUrl(input.path)

  useSeoMeta({
    title: input.title,
    description: input.description,
    ogTitle: input.ogTitle || input.title,
    ogDescription: input.ogDescription || input.description,
    ogType: 'website',
    ogUrl: url,
    twitterCard: 'summary'
  })

  if (url) {
    useHead({
      link: [{ rel: 'canonical', href: url }]
    })
  }
}

export function useJsonLd(data: Record<string, unknown> | Array<Record<string, unknown>>) {
  useHead({
    script: [
      {
        type: 'application/ld+json' as 'application/json',
        innerHTML: JSON.stringify(data)
      }
    ]
  })
}
