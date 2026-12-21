<script setup lang="ts">
import type { BreadcrumbItem } from '~/composables/useBreadcrumbSchema'

defineProps<{
  eyebrow?: string
  title: string
  intro?: string
  items?: BreadcrumbItem[]
}>()
</script>

<template>
  <section class="relative overflow-hidden bg-[#0A1122] text-white">
    <div
      class="pointer-events-none absolute inset-0"
      style="
        background-image:
          linear-gradient(rgba(148, 163, 184, 0.09) 1px, transparent 1px),
          linear-gradient(90deg, rgba(148, 163, 184, 0.09) 1px, transparent 1px);
        background-size: 56px 56px;
        mask-image: radial-gradient(circle at 70% 20%, #000 0%, transparent 70%);
      "
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full bg-sky-500/25 blur-[120px]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -left-40 bottom-[-180px] h-[360px] w-[360px] rounded-full bg-sky-500/15 blur-[110px]"
      aria-hidden="true"
    />

    <div class="relative mx-auto max-w-7xl px-6 pb-16 pt-10 md:px-10 md:pb-20 md:pt-12">
      <SiteBreadcrumb v-if="items" :items="items" dark />

      <p
        v-if="eyebrow"
        class="mt-8 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-sky-300"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
        {{ eyebrow }}
      </p>

      <h1
        class="mt-6 max-w-3xl text-balance text-3xl font-bold leading-[1.25] tracking-tight sm:text-4xl md:text-5xl"
      >
        <slot name="title">{{ title }}</slot>
      </h1>

      <p v-if="intro" class="mt-5 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
        {{ intro }}
      </p>

      <div v-if="$slots.default" class="mt-8">
        <slot />
      </div>
    </div>

    <div
      class="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent"
      aria-hidden="true"
    />
  </section>
</template>
