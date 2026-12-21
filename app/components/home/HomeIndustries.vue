<script setup lang="ts">
import page from '~/content/pages/index.json'

const industries = page.industries
</script>

<template>
  <section class="border-y border-line bg-surface px-6 py-20 md:px-10 md:py-24 lg:px-8">
    <div class="mx-auto max-w-7xl">
      <div class="mb-12 max-w-2xl">
        <p class="text-xs font-semibold tracking-[0.25em] text-brand">{{ industries.eyebrow }}</p>
        <h2 class="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {{ industries.title }}
        </h2>
        <p class="mt-4 text-sm leading-7 text-muted">{{ industries.subtitle }}</p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="item in industries.items"
          :key="item.title"
          to="/contact/"
          class="group flex items-center justify-between rounded-2xl border border-line bg-white p-7 transition hover:border-sky-300 hover:shadow-lg hover:shadow-ink/5"
        >
          <div>
            <p class="text-[10px] font-semibold tracking-[0.2em] text-brand">{{ item.en }}</p>
            <h3 class="mt-3 text-lg font-bold text-ink">{{ item.title }}</h3>
            <p class="mt-2 text-sm leading-7 text-muted">{{ item.text }}</p>
          </div>
          <span
            class="ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-muted transition group-hover:bg-brand group-hover:text-white"
            aria-hidden="true"
          >
            ↗
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
