<script setup lang="ts">
import type { BreadcrumbItem } from '~/composables/useBreadcrumbSchema'

const props = defineProps<{ items: BreadcrumbItem[]; dark?: boolean }>()

useBreadcrumbSchema(props.items)
</script>

<template>
  <nav aria-label="面包屑" class="text-sm" :class="dark ? 'text-slate-400' : 'text-muted'">
    <ol class="flex flex-wrap items-center gap-2">
      <li
        v-for="(item, index) in items"
        :key="`${item.label}-${index}`"
        class="flex items-center gap-2"
      >
        <NuxtLink
          v-if="item.to && index < items.length - 1"
          :to="item.to"
          :class="dark ? 'hover:text-white' : 'hover:text-ink'"
        >
          {{ item.label }}
        </NuxtLink>
        <span :class="dark ? 'text-white' : 'text-ink'">{{ item.label }}</span>
        <span v-if="index < items.length - 1" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>
