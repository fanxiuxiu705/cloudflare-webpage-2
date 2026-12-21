<script setup lang="ts">
import page from '~/content/pages/index.json'

const advantages = page.advantages
const items = advantages.items.map((item, index) => ({
  ...item,
  number: String(index + 1).padStart(2, '0')
}))
</script>

<template>
  <section class="bg-white px-6 py-20 md:px-10 md:py-24 lg:px-8">
    <div class="mx-auto max-w-7xl">
      <div class="max-w-2xl">
        <p class="text-xs font-semibold tracking-[0.25em] text-brand">{{ advantages.eyebrow }}</p>
        <h2 class="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {{ advantages.title }}
        </h2>
        <p class="mt-4 text-sm leading-8 text-muted">{{ advantages.subtitle }}</p>
      </div>

      <div class="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div v-for="item in items" :key="item.title" class="border-t border-line pt-7">
          <p class="text-sm font-semibold tracking-widest text-brand">{{ item.number }}</p>
          <h3 class="mt-6 text-xl font-bold text-ink">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-8 text-muted">{{ item.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
