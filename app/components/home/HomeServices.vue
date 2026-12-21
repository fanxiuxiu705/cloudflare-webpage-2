<script setup lang="ts">
import page from '~/content/pages/index.json'

const services = page.services
const cardTones = [
  {
    bg: 'bg-sky-50 border-sky-100',
    icon: 'bg-white text-brand'
  },
  {
    bg: 'bg-cyan-50 border-cyan-100',
    icon: 'bg-white text-brand'
  },
  {
    bg: 'bg-indigo-50 border-indigo-100',
    icon: 'bg-white text-brand'
  },
  { bg: '', icon: '' },
  {
    bg: 'bg-teal-50 border-teal-100',
    icon: 'bg-white text-brand'
  }
]
const items = services.items.map((item, index) => ({
  ...item,
  number: String(index + 1).padStart(2, '0'),
  tone: cardTones[index % cardTones.length]!
}))
</script>

<template>
  <section class="bg-white px-6 py-20 md:px-10 md:py-24 lg:px-8">
    <div class="mx-auto max-w-7xl">
      <div class="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div class="max-w-2xl">
          <p
            class="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-brand"
          >
            <span class="h-px w-8 bg-brand" aria-hidden="true" />
            {{ services.eyebrow }}
          </p>
          <h2 class="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {{ services.title }}
          </h2>
          <p class="mt-4 text-sm leading-7 text-muted">{{ services.subtitle }}</p>
        </div>
        <NuxtLink
          to="/contact/"
          class="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-900/20 transition hover:-translate-y-0.5 hover:opacity-90"
        >
          聊聊你的需求 <span aria-hidden="true">↗</span>
        </NuxtLink>
      </div>

      <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          class="group relative flex flex-col overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
          :class="
            item.featured
              ? 'border-sky-500/60 bg-[#0A1122] text-white shadow-lg shadow-sky-900/20'
              : `${item.tone.bg} hover:border-brand/40`
          "
        >
          <div
            class="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand/10 blur-2xl opacity-0 transition duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />

          <div class="relative flex items-center justify-between">
            <span
              class="grid h-12 w-12 place-items-center rounded-2xl text-2xl transition"
              :class="
                item.featured
                  ? 'bg-sky-400/15 text-sky-300 group-hover:bg-sky-400/25'
                  : `${item.tone.icon} group-hover:scale-110`
              "
              aria-hidden="true"
            >
              {{ item.icon }}
            </span>
            <span
              class="text-sm font-bold tracking-widest transition"
              :class="item.featured ? 'text-slate-600' : 'text-slate-200 group-hover:text-brand'"
            >
              {{ item.number }}
            </span>
          </div>

          <p
            class="relative mt-7 text-[10px] font-semibold tracking-[0.22em]"
            :class="item.featured ? 'text-sky-300' : 'text-brand'"
          >
            {{ item.en }}
          </p>
          <h3
            class="relative mt-2.5 text-xl font-bold"
            :class="item.featured ? 'text-white' : 'text-ink'"
          >
            {{ item.title }}
          </h3>
          <p
            class="relative mt-3 flex-1 text-sm leading-7"
            :class="item.featured ? 'text-slate-400' : 'text-muted'"
          >
            {{ item.text }}
          </p>

          <div class="relative mt-5 flex flex-wrap gap-2">
            <span
              v-for="tag in item.tags"
              :key="tag"
              class="rounded-full px-3 py-1.5 text-xs font-medium"
              :class="item.featured ? 'bg-sky-400/15 text-sky-300' : 'bg-sky-100/80 text-sky-700'"
            >
              {{ tag }}
            </span>
          </div>

          <div
            class="relative mt-7 flex items-center justify-between border-t pt-5"
            :class="item.featured ? 'border-white/10' : 'border-ink/10'"
          >
            <span class="text-sm font-semibold" :class="item.featured ? 'text-white' : 'text-ink'">
              了解服务详情
            </span>
            <span
              class="grid h-8 w-8 place-items-center rounded-full text-sm transition group-hover:translate-x-1"
              :class="item.featured ? 'bg-white/10 text-sky-300' : 'bg-surface text-brand'"
              aria-hidden="true"
            >
              →
            </span>
          </div>
        </NuxtLink>

        <NuxtLink
          to="/contact/"
          class="group flex flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-surface p-7 text-center transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:bg-white hover:shadow-xl hover:shadow-ink/5"
        >
          <span
            class="grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl font-bold text-brand shadow-sm transition group-hover:bg-brand group-hover:text-white"
            aria-hidden="true"
          >
            +
          </span>
          <h3 class="mt-6 text-xl font-bold text-ink">有其他需求？</h3>
          <p class="mt-3 max-w-xs text-sm leading-7 text-muted">
            说说你的业务场景和现有工具，我们帮你判断适合的技术形态。
          </p>
          <span class="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand">
            咨询定制方案
            <span aria-hidden="true" class="transition group-hover:translate-x-1">→</span>
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
