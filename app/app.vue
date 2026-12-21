<script setup lang="ts">
useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: '序光数字',
  alternateName: 'SEQUENCE DIGITAL',
  slogan: '让技术落地，让创意产生价值。',
  description:
    '序光数字是面向企业数字化建设与 AI 应用落地的技术服务工作室，提供网站建设、小程序、APP、软件定制、SEO 与 AI 应用接入__。',
  url: absoluteUrl('/'),
  telephone: '+8618721647041',
  areaServed: ['山西省临汾市', '中国']
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
