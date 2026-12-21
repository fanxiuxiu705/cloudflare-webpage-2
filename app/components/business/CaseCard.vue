<script setup lang="ts">
defineProps<{
  slug: string
  name: string
  type: string
  industry: string
  summary: string
  demo: boolean
}>()
</script>

<template>
  <article class="flex h-full flex-col rounded-3xl border border-line bg-white p-6">
    <div class="flex flex-wrap gap-2 text-xs">
      <span class="rounded-full bg-surface px-2.5 py-1 text-muted">{{ type }}</span>
      <span class="rounded-full bg-surface px-2.5 py-1 text-muted">{{ industry }}</span>
      <span v-if="demo" class="rounded-full bg-amber-50 px-2.5 py-1 text-amber-800">演示作品</span>
    </div>
    <h3 class="mt-4 text-xl font-semibold text-ink">
      <NuxtLink :to="`/cases/${slug}/`" class="hover:text-brand">{{ name }}</NuxtLink>
    </h3>
    <p class="mt-3 flex-1 leading-7 text-muted">{{ summary }}</p>
    <NuxtLink :to="`/cases/${slug}/`" class="mt-5 text-sm font-medium text-brand"
      >查看说明 →</NuxtLink
    >
  </article>
</template>
