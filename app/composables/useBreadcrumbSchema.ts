import { absoluteUrl, useJsonLd } from './usePageSeo'

export interface BreadcrumbItem {
  label: string
  to?: string
}

export function useBreadcrumbSchema(items: BreadcrumbItem[]) {
  const elementList = items.map((item, index) => {
    const entry: Record<string, unknown> = {
      '@type': 'ListItem',
      position: index + 1,
      name: item.label
    }
    if (item.to) {
      const url = absoluteUrl(item.to)
      if (url) {
        entry.item = url
      }
    }
    return entry
  })

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: elementList
  })
}
