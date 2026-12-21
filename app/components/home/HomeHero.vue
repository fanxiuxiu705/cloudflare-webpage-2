<script setup lang="ts">
import page from '~/content/pages/index.json'

const hero = page.hero
const fallbackCard = { label: '', caption: '' }
const cardLeft = hero.showcase[0] ?? fallbackCard
const cardRight = hero.showcase[3] ?? hero.showcase[hero.showcase.length - 1] ?? fallbackCard
</script>

<template>
  <section
    class="relative flex items-center overflow-hidden bg-[#0A1122] text-white lg:min-h-[620px]"
  >
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        class="absolute -right-40 top-4 h-[560px] w-[560px] rounded-full bg-sky-500/25 blur-[130px]"
      />
      <div
        class="absolute -left-40 bottom-[-160px] h-[480px] w-[480px] rounded-full bg-sky-500/15 blur-[120px]"
      />
      <div
        class="absolute inset-0 opacity-[0.14]"
        style="
          background-image:
            linear-gradient(rgba(148, 163, 184, 0.25) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.25) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(circle at 55% 45%, #000 0%, transparent 78%);
        "
      />
    </div>

    <div
      class="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-20 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24"
    >
      <div>
        <p
          class="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-sky-300"
        >
          <span class="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
          {{ hero.eyebrow }}
        </p>

        <h1
          class="mt-7 max-w-2xl text-balance text-3xl font-bold leading-[1.22] tracking-tight sm:text-4xl lg:text-[2.85rem]"
        >
          {{ hero.h1 }}
        </h1>
        <p
          class="mt-5 bg-gradient-to-r from-sky-300 to-sky-400 bg-clip-text text-xl font-semibold tracking-tight text-transparent sm:text-2xl"
        >
          {{ hero.title }}
        </p>
        <p class="mt-5 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
          {{ hero.subtitle }}
        </p>

        <div class="mt-9 flex flex-wrap gap-3">
          <NuxtLink
            :to="hero.primaryCta.to"
            class="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-900/40 transition hover:-translate-y-0.5 hover:shadow-sky-700/40"
          >
            {{ hero.primaryCta.label }}
            <span aria-hidden="true">↗</span>
          </NuxtLink>
          <NuxtLink
            :to="hero.secondaryCta.to"
            class="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-sky-300/70 hover:bg-white/5"
          >
            {{ hero.secondaryCta.label }}
          </NuxtLink>
        </div>

        <div class="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/10 pt-8">
          <div v-for="item in hero.highlights" :key="item.label">
            <p class="text-sm font-semibold text-white">{{ item.label }}</p>
            <p class="mt-1 text-[11px] tracking-wide text-slate-500">{{ item.en }}</p>
          </div>
        </div>
      </div>

      <div class="relative hidden lg:block" aria-hidden="true">
        <div class="relative mx-auto aspect-square max-w-[480px]">
          <div class="absolute inset-8 rounded-full border border-sky-300/15" />
          <div class="absolute inset-16 rounded-full border border-sky-400/15" />
          <div class="absolute inset-24 rounded-full border border-white/10" />
          <div class="absolute inset-0 grid place-items-center">
            <div
              class="flex h-44 w-44 flex-col items-center justify-center rounded-[2.5rem] border border-white/15 bg-brand shadow-[0_0_90px_rgba(2,132,199,0.35)] backdrop-blur-xl"
            >
              <span class="text-5xl font-bold text-white">序</span>
              <span class="mt-2 text-[10px] tracking-[0.35em] text-sky-200">SEQUENCE</span>
            </div>
          </div>
          <div
            class="absolute left-0 top-24 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl"
          >
            <p class="text-[10px] font-semibold tracking-[0.2em] text-sky-300">
              {{ cardLeft.label }}
            </p>
            <p class="mt-1 text-sm font-semibold text-white">{{ cardLeft.caption }}</p>
          </div>
          <div
            class="absolute bottom-20 right-0 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl"
          >
            <p class="text-[10px] font-semibold tracking-[0.2em] text-sky-300">
              {{ cardRight.label }}
            </p>
            <p class="mt-1 text-sm font-semibold text-white">{{ cardRight.caption }}</p>
          </div>
          <span
            class="absolute right-14 top-6 h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_22px_rgba(56,189,248,0.8)]"
          />
          <span
            class="absolute bottom-6 left-24 h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_20px_rgba(125,211,252,0.8)]"
          />
        </div>
      </div>
    </div>
  </section>
</template>
