<script setup lang="ts">
import page from '~/content/pages/insights.json'
import insights from '~/content/insights.json'

usePageSeo(page.seo)

const categories = ['全部', ...Array.from(new Set(insights.map((item) => item.category)))]
const active = ref('全部')
const filtered = computed(() =>
  [...insights]
    .filter((item) => active.value === '全部' || item.category === active.value)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
)
</script>

<template>
  <main>
    <PageHero
      eyebrow="INSIGHTS"
      :title="page.h1"
      :intro="page.intro"
      :items="[{ label: '首页', to: '/' }, { label: '资讯中心' }]"
    >
      <div class="flex flex-wrap gap-2">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          class="rounded-full px-4 py-2 text-sm transition"
          :class="
            active === category
              ? 'bg-brand font-semibold text-white shadow-lg shadow-sky-900/30'
              : 'border border-white/20 text-slate-300 hover:border-sky-300/70 hover:text-white'
          "
          @click="active = category"
        >
          {{ category }}
        </button>
      </div>
    </PageHero>

    <div class="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16">
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <InsightCard
          v-for="item in filtered"
          :key="item.slug"
          :slug="item.slug"
          :title="item.title"
          :category="item.category"
          :date="item.date"
          :excerpt="item.excerpt"
        />
      </div>
    </div>
  </main>
</template>
