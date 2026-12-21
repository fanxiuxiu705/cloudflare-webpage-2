<script setup lang="ts">
import page from '~/content/pages/index.json'
import insights from '~/content/insights.json'

const copy = page.insights
const latest = [...insights].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3)
</script>

<template>
  <section class="bg-white px-6 py-20 md:px-10 md:py-24 lg:px-8">
    <div class="mx-auto max-w-7xl">
      <div class="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold tracking-[0.25em] text-brand">{{ copy.eyebrow }}</p>
          <h2 class="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {{ copy.title }}
          </h2>
          <p class="mt-4 text-sm leading-7 text-muted">{{ copy.subtitle }}</p>
        </div>
        <NuxtLink
          :to="copy.moreTo"
          class="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand transition hover:text-sky-800"
        >
          {{ copy.moreLabel }} <span aria-hidden="true">↗</span>
        </NuxtLink>
      </div>

      <div class="divide-y divide-line border-y border-line">
        <NuxtLink
          v-for="item in latest"
          :key="item.slug"
          :to="`/insights/${item.slug}/`"
          class="group grid gap-5 py-8 transition md:grid-cols-[150px_1fr_40px] md:items-center"
        >
          <div>
            <span class="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-medium text-brand">{{
              item.category
            }}</span>
            <p class="mt-3 text-xs text-muted">{{ item.date }}</p>
          </div>
          <div>
            <h3 class="text-lg font-bold text-ink transition group-hover:text-brand">
              {{ item.title }}
            </h3>
            <p class="mt-3 text-sm leading-7 text-muted">{{ item.excerpt }}</p>
          </div>
          <div
            class="hidden text-xl text-muted transition group-hover:translate-x-1 group-hover:text-brand md:block"
            aria-hidden="true"
          >
            ↗
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
