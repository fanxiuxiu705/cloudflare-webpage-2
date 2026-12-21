<script setup lang="ts">
defineProps<{
  title: string
  text: string
  actionLabel?: string
}>()
</script>

<template>
  <section class="rounded-3xl bg-ink px-6 py-10 text-white md:px-10">
    <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 class="text-2xl font-semibold tracking-tight md:text-3xl">{{ title }}</h2>
        <p class="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{{ text }}</p>
      </div>
      <NuxtLink
        to="/contact/"
        class="inline-flex w-fit rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-slate-100"
      >
        {{ actionLabel || '沟通项目需求' }}
      </NuxtLink>
    </div>
  </section>
</template>
