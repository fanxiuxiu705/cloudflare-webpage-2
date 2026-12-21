<script setup lang="ts">
defineProps<{
  slug: string
  title: string
  category: string
  date: string
  excerpt: string
}>()
</script>

<template>
  <article class="flex h-full flex-col rounded-3xl border border-line p-6">
    <p class="text-xs text-muted">{{ category }} · {{ date }}</p>
    <h3 class="mt-3 text-lg font-semibold text-ink">
      <NuxtLink :to="`/insights/${slug}/`" class="hover:text-brand">{{ title }}</NuxtLink>
    </h3>
    <p class="mt-3 flex-1 leading-7 text-muted">{{ excerpt }}</p>
    <NuxtLink :to="`/insights/${slug}/`" class="mt-4 text-sm font-medium text-brand"
      >阅读全文 →</NuxtLink
    >
  </article>
</template>
