<script setup lang="ts">
import insights from '~/content/insights.json'

const route = useRoute()
const item = computed(() => insights.find((entry) => entry.slug === route.params.slug))

if (!item.value) {
  throw createError({ statusCode: 404, statusMessage: '文章不存在' })
}

usePageSeo({
  title: `${item.value.title}｜序光数字`,
  description: item.value.description,
  path: `/insights/${item.value.slug}/`
})

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: item.value.title,
  datePublished: item.value.date,
  dateModified: item.value.date,
  url: absoluteUrl(`/insights/${item.value.slug}/`),
  inLanguage: 'zh-CN',
  description: item.value.description,
  articleSection: item.value.category,
  author: { '@type': 'Organization', name: '序光数字' }
})
</script>

<template>
  <main v-if="item">
    <PageHero
      eyebrow="INSIGHT"
      :title="item.title"
      :items="[
        { label: '首页', to: '/' },
        { label: '资讯中心', to: '/insights/' },
        { label: item.title }
      ]"
    >
      <div class="flex flex-wrap items-center gap-3 text-sm">
        <span
          class="rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1.5 font-medium text-sky-300"
        >
          {{ item.category }}
        </span>
        <span class="text-slate-400">{{ item.date }}</span>
      </div>
    </PageHero>

    <div class="mx-auto max-w-3xl px-6 py-14 md:px-10 md:py-16">
      <article class="space-y-5">
        <p v-for="paragraph in item.paragraphs" :key="paragraph" class="leading-8 text-muted">
          {{ paragraph }}
        </p>
      </article>
      <div class="mt-12 flex flex-wrap gap-3 rounded-2xl border border-line bg-surface p-6 text-sm">
        <NuxtLink to="/services/website/" class="font-medium text-brand hover:text-sky-800"
          >网站建设</NuxtLink
        >
        <NuxtLink to="/services/ai-solutions/" class="font-medium text-brand hover:text-sky-800"
          >AI应用落地</NuxtLink
        >
        <NuxtLink to="/contact/" class="font-medium text-brand hover:text-sky-800"
          >联系咨询</NuxtLink
        >
      </div>
    </div>
  </main>
</template>
