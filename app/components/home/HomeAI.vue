<script setup lang="ts">
import page from '~/content/pages/index.json'

const ai = page.ai
</script>

<template>
  <section class="bg-white px-6 py-20 md:px-10 md:py-24 lg:px-8">
    <div
      class="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#0A1122] px-6 py-14 text-white md:px-12 lg:py-16"
    >
      <div class="relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p class="text-xs font-semibold tracking-[0.25em] text-sky-300">{{ ai.eyebrow }}</p>
          <h2 class="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {{ ai.title }}
          </h2>
          <p class="mt-6 max-w-lg text-sm leading-8 text-slate-400">{{ ai.subtitle }}</p>
          <NuxtLink
            :to="ai.cta.to"
            class="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-50"
          >
            {{ ai.cta.label }}
            <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div
            v-for="item in ai.items"
            :key="item.title"
            class="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-sky-300/60 hover:bg-white/[0.08]"
          >
            <div
              class="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-sky-400/15 text-2xl text-sky-300"
              aria-hidden="true"
            >
              {{ item.icon }}
            </div>
            <h3 class="font-semibold">{{ item.title }}</h3>
            <p class="mt-2 text-sm leading-7 text-slate-400">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
