<script setup lang="ts">
import page from '~/content/pages/index.json'

const hot = page.hot
</script>

<template>
  <section class="border-b border-line bg-surface px-6 py-20 md:px-10 md:py-24 lg:px-8">
    <div class="mx-auto max-w-7xl">
      <div class="max-w-2xl">
        <p class="text-xs font-semibold tracking-[0.25em] text-brand">{{ hot.eyebrow }}</p>
        <h2 class="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{{ hot.title }}</h2>
        <p class="mt-4 text-sm leading-7 text-muted">{{ hot.subtitle }}</p>
      </div>

      <div
        v-for="(tab, tabIndex) in hot.tabs"
        :key="tab.label"
        class="mt-14"
        :class="tabIndex === 0 ? 'mt-12' : ''"
      >
        <div class="mb-6 flex items-center gap-3">
          <span
            class="h-5 w-1 rounded-full bg-gradient-to-b from-sky-600 to-sky-400"
            aria-hidden="true"
          />
          <h3 class="text-xl font-bold text-ink">{{ tab.label }}</h3>
          <span class="h-px flex-1 bg-line" aria-hidden="true" />
        </div>

        <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="item in tab.items"
            :key="item.title"
            class="flex flex-col rounded-2xl border border-sky-300 bg-white p-6 transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-600/10"
          >
            <h4 class="text-base font-bold text-ink">{{ item.title }}</h4>
            <p class="mt-2 text-sm leading-7 text-muted">{{ item.tagline }}</p>
            <ul class="mt-4 flex-1 space-y-2.5">
              <li
                v-for="feature in item.features"
                :key="feature"
                class="flex items-start gap-2.5 text-sm font-medium text-ink"
              >
                <span
                  class="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-sky-50 text-[10px] font-bold text-brand"
                  aria-hidden="true"
                >
                  ✓
                </span>
                {{ feature }}
              </li>
            </ul>
            <div class="mt-6 border-t border-sky-300 pt-4">
              <p class="text-sm font-semibold text-brand">{{ item.price }}</p>
              <NuxtLink
                to="/contact/"
                class="mt-3 inline-flex items-center gap-1 text-sm font-medium text-ink transition hover:text-brand"
              >
                咨询该方案 <span aria-hidden="true">→</span>
              </NuxtLink>
            </div>
          </article>
        </div>
      </div>

      <p
        v-if="hot.note"
        class="mt-10 rounded-xl border border-line bg-white px-5 py-4 text-xs leading-6 text-muted"
      >
        {{ hot.note }}
      </p>
    </div>
  </section>
</template>
