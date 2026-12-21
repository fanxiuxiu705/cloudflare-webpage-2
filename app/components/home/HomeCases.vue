<script setup lang="ts">
import copy from '~/content/pages/index.json'
import cases from '~/content/cases.json'

const gradients = [
  'from-sky-900 to-sky-700',
  'from-cyan-900 to-sky-700',
  'from-sky-900 to-cyan-700'
]

const items = cases.slice(0, 3).map((item, index) => ({
  ...item,
  gradient: gradients[index % gradients.length]
}))
</script>

<template>
  <section class="border-y border-line bg-surface px-6 py-20 md:px-10 md:py-24 lg:px-8">
    <div class="mx-auto max-w-7xl">
      <div class="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold tracking-[0.25em] text-brand">{{ copy.cases.eyebrow }}</p>
          <h2 class="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {{ copy.cases.title }}
          </h2>
          <p class="mt-4 text-sm leading-7 text-muted">{{ copy.cases.subtitle }}</p>
        </div>
        <NuxtLink
          :to="copy.cases.moreTo"
          class="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand transition hover:text-sky-800"
        >
          {{ copy.cases.moreLabel }} <span aria-hidden="true">↗</span>
        </NuxtLink>
      </div>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="item in items"
          :key="item.slug"
          :to="`/cases/${item.slug}/`"
          class="group overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
        >
          <div
            class="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br"
            :class="item.gradient"
          >
            <div class="absolute inset-5 rounded-2xl border border-white/20" />
            <div class="text-center text-white">
              <p class="text-[10px] tracking-[0.3em] text-white/70">{{ item.industry }}</p>
              <p class="mt-4 text-3xl font-bold">{{ item.type }}</p>
              <p class="mt-3 text-[10px] tracking-[0.2em] text-white/60">PROJECT PREVIEW</p>
            </div>
            <span
              v-if="item.demo"
              class="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-medium text-white"
            >
              演示作品
            </span>
            <span
              class="absolute bottom-5 right-6 text-3xl text-white/70 transition group-hover:translate-x-2"
              aria-hidden="true"
              >↗</span
            >
          </div>
          <div class="p-7">
            <span class="text-xs font-semibold text-brand">{{ item.type }}</span>
            <h3 class="mt-3 text-lg font-bold text-ink transition group-hover:text-brand">
              {{ item.name }}
            </h3>
            <p class="mt-3 text-sm leading-7 text-muted">{{ item.summary }}</p>
          </div>
        </NuxtLink>
      </div>

      <p class="mt-6 text-xs leading-6 text-muted">{{ copy.cases.note }}</p>
    </div>
  </section>
</template>
