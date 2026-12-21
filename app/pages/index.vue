<script setup lang="ts">
import page from '~/content/pages/index.json'

usePageSeo(page.seo)

useJsonLd([
  {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: '序光数字',
    alternateName: 'SEQUENCE DIGITAL',
    description: page.seo.description,
    areaServed: ['山西省临汾市', '中国'],
    slogan: '让技术落地，让创意产生价值。',
    url: absoluteUrl('/')
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '序光数字',
    url: absoluteUrl('/')
  }
])
</script>

<template>
  <main>
    <HomeHero />
    <HomeHot />
    <HomeServices />
    <HomeCases />
    <HomeAI />
    <HomeAdvantages />
    <HomeIndustries />
    <HomeInsights />
    <HomeContact />
  </main>
</template>
