<script setup lang="ts">
import page from '~/content/pages/cases.json'
import cases from '~/content/cases.json'

usePageSeo(page.seo)

const categories = ['全部', '网站', '小程序', 'APP与软件', 'AI应用']
const active = ref('全部')
const filtered = computed(() =>
  active.value === '全部' ? cases : cases.filter((item) => item.type === active.value)
)
</script>

<template>
  <main>
    <PageHero
      eyebrow="SELECTED WORKS"
      :title="page.h1"
      :intro="page.intro"
      :items="[{ label: '首页', to: '/' }, { label: '案例展示' }]"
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
      <div class="grid gap-4 md:grid-cols-2">
        <CaseCard
          v-for="item in filtered"
          :key="item.slug"
          :slug="item.slug"
          :name="item.name"
          :type="item.type"
          :industry="item.industry"
          :summary="item.summary"
          :demo="item.demo"
        />
      </div>
    </div>
  </main>
</template>
