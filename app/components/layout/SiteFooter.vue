<script setup lang="ts">
import footerCopy from '~/content/components/SiteFooter.json'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-[#070C18] text-slate-400">
    <div class="mx-auto max-w-7xl px-6 md:px-10">
      <div class="grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <NuxtLink to="/" class="flex items-center gap-3">
            <span
              class="grid h-10 w-10 place-items-center rounded-xl bg-brand text-sm font-bold text-white"
              aria-hidden="true"
            >
              {{ footerCopy.brandInitial }}
            </span>
            <span class="flex flex-col leading-tight">
              <span class="text-sm font-bold tracking-wide text-white">{{
                footerCopy.brandName
              }}</span>
              <span class="text-[9px] tracking-[0.28em] text-slate-500">{{
                footerCopy.brandNameEn
              }}</span>
            </span>
          </NuxtLink>
          <p class="mt-5 max-w-sm text-sm leading-7">{{ footerCopy.brandDescription }}</p>
          <p class="mt-2 text-sm">{{ footerCopy.area }}</p>
        </div>

        <div v-for="group in footerCopy.groups" :key="group.title">
          <p class="text-sm font-semibold text-white">{{ group.title }}</p>
          <ul class="mt-4 space-y-2.5">
            <li v-for="link in group.links" :key="link.to">
              <NuxtLink :to="link.to" class="text-sm transition hover:text-sky-300">{{
                link.label
              }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between"
      >
        <p>© {{ year }} {{ footerCopy.brandName }}。{{ footerCopy.copyrightPrefix }}</p>
        <NuxtLink :to="footerCopy.contactLink" class="transition hover:text-sky-300">
          {{ footerCopy.contactLabel }} ↗
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>
