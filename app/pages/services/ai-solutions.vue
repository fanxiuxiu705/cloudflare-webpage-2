<script setup lang="ts">
import content from '~/content/pages/services/ai-solutions.json'

usePageSeo(content.seo)
</script>

<template>
  <main>
    <ServiceDetail
      :eyebrow="content.eyebrow"
      :h1="content.h1"
      :intro="content.intro"
      :highlights="content.highlights"
      :sections="content.sections"
      :related="content.related"
    />
  </main>
</template>
