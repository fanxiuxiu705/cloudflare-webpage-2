<script setup lang="ts">
import cases from '~/content/cases.json'

const route = useRoute()
const item = computed(() => cases.find((entry) => entry.slug === route.params.slug))

if (!item.value) {
  throw createError({ statusCode: 404, statusMessage: '案例不存在' })
}

usePageSeo({
  title: `${item.value.name}｜案例展示｜序光数字`,
  description: item.value.summary,
  path: `/cases/${item.value.slug}/`
})
</script>

<template>
  <main v-if="item">
    <PageHero
      eyebrow="CASE STUDY"
      :title="item.name"
      :intro="item.summary"
      :items="[
        { label: '首页', to: '/' },
        { label: '案例展示', to: '/cases/' },
        { label: item.name }
      ]"
    >
      <div class="flex flex-wrap items-center gap-2 text-xs">
        <span class="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-slate-300">{{
          item.type
        }}</span>
        <span class="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-slate-300">{{
          item.industry
        }}</span>
        <span
          v-if="item.demo"
          class="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 font-medium text-amber-300"
        >
          演示作品
        </span>
      </div>
    </PageHero>

    <div class="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16">
      <div class="grid gap-4 md:grid-cols-2">
        <figure
          v-for="screen in item.screens"
          :key="screen.label"
          class="overflow-hidden rounded-2xl border border-line bg-surface p-6"
        >
          <div
            class="h-40 rounded-xl border border-line bg-gradient-to-br from-sky-100 via-white to-cyan-100"
            role="img"
            :aria-label="screen.alt"
          />
          <figcaption class="mt-3 text-sm text-muted">
            {{ screen.label }}（示意图，非真实客户后台）
          </figcaption>
        </figure>
      </div>

      <section class="mt-12 max-w-3xl">
        <h2 class="text-2xl font-semibold text-ink">项目背景</h2>
        <p class="mt-4 leading-8 text-muted">{{ item.background }}</p>
      </section>
      <section class="mt-10 max-w-3xl">
        <h2 class="text-2xl font-semibold text-ink">解决方案</h2>
        <p class="mt-4 leading-8 text-muted">{{ item.solution }}</p>
      </section>
      <section class="mt-10 max-w-3xl">
        <h2 class="text-2xl font-semibold text-ink">功能介绍</h2>
        <ul class="mt-4 list-disc space-y-2 pl-5 text-muted">
          <li v-for="feature in item.features" :key="feature">{{ feature }}</li>
        </ul>
      </section>
      <section class="mt-10 max-w-3xl">
        <h2 class="text-2xl font-semibold text-ink">技术说明</h2>
        <p class="mt-4 leading-8 text-muted">{{ item.tech }}</p>
      </section>
      <div class="mt-12">
        <ContactCta
          title="如果这接近你的业务场景，可以从沟通范围开始。"
          text="演示作品用于说明结构。真实项目会按你的流程、资料和验收标准单独设计。"
        />
      </div>
    </div>
  </main>
</template>
